(() => {
"use strict";

function read(key) {
    try {
        const data = JSON.parse(localStorage.getItem(key) || "[]");
        return Array.isArray(data) ? data : [];
    } catch(e) {
        return [];
    }
}

function save() {
    localStorage.setItem("kidsProfiles", JSON.stringify(api.profiles));
}

const api = {
    profiles: read("kidsProfiles"),

    add(name, age, avatar = "🦊") {
        name = String(name || "").trim();
        age = Number(age);

        if (!name || !Number.isInteger(age) || age < 4 || age > 14) return false;

        const profile = {
            id: Date.now().toString() + Math.random().toString(36).slice(2,6),
            name,
            age,
            avatar,
            icon: avatar
        };

        this.profiles.push(profile);
        save();
        return true;
    },

    getAll() {
        this.profiles = read("kidsProfiles");
        return [...this.profiles];
    },

    remove(id) {
        this.profiles = read("kidsProfiles").filter(p => String(p.id) !== String(id));
        save();
        return true;
    }
};

window.KidsProfiles = api;
})();
