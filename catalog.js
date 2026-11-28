/* catalog.js – đọc hoặc ghi danh mục hoạt động & CLB*/
const PYP_CATALOG = (() => {
  const KEY = 'pyp_catalog';
  const clone = o => JSON.parse(JSON.stringify(o));
  const read = () => {
    try {
      const d = JSON.parse(localStorage.getItem(KEY));
      return d && Array.isArray(d.events) && Array.isArray(d.clubs) ? d : null;
    } catch (e) { return null; }
  };
  const newer = d => !!d && String(d.updatedAt || '') > String(PYP_DEFAULT_DATA.updatedAt || '');
  const hasDraft = () => newer(read());
  const load = () => {
    const d = read();
    const data = clone(newer(d) ? d : PYP_DEFAULT_DATA);
    data.skills = data.skills || [];
    data.domains = data.domains || [];
    return data;
  };
  const save = data => {
    data.updatedAt = new Date().toISOString();
    try { localStorage.setItem(KEY, JSON.stringify(data)); return true; } catch (e) { return false; }
  };
  const reset = () => { try { localStorage.removeItem(KEY); } catch (e) { /* bỏ qua */ } };
  const toSource = data => '/* data.js – xuất từ admin.html lúc ' + new Date().toLocaleString('vi-VN') + ' */\nconst PYP_DEFAULT_DATA = ' + JSON.stringify(data, null, 2) + ';\n';
  const fromSource = text => {
    const i = text.indexOf('{'), j = text.lastIndexOf('}');
    const d = JSON.parse(text.slice(i, j + 1));
    if (!Array.isArray(d.events) || !Array.isArray(d.clubs)) throw new Error('Thiếu events hoặc clubs');
    return d;
  };
  return { load, save, reset, hasDraft, toSource, fromSource };
})();
