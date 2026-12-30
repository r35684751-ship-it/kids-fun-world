(() => {
"use strict";

function getRootPage(file) {
    const script = document.querySelector('script[src*="profile-session.js"]');
    if (script) return new URL("../" + file, script.src).href;
    return file;
}

function activeProfile() {
    try {
        let id = localStorage.getItem("kidsActiveProfile");
        if (!id) return null;
        try {
            const parsed = JSON.parse(id);
            if (parsed && typeof parsed === "object") id = parsed.id || parsed.profileId;
        } catch {}

        for (const key of ["kidsWorldProfiles", "kidsProfiles"]) {
            const profiles = JSON.parse(localStorage.getItem(key) || "[]");
            const found = profiles.find(p => String(p.id) === String(id));
            if (found) return found;
        }
    } catch(e) {
        console.error(e);
    }
    return null;
}

function showHeader() {
    if (document.getElementById("kfw-profile-header")) return;
    const profile = activeProfile();
    if (!profile || !document.body) return;

    const header = document.createElement("div");
    header.id = "kfw-profile-header";

    const welcome = document.createElement("span");
    welcome.textContent = (profile.avatar || "🦊") + " Welcome, " + profile.name;

    const logout = document.createElement("button");
    logout.type = "button";
    logout.textContent = "Logout";
    logout.addEventListener("click", () => {
        localStorage.removeItem("kidsActiveProfile");
        location.href = getRootPage("profile.html");
    });

    header.append(welcome, logout);
    document.body.prepend(header);

    const style = document.createElement("style");
    style.textContent = `
      #kfw-profile-header{position:sticky;top:0;z-index:999999;
      display:flex;justify-content:space-between;align-items:center;
      gap:12px;padding:12px 18px;background:#25145f;color:white;
      font:bold 15px Arial;box-sizing:border-box;width:100%}
      #kfw-profile-header button{background:white;color:#25145f;
      border:0;border-radius:20px;padding:9px 18px;font-weight:bold;cursor:pointer}
    `;
    document.head.appendChild(style);
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", showHeader);
} else {
    showHeader();
}
})();
