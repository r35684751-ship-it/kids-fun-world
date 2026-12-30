(function () {
  const URL = "https://mepbllncjxqkwgvtlvmg.supabase.co";
  const KEY = "sb_publishable_8DlcXuOAe_yLZOQ_SNqNPxmU";
  window.KIDS_SUPABASE_URL = URL;
  window.KIDS_SUPABASE_KEY = KEY;

  function init() {
    if (window.supabase && window.supabase.createClient) {
      const client = window.supabase.createClient(URL, KEY);
      window.db = client;
      window.KidsSupabaseClient = client;
      window.KIDS_SUPABASE_READY = Promise.resolve(client);
      return;
    }

    let script = document.getElementById("kids-supabase-sdk");
    if (!script) {
      script = document.createElement("script");
      script.id = "kids-supabase-sdk";
      script.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
      script.onload = init;
      document.head.appendChild(script);
    }
  }
  init();
})();
