/* Pick Your Pace - Supabase database and authentication */
const PYP_DB = (() => {
  const client = () => {
    if (!window.supabaseClient) {
      throw new Error('Chua dien Project URL va Publishable key trong supabase-config.js.');
    }
    return window.supabaseClient;
  };

  const norm = email => String(email || '').trim().toLowerCase();

  async function migrateLegacyData(email, userId) {
    try {
      const raw = localStorage.getItem('pyp_database');
      if (!raw) return;
      const oldDb = JSON.parse(raw);
      const oldUser = oldDb && oldDb.users && oldDb.users[norm(email)];
      if (!oldUser || !oldUser.data) return;

      const { data: existing, error: readError } = await client()
        .from('user_data')
        .select('user_id')
        .eq('user_id', userId)
        .maybeSingle();

      if (readError) throw readError;
      if (!existing) {
        const { error } = await client().from('user_data').insert({
          user_id: userId,
          data: oldUser.data,
          updated_at: new Date().toISOString()
        });
        if (error) throw error;
      }
    } catch (err) {
      console.warn('Khong the tu dong chuyen du lieu cu:', err);
    }
  }

  async function saveProfile(user, displayName) {
    if (!user) return;
    const name = displayName || user.user_metadata?.display_name || '';
    const { error } = await client().from('profiles').upsert({
      id: user.id,
      display_name: name
    });
    if (error) throw error;
  }

  async function register(name, email, password) {
    name = String(name || '').trim();
    email = norm(email);
    if (!name) return { ok: false, error: 'Vui lòng nhập họ và tên.' };
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, error: 'Email chưa đúng định dạng.' };
    if (String(password).length < 6) return { ok: false, error: 'Mật khẩu cần ít nhất 6 ký tự.' };

    const { data, error } = await client().auth.signUp({
      email,
      password,
      options: { data: { display_name: name } }
    });
    if (error) return { ok: false, error: error.message };

    if (data.user && data.session) {
      try {
        await saveProfile(data.user, name);
        await migrateLegacyData(email, data.user.id);
      } catch (err) {
        console.error(err);
        return { ok: false, error: 'Tài khoản đã tạo nhưng chưa lưu được hồ sơ. Hãy đăng nhập lại.' };
      }
      return { ok: true };
    }

    return { ok: false, error: 'Tài khoản đã được tạo. Hãy mở email để xác nhận, sau đó quay lại đăng nhập.' };
  }

  async function login(email, password) {
    const normalizedEmail = norm(email);
    const { data, error } = await client().auth.signInWithPassword({
      email: normalizedEmail,
      password
    });
    if (error) return { ok: false, error: 'Đăng nhập không thành công: ' + error.message };

    try {
      await saveProfile(data.user);
      await migrateLegacyData(normalizedEmail, data.user.id);
    } catch (err) {
      console.error(err);
      return { ok: false, error: 'Đăng nhập được nhưng chưa tải/lưu hồ sơ được. Hãy thử lại.' };
    }
    return { ok: true };
  }

  async function logout() {
    const { error } = await client().auth.signOut();
    if (error) throw error;
  }

  async function currentUser() {
    const { data, error } = await client().auth.getUser();
    if (error || !data.user) return null;
    return {
      id: data.user.id,
      name: data.user.user_metadata?.display_name || data.user.email,
      email: data.user.email
    };
  }

  async function loadData() {
    const user = await currentUser();
    if (!user) return null;
    const { data, error } = await client()
      .from('user_data')
      .select('data')
      .eq('user_id', user.id)
      .maybeSingle();
    if (error) throw error;
    return data ? data.data : null;
  }

  async function saveData(value) {
    const user = await currentUser();
    if (!user) throw new Error('Bạn chưa đăng nhập.');
    const { error } = await client().from('user_data').upsert({
      user_id: user.id,
      data: value,
      updated_at: new Date().toISOString()
    });
    if (error) throw error;
    return true;
  }

  // --- ĐỀ XUẤT, DUYỆT BÀI & ĐỒNG BỘ DANH MỤC TRỰC TIẾP LÊN SUPABASE ---
  async function submitProposal(kind, payload) {
    const user = await currentUser();
    if (!user) throw new Error('Bạn cần đăng nhập để gửi đề xuất.');
    const { error } = await client().from('submissions').insert({
      kind,
      payload,
      submitted_by: user.name,
      submitter_email: user.email,
      status: 'pending'
    });
    if (error) throw error;
    return true;
  }

  async function listSubmissions(status = 'pending') {
    let q = client().from('submissions').select('*');
    if (status && status !== 'ALL') q = q.eq('status', status);
    const { data, error } = await q;
    if (error) throw error;
    return (data || []).sort((a, b) =>
      String(b.created_at || '').localeCompare(String(a.created_at || ''))
    );
  }

  async function upsertCatalogItem(kind, item) {
    const key = kind === 'event' ? item.id : item.code;
    if (!key) throw new Error('Thiếu mã định danh mục dữ liệu.');
    const { error } = await client().from('approved_catalog').upsert({
      id: `${kind}:${key}`,
      kind,
      payload: item,
      approved_at: new Date().toISOString()
    });
    if (error) throw error;
    return item;
  }

  async function deleteCatalogItem(kind, key) {
    const { error } = await client()
      .from('approved_catalog')
      .delete()
      .eq('id', `${kind}:${key}`);
    if (error) throw error;
    return true;
  }


  // Đẩy toàn bộ hoạt động + CLB hiện có lên bảng approved_catalog (1 request duy nhất).
  // Chỉ thêm/cập nhật (upsert), KHÔNG xóa mục nào đang có trên cloud.
  async function syncFullCatalog(data) {
    const events = (data && Array.isArray(data.events)) ? data.events : [];
    const clubs = (data && Array.isArray(data.clubs)) ? data.clubs : [];
    const now = new Date().toISOString();

    const rows = [];
    events.forEach(ev => {
      if (!ev || !ev.id) return;
      rows.push({ id: `event:${ev.id}`, kind: 'event', payload: ev, approved_at: now });
    });
    clubs.forEach((club, idx) => {
      if (!club || !club.code) return;
      rows.push({ id: `club:${club.code}`, kind: 'club', payload: { ...club, _order: idx }, approved_at: now });
    });

    if (rows.length === 0) return 0;

    const { error } = await client().from('approved_catalog').upsert(rows);
    if (error) throw error;
    return rows.length;
  }

  async function approveSubmission(sub) {
    const item = { ...sub.payload };
    const id = sub.kind === 'event' ? (item.id || 'ev_sub_' + String(sub.id).slice(0, 8)) : item.code;
    if (sub.kind === 'event') item.id = id;

    await upsertCatalogItem(sub.kind, item);

    const { error: subErr } = await client()
      .from('submissions')
      .update({ status: 'approved' })
      .eq('id', sub.id);
    if (subErr) throw subErr;
    return item;
  }

  async function rejectSubmission(subId) {
    const { error } = await client()
      .from('submissions')
      .update({ status: 'rejected' })
      .eq('id', subId);
    if (error) throw error;
    return true;
  }

  async function loadApprovedCatalog() {
    try {
      const { data, error } = await client()
        .from('approved_catalog')
        .select('kind, payload')
        .order('approved_at', { ascending: true });
      if (error) throw error;
      return data || [];
    } catch (err) {
      console.warn('Khong tai duoc approved_catalog:', err);
      return [];
    }
  }

  return {
    register, login, logout, currentUser, loadData, saveData,
    submitProposal, listSubmissions, approveSubmission, rejectSubmission,
    loadApprovedCatalog, upsertCatalogItem, deleteCatalogItem, syncFullCatalog
  };
})();