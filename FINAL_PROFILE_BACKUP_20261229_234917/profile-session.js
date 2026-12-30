(() => {
"use strict";

const PROFILE_PAGE = "profile.html";
const ICONS = ["🦁","🐼","🐯","🐻","🐵","🐰","🐸","🦊","🐱","🐶","🐨","🐧","🦄","🐲","🚀","⭐"];

function read(key) {
 try { return JSON.parse(localStorage.getItem(key) || "null"); }
 catch(e) { return null; }
}

function profiles() {
 const a = read("kidsWorldProfiles");
 const b = read("kidsProfiles");
 if (Array.isArray(a) && a.length) return a;
 if (Array.isArray(b) && b.length) return b;
 return [];
}

function activeId() {
 const v = localStorage.getItem("kidsActiveProfile");
 if (!v) return null;
 try {
  const o = JSON.parse(v);
  if (o && typeof o === "object") return o.id || o.profileId || o.name || null;
 } catch(e) {}
 return v;
}

function getName(p) {
 return p.name || p.childName || p.username || p.fullName || "My Profile";
}

function getId(p) {
 return p.id || p.profileId || p.name || getName(p);
}

function currentProfile() {
 const list = profiles();
 const id = activeId();
 if (!id) return null;
 return list.find(p => String(getId(p)) === String(id) || getName(p) === id) || null;
}

function saveIcon(profile, icon) {
 ["kidsWorldProfiles","kidsProfiles"].forEach(key => {
  const list = read(key);
  if (!Array.isArray(list)) return;
  const updated = list.map(p => {
   if (String(getId(p)) === String(getId(profile)) ||
       getName(p) === getName(profile)) {
    return {...p, icon:icon, avatar:icon};
   }
   return p;
  });
  localStorage.setItem(key, JSON.stringify(updated));
 });
}

function addStyles() {
 if (document.getElementById("kfw-profile-style")) return;
 const style = document.createElement("style");
 style.id = "kfw-profile-style";
 style.textContent = `
 #kfwProfileMenu{position:fixed;z-index:999999;top:12px;right:14px;font-family:Arial,sans-serif}
 #kfwProfileToggle{display:flex;align-items:center;gap:9px;border:1px solid #ddd;border-radius:30px;padding:8px 13px;background:#fff;color:#222;box-shadow:0 3px 14px #0002;cursor:pointer;font-weight:bold}
 #kfwProfileAvatar{font-size:25px}
 #kfwProfileDropdown{display:none;position:absolute;right:0;top:52px;width:210px;background:white;color:#222;border-radius:15px;padding:10px;box-shadow:0 5px 25px #0003;border:1px solid #ddd}
 #kfwProfileDropdown.open{display:block}
 #kfwProfileDropdown button{display:block;width:100%;padding:11px;margin:4px 0;border:0;border-radius:9px;background:#f1f4fa;color:#222;text-align:left;cursor:pointer;font-size:14px}
 #kfwProfileDropdown button:hover{background:#dfeaff}
 #kfwProfileName{max-width:120px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
 @media(max-width:600px){#kfwProfileMenu{top:7px;right:7px}#kfwProfileToggle{padding:6px 10px;font-size:12px}}
 `;
 document.head.appendChild(style);
}

function showProfile(profile) {
 addStyles();
 if (document.getElementById("kfwProfileMenu")) return;

 const icon = profile.icon || profile.avatar || "🦁";
 const name = getName(profile);

 const menu = document.createElement("div");
 menu.id = "kfwProfileMenu";
 menu.innerHTML = `
  <button id="kfwProfileToggle">
   <span id="kfwProfileAvatar">${icon}</span>
   <span id="kfwProfileName"></span>
   <span>⌄</span>
  </button>
  <div id="kfwProfileDropdown">
   <button id="kfwMyProfile">👤 My Profile</button>
   <button id="kfwChooseIcon">🎨 Choose Icon</button>
   <button id="kfwSwitchProfile">🔄 Switch Profile</button>
   <button id="kfwLogout" style="color:#c62828">🚪 Logout</button>
  </div>
 `;
 document.body.appendChild(menu);
 document.getElementById("kfwProfileName").textContent = "Welcome, " + name;

 const dropdown = document.getElementById("kfwProfileDropdown");
 document.getElementById("kfwProfileToggle").onclick = () => {
  dropdown.classList.toggle("open");
 };

 document.addEventListener("click", e => {
  if (!menu.contains(e.target)) dropdown.classList.remove("open");
 });

 document.getElementById("kfwChooseIcon").onclick = () => {
  const current = profile.icon || profile.avatar || "🦁";
  const options = ICONS.join("  ");
  const chosen = prompt("Choose your icon by entering its number:\n" +
   ICONS.map((v,i) => (i+1)+". "+v).join("\n"),
   String(Math.max(1,ICONS.indexOf(current)+1)));
  if (chosen === null) return;
  const index = Number(chosen)-1;
  if (!Number.isInteger(index) || index < 0 || index >= ICONS.length) {
   alert("Please enter a valid icon number.");
   return;
  }
  saveIcon(profile, ICONS[index]);
  location.reload();
 };

 document.getElementById("kfwMyProfile").onclick = () => {
  location.href = PROFILE_PAGE;
 };

 document.getElementById("kfwSwitchProfile").onclick = () => {
  location.href = PROFILE_PAGE;
 };

 document.getElementById("kfwLogout").onclick = () => {
  if (!confirm("Logout from this child profile?")) return;
  localStorage.removeItem("kidsActiveProfile");
  location.href = PROFILE_PAGE;
 };
}

function start() {
 const page = location.pathname.split("/").pop().toLowerCase();
 if (page === PROFILE_PAGE || page === "parent.html") return;

 const profile = currentProfile();
 if (!profile) {
  location.replace(PROFILE_PAGE);
  return;
 }
 showProfile(profile);
}

if (document.readyState === "loading") {
 document.addEventListener("DOMContentLoaded",start);
} else {
 start();
}
})();
