(function () {
  const keys = [
    "kidsWorldProfiles",
    "kidsActiveProfile",
    "kidsStarsByProfile",
    "kidsFunWorldStars",
    "kidsStarsMigrated",
    "kidsProgressByProfile",
    "cartoonHistory",
    "cartoonProgress",
    "kidsDailyScreenTime",
    "kidsWorldLanguage"
  ];

  let timer = null;
  let syncing = false;

  function panel() {
    if (!location.pathname.endsWith("parent.html")) return;
    if (document.getElementById("autoSyncPanel")) return;

    const box = document.createElement("section");
    box.id = "autoSyncPanel";
    box.className = "auto-sync-panel";
    box.innerHTML = `
      <h3>🔄 Cloud Sync Status</h3>
      <p class="auto-sync-status" id="autoSyncStatus">
        Waiting for parent login...
      </p>
      <small id="autoSyncTime">Automatic sync is not active yet.</small>
    `;
    (document.querySelector("main") || document.body).appendChild(box);

    const status = box.querySelector("#autoSyncStatus");
    const time = box.querySelector("#autoSyncTime");

    async function sync() {
      if (syncing || !window.KidsSupabaseClient) return;
      syncing = true;

      try {
        const client = window.KidsSupabaseClient;
        const { data, error: authError } = await client.auth.getUser();
        if (authError) throw authError;
        if (!data.user) {
          status.textContent = "Login required for cloud sync.";
          return;
        }

        const local = {};
        keys.forEach(key => {
          const value = localStorage.getItem(key);
          if (value !== null) local[key] = value;
        });

        const { error } = await client
          .from("kids_cloud_backups")
          .upsert({
            user_id: data.user.id,
            backup_data: {
              version: 1,
              saved_at: new Date().toISOString(),
              data: local
            },
            updated_at: new Date().toISOString()
          }, { onConflict: "user_id" });

        if (error) throw error;

        status.textContent = "✅ Cloud backup updated";
        time.textContent = "Last sync: " + new Date().toLocaleString();
      } catch (error) {
        status.textContent = "❌ Sync error: " + error.message;
      } finally {
        syncing = false;
      }
    }

    function schedule() {
      clearTimeout(timer);
      timer = setTimeout(sync, 3000);
    }

    keys.forEach(key => {
      const original = localStorage.setItem.bind(localStorage);
      if (localStorage.setItem.__kidsSyncPatched) return;

      const patched = function (name, value) {
        original(name, value);
        if (keys.includes(name)) schedule();
      };
      patched.__kidsSyncPatched = true;
      localStorage.setItem = patched;
    });

    window.addEventListener("focus", schedule);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) schedule();
    });

    clientReady();
    function clientReady() {
      let checks = 0;
      const wait = setInterval(() => {
        checks++;
        if (window.KidsSupabaseClient) {
          status.textContent = "✅ Connected. Checking parent session...";
          sync();
          clearInterval(wait);
        }
        if (checks > 20) {
          status.textContent = "Please reload after Supabase login.";
          clearInterval(wait);
        }
      }, 1000);
    }

    window.addEventListener("beforeunload", () => {
      clearTimeout(timer);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", panel);
  } else panel();
})();
