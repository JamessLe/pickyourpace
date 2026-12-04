/* Pick Your Pace - Supabase database and authentication */
const PYP_DB = (() => {
  const client = () => {
    if (!window.supabaseClient) {
      throw new Error('Chua dien Project URL va Publishable key trong supabase-config.js.');
    }
    return window.supabaseClient;
  };

  const norm = email => String(email || '').trim().toLowerCase();

  // Import du lieu cu tren may hien tai (neu co) vao tai khoan Supabase.
  // Mat khau cu khong duoc sao chep; Supabase tu quan ly mat khau moi.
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
    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) return { ok: false, error: 'Email chưa đúng định dạng.' };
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

  return { register, login, logout, currentUser, loadData, saveData };
})();
