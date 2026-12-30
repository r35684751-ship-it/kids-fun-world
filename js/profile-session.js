(() => {
"use strict";

function getProfile() {
    try {
        let id = localStorage.getItem("kidsActiveProfile");
        if (!id) return null;
        try {
            const parsed = JSON.parse(id);
            if (parsed && typeof parsed === "object") id = parsed.id || parsed.profileId;
        } catch {}
        for (const key of ["kidsWorldProfiles", "kidsProfiles"]) {
            const profiles = JSON.parse(localStorage.getItem(key) || "[]");
            const p = profiles.find(x => String(x.id) === String(id));
            if (p) return p;
        }
    } catch {}
    return null;
}

function init() {
    document.getElementById("kfw-profile-inline")?.remove();
    document.getElementById("kfw-profile-inline-style")?.remove();

    const profile = getProfile();
    if (!profile) return;

    const style = document.createElement("style");
    style.id = "kfw-profile-inline-style";
    style.textContent = `
      #kfw-profile-inline{display:inline-flex!important;align-items:center!important;
        gap:8px!important;vertical-align:middle!important;margin-left:8px!important;
        flex-wrap:wrap!important;font:600 14px Arial,sans-serif!important}
      #kfw-profile-inline .kfw-child-name{white-space:nowrap;color:inherit}
      #kfw-profile-inline button{border:0;border-radius:18px;padding:7px 12px;
        background:#dc2626;color:#fff;font-weight:700;cursor:pointer}
    `;
    document.head.appendChild(style);

    const group = document.createElement("span");
    group.id = "kfw-profile-inline";

    const avatar = document.createElement("span");
    avatar.textContent = profile.avatar || "🦊";

    const name = document.createElement("span");
    name.className = "kfw-child-name";
    name.textContent = "Welcome, " + profile.name;

    const logout = document.createElement("button");
    logout.type = "button";
    logout.textContent = "Logout";
    logout.addEventListener("click", () => {
        localStorage.removeItem("kidsActiveProfile");
        const script = document.querySelector('script[src*="profile-session.js"]');
        location.href = script
            ? new URL("../profile.html", script.src).href
            : "profile.html";
    });

    group.append(avatar, name, logout);

    const candidates = Array.from(document.querySelectorAll("a,button,[role='link'],span,div"))
        .filter(el => {
            if (el.closest("#kfw-profile-inline")) return false;
            const txt = (el.textContent || "").trim().replace(/\s+/g, " ");
            return txt === "My Profile" || txt === "👤 My Profile" || txt === "My Profile 👤";
        });

    const target = candidates.find(el => el.children.length < 4) || candidates[0];

    if (target && target.parentElement) {
        target.insertAdjacentElement("afterend", group);
    } else {
        const nav = document.querySelector("nav, header") || document.body;
        nav.appendChild(group);
    }
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
} else {
    init();
}
})();
