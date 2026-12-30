(() => {
"use strict";

const KEYS = [
 "kidsWorldProfiles",
 "kidsActiveProfile",
 "kidsStarsByProfile",
 "kidsFunWorldStars",
 "kidsStarsMigrated",
 "kidsProgressByProfile",
 "cartoonHistory",
 "kfwCinemaHistory",
 "cartoonProgress",
 "kidsDailyScreenTime",
 "kidsWorldLanguage"
];

let timer = null;
let syncing = false;
let lastSync = 0;

function status(message) {
 const el = document.getElementById("autoSyncStatus");
 if (el) el.textContent = message;
}

function time(message) {
 const el = document.getElementById("autoSyncTime");
 if (el) el.textContent = message;
}

function collect() {
 const data = {};
 KEYS.forEach(k => {
  const v = localStorage.getItem(k);
  if (v !== null) data[k] = v;
 });

 if (!data.cartoonHistory && data.kfwCinemaHistory) {
  data.cartoonHistory = data.kfwCinemaHistory;
 }
 if (!data.kfwCinemaHistory && data.cartoonHistory) {
  data.kfwCinemaHistory = data.cartoonHistory;
 }
 return data;
}

async function sync() {
 if (syncing || !window.KidsSupabaseClient) return;
 syncing = true;

 try {
  const client = window.KidsSupabaseClient;
  const {data,error:authError} = await client.auth.getUser();
  if (authError) throw authError;

  if (!data.user) {
   status("Login required for cloud sync.");
   return;
  }

  const now = new Date().toISOString();
  const {error} = await client
   .from("kids_cloud_backups")
   .upsert({
    user_id:data.user.id,
    backup_data:{
     version:2,
     saved_at:now,
     data:collect()
    },
    updated_at:now
   },{onConflict:"user_id"});

  if (error) throw error;

  lastSync = Date.now();
  status("✅ Cloud backup updated");
  time("Last sync: " + new Date().toLocaleString());
 } catch(e) {
  status("❌ Sync error: " + e.message);
 } finally {
  syncing = false;
 }
}

function schedule() {
 clearTimeout(timer);
 timer = setTimeout(sync,2500);
}

function createPanel() {
 if (!location.pathname.endsWith("parent.html")) return;
 if (document.getElementById("autoSyncPanel")) return;

 const box = document.createElement("section");
 box.id = "autoSyncPanel";
 box.className = "auto-sync-panel";
 box.innerHTML = `
  <h3>🔄 Cloud Sync Status</h3>
  <p id="autoSyncStatus">Waiting for parent login...</p>
  <small id="autoSyncTime">Automatic sync is starting...</small>
 `;
 (document.querySelector("main") || document.body).appendChild(box);

 if (!localStorage.__kidsSyncInstalled) {
  const originalSet = localStorage.setItem.bind(localStorage);
  const originalRemove = localStorage.removeItem.bind(localStorage);
  const originalClear = localStorage.clear.bind(localStorage);

  localStorage.setItem = function(k,v) {
   originalSet(k,v);
   if (KEYS.includes(String(k))) schedule();
  };

  localStorage.removeItem = function(k) {
   originalRemove(k);
   if (KEYS.includes(String(k))) schedule();
  };

  localStorage.clear = function() {
   originalClear();
   schedule();
  };

  localStorage.setItem("__kidsSyncInstalled","1");
 }

 const clientWait = setInterval(() => {
  const client = window.KidsSupabaseClient;
  if (!client) return;

  clearInterval(clientWait);

  client.auth.onAuthStateChange((event,session) => {
   if (session?.user) {
    status("✅ Parent logged in. Cloud sync starting...");
    schedule();
   } else {
    status("Login required for cloud sync.");
   }
  });

  sync();
 },500);

 setTimeout(() => clearInterval(clientWait),30000);

 window.addEventListener("focus",schedule);
 document.addEventListener("visibilitychange",() => {
  if (!document.hidden) schedule();
 });
 window.addEventListener("online",schedule);

 window.addEventListener("beforeunload",() => {
  clearTimeout(timer);
 });
}

if (document.readyState === "loading") {
 document.addEventListener("DOMContentLoaded",createPanel);
} else {
 createPanel();
}
})();
