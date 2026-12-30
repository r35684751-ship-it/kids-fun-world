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

const $ = id => document.getElementById(id);

function getData() {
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

function restoreData(data) {
 if (!data || typeof data !== "object") {
  throw new Error("Backup data is invalid.");
 }

 KEYS.forEach(k => {
  if (typeof data[k] === "string") {
   const old = localStorage.getItem(k);
   if (old !== null) {
    localStorage.setItem("kidsPreRestore_" + k, old);
   }
   localStorage.setItem(k, data[k]);
  }
 });

 if (data.kfwCinemaHistory && !data.cartoonHistory) {
  localStorage.setItem("cartoonHistory", data.kfwCinemaHistory);
 }
 if (data.cartoonHistory && !data.kfwCinemaHistory) {
  localStorage.setItem("kfwCinemaHistory", data.cartoonHistory);
 }
}

async function getUser(client) {
 const {data,error} = await client.auth.getUser();
 if (error) throw error;
 if (!data.user) throw new Error("Please login to your parent account first.");
 return data.user;
}

async function backup(client) {
 const user = await getUser(client);
 const now = new Date().toISOString();

 const {error} = await client
  .from("kids_cloud_backups")
  .upsert({
   user_id:user.id,
   backup_data:{
    version:2,
    saved_at:now,
    data:getData()
   },
   updated_at:now
  },{onConflict:"user_id"});

 if (error) throw error;
 return now;
}

function createPanel() {
 if (!location.pathname.endsWith("parent.html")) return;
 if ($("cloudBackupPanel")) return;

 const panel = document.createElement("section");
 panel.id = "cloudBackupPanel";
 panel.className = "cloud-backup-box";
 panel.innerHTML = `
  <h2>☁️ Cloud Backup & Restore</h2>
  <p>Save your Kids Fun World data securely in your parent account.</p>
  <button id="cloudBackupNow">☁️ Backup Now</button>
  <button id="cloudRestoreNow">📥 Restore Backup</button>
  <p id="cloudBackupStatus" role="status">Checking connection...</p>
 `;

 (document.querySelector("main") || document.body).appendChild(panel);

 const status = $("cloudBackupStatus");
 const save = $("cloudBackupNow");
 const restore = $("cloudRestoreNow");

 save.onclick = async () => {
  save.disabled = true;
  try {
   const client = window.KidsSupabaseClient;
   if (!client) throw new Error("Supabase is not connected.");
   await backup(client);
   status.textContent = "✅ Cloud backup saved successfully!";
  } catch(e) {
   status.textContent = "❌ " + e.message;
  } finally {
   save.disabled = false;
  }
 };

 restore.onclick = async () => {
  if (!confirm("Restore cloud backup? Current browser data will be backed up locally first.")) return;

  restore.disabled = true;
  try {
   const client = window.KidsSupabaseClient;
   if (!client) throw new Error("Supabase is not connected.");

   const user = await getUser(client);
   const {data,error} = await client
    .from("kids_cloud_backups")
    .select("backup_data")
    .eq("user_id",user.id)
    .maybeSingle();

   if (error) throw error;
   if (!data?.backup_data?.data) {
    throw new Error("No cloud backup found.");
   }

   restoreData(data.backup_data.data);
   status.textContent = "✅ Backup restored. Reloading...";
   setTimeout(() => location.reload(),1000);
  } catch(e) {
   status.textContent = "❌ " + e.message;
   restore.disabled = false;
  }
 };

 const wait = setInterval(() => {
  if (window.KidsSupabaseClient) {
   status.textContent = "✅ Supabase connected. Parent login required.";
   clearInterval(wait);
  }
 },500);

 setTimeout(() => clearInterval(wait),20000);
}

if (document.readyState === "loading") {
 document.addEventListener("DOMContentLoaded",createPanel);
} else {
 createPanel();
}

window.KidsCloudBackup = {backup,getData,restoreData};
})();
