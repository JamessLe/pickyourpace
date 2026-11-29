/* catalog.js – đọc / ghi danh mục hoạt động & CLB
   Nguồn mặc định: data.js (PYP_DEFAULT_DATA). Bản chỉnh sửa từ admin.html được lưu
   ở localStorage, khóa: pyp_catalog, và chỉ được dùng khi mới hơn data.js (so updatedAt). */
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
    // Kỹ năng & lĩnh vực không sửa trong admin nữa → luôn lấy từ data.js để bản nháp cũ không che mất mục mới
    data.skills = clone(PYP_DEFAULT_DATA.skills || []);
    data.domains = clone(PYP_DEFAULT_DATA.domains || []);
    // Bản nháp cũ còn tên lĩnh vực cũ → đổi sang tên mới
    data.events.forEach(ev => { if (ev.domain === 'Tài chính - Chứng khoán') ev.domain = 'Tài chính & Chứng khoán'; });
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
