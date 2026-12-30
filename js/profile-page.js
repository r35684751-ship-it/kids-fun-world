(function () {
    "use strict";

    function readProfiles(key) {
        try {
            const data = JSON.parse(localStorage.getItem(key) || "[]");
            return Array.isArray(data) ? data : [];
        } catch (e) {
            return [];
        }
    }

    function writeProfiles(key, data) {
        localStorage.setItem(key, JSON.stringify(data));
    }

    function deleteProfile(id) {
        const profiles = readProfiles("kidsProfiles");
        const profile = profiles.find(p => String(p.id) === String(id));

        if (!profile) {
            alert("Profile not found. Please refresh the page.");
            return;
        }

        if (!confirm("Permanently delete " + profile.name + "'s profile?")) {
            return;
        }

        const remaining = profiles.filter(p => String(p.id) !== String(id));

        writeProfiles("kidsProfiles", remaining);

        const world = readProfiles("kidsWorldProfiles");
        writeProfiles(
            "kidsWorldProfiles",
            world.filter(p => String(p.id) !== String(id))
        );

        if (String(localStorage.getItem("kidsActiveProfile")) === String(id)) {
            localStorage.removeItem("kidsActiveProfile");
        }

        if (window.KidsProfiles) {
            window.KidsProfiles.profiles = remaining;
        }

        renderProfiles();

        const message = document.getElementById("profileMessage");
        if (message) {
            message.textContent = profile.name + "'s profile deleted successfully.";
        }
    }

    function openProfile(profile) {
        localStorage.setItem("kidsActiveProfile", String(profile.id));

        const world = readProfiles("kidsWorldProfiles")
            .filter(p => String(p.id) !== String(profile.id));

        world.push(profile);
        writeProfiles("kidsWorldProfiles", world);

        window.location.href = "index.html";
    }

    function renderProfiles() {
        const list = document.getElementById("profileList");
        if (!list) return;

        list.replaceChildren();

        const profiles = readProfiles("kidsProfiles");

        if (!profiles.length) {
            const empty = document.createElement("p");
            empty.textContent = "No profiles saved yet. Create your first profile!";
            list.appendChild(empty);
            return;
        }

        profiles.forEach(profile => {
            const card = document.createElement("article");
            card.className = "activity-card";
            card.style.cssText = "padding:18px;margin:12px 0;border-radius:16px;";

            const heading = document.createElement("h3");
            heading.textContent = (profile.avatar || "🦊") + " " + profile.name;

            const age = document.createElement("p");
            age.textContent = "Age: " + profile.age;

            const actions = document.createElement("div");
            actions.style.cssText = "display:flex;gap:12px;flex-wrap:wrap;margin-top:12px;";

            const open = document.createElement("button");
            open.type = "button";
            open.textContent = "👤 Open My Profile";
            open.style.cssText = "background:#2563eb;color:white;border:0;border-radius:10px;padding:11px 18px;font-weight:bold;cursor:pointer;";
            open.onclick = function () {
                openProfile(profile);
            };

            const del = document.createElement("button");
            del.type = "button";
            del.textContent = "🗑️ Delete Profile";
            del.style.cssText = "background:#dc2626;color:white;border:0;border-radius:10px;padding:11px 18px;font-weight:bold;cursor:pointer;";
            del.onclick = function () {
                deleteProfile(profile.id);
            };

            actions.append(open, del);
            card.append(heading, age, actions);
            list.appendChild(card);
        });
    }

    function start() {
        const saveButton = document.getElementById("saveProfile");

        if (saveButton) {
            saveButton.onclick = function (event) {
                event.preventDefault();

                const name = document.getElementById("childName").value.trim();
                const age = Number(document.getElementById("childAge").value);
                const avatar = document.getElementById("childAvatar").value;
                const message = document.getElementById("profileMessage");

                if (!name || !Number.isInteger(age) || age < 4 || age > 14) {
                    if (message) message.textContent = "Enter a name and age between 4 and 14.";
                    return;
                }

                if (!window.KidsProfiles || !window.KidsProfiles.add(name, age, avatar)) {
                    if (message) message.textContent = "Could not save profile. Please try again.";
                    return;
                }

                const profiles = readProfiles("kidsProfiles");
                openProfile(profiles[profiles.length - 1]);
            };
        }

        renderProfiles();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", start);
    } else {
        start();
    }
})();
