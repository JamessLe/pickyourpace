// Dien 2 thong tin lay tu Supabase > Settings > API Keys / Data API.
// Chi su dung Project URL va Publishable key. Tuyet doi khong dan Secret key vao day.
window.PYP_SUPABASE_URL = "https://ssenreaszipfirvfoaek.supabase.co/rest/v1/";
window.PYP_SUPABASE_PUBLISHABLE_KEY = "sb_publishable_brrvhrH4BfWiyhpB1y9mSw_OYe_65jQ";

if (
  window.supabase &&
  window.PYP_SUPABASE_URL.startsWith("https://") &&
  window.PYP_SUPABASE_PUBLISHABLE_KEY.startsWith("sb_publishable_")
) {
  window.supabaseClient = window.supabase.createClient(
    window.PYP_SUPABASE_URL,
    window.PYP_SUPABASE_PUBLISHABLE_KEY
  );
}
