/* db.js – ddatabase tài khoản của Pick your pace*/
const PYP_DB = (() => {
  const KEY = 'pyp_database';
  const empty = () => ({ users: {}, session: null });
  const read = () => {
    try { const d = JSON.parse(localStorage.getItem(KEY)); return d && d.users ? d : empty(); } catch (e) { return empty(); }
  };
  const write = db => { try { localStorage.setItem(KEY, JSON.stringify(db)); return true; } catch (e) { return false; } };
  const norm = email => String(email || '').trim().toLowerCase();
  const newSalt = () => Math.random().toString(36).slice(2) + Date.now().toString(36);
  const active = db => (db.session && db.users[db.session]) || null;

  async function hash(password, salt) {
    const text = salt + ':' + password;
    if (window.crypto && crypto.subtle) {
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
      return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
    }
    let h = 5381;
    for (const ch of text) h = ((h << 5) + h + ch.charCodeAt(0)) | 0;
    return 'x' + (h >>> 0).toString(16);
  }

  async function register(name, email, password) {
    name = String(name || '').trim();
    email = norm(email);
    if (!name) return { ok: false, error: 'Vui lòng nhập họ và tên.' };
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, error: 'Email chưa đúng định dạng.' };
    if (String(password).length < 6) return { ok: false, error: 'Mật khẩu cần ít nhất 6 ký tự.' };
    const db = read();
    if (db.users[email]) return { ok: false, error: 'Email này đã có tài khoản, hãy chuyển sang Đăng nhập.' };
    const salt = newSalt();
    db.users[email] = { name, email, salt, passHash: await hash(password, salt), createdAt: new Date().toISOString(), data: null };
    db.session = email;
    return write(db) ? { ok: true } : { ok: false, error: 'Không ghi được dữ liệu vào trình duyệt (localStorage bị chặn?).' };
  }

  async function login(email, password) {
    const db = read();
    const u = db.users[norm(email)];
    if (!u || u.passHash !== await hash(password, u.salt)) return { ok: false, error: 'Email hoặc mật khẩu không đúng.' };
    db.session = u.email;
    return write(db) ? { ok: true } : { ok: false, error: 'Không ghi được phiên đăng nhập vào trình duyệt.' };
  }

  const logout = () => { const db = read(); db.session = null; write(db); };
  const currentUser = () => { const u = active(read()); return u ? { name: u.name, email: u.email } : null; };
  const loadData = () => { const u = active(read()); return u ? u.data : null; };
  function saveData(data) {
    const db = read(), u = active(db);
    if (!u) return false;
    u.data = data;
    u.updatedAt = new Date().toISOString();
    return write(db);
  }
  return { register, login, logout, currentUser, loadData, saveData };
})();
