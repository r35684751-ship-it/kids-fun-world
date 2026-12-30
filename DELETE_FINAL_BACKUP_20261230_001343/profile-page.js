document.addEventListener("DOMContentLoaded", () => {
    const nameInput = document.getElementById("childName");
    const ageInput = document.getElementById("childAge");
    const avatarInput = document.getElementById("childAvatar");
    const saveButton = document.getElementById("saveProfile");
    const message = document.getElementById("profileMessage");
    const list = document.getElementById("profileList");

    if (!window.KidsProfiles || !list) return;

    function openProfile(profile) {
        localStorage.setItem("kidsActiveProfile", String(profile.id));
        let world = [];
        try { world = JSON.parse(localStorage.getItem("kidsWorldProfiles") || "[]"); } catch {}
        const i = world.findIndex(p => String(p.id) === String(profile.id));
        if (i >= 0) world[i] = profile;
        else world.push(profile);
        localStorage.setItem("kidsWorldProfiles", JSON.stringify(world));
        location.href = new URL("index.html", location.href).href;
    }

    function render() {
        list.replaceChildren();
        window.KidsProfiles.getAll().forEach(profile => {
            const card = document.createElement("article");
            card.className = "activity-card";
            card.style.cssText = "padding:18px;margin:12px 0;border-radius:16px;";

            const title = document.createElement("h3");
            title.textContent = (profile.avatar || "🦊") + " " + profile.name;

            const age = document.createElement("p");
            age.textContent = "Age: " + profile.age;

            const actions = document.createElement("div");
            actions.style.cssText = "display:flex;gap:12px;flex-wrap:wrap;margin-top:12px;";

            const open = document.createElement("button");
            open.type = "button";
            open.textContent = "👤 Open My Profile";
            open.style.cssText = "background:#2563eb;color:white;border:0;border-radius:10px;padding:11px 18px;font-weight:bold;cursor:pointer;";
            open.addEventListener("click", () => openProfile(profile));

            const del = document.createElement("button");
            del.type = "button";
            del.textContent = "🗑️ Delete Profile";
            del.style.cssText = "background:#dc2626;color:white;border:0;border-radius:10px;padding:11px 18px;font-weight:bold;cursor:pointer;";
            del.addEventListener("click", () => {
                if (!confirm("Delete " + profile.name + "'s profile?")) return;
                window.KidsProfiles.remove(profile.id);
                let world = [];
                try { world = JSON.parse(localStorage.getItem("kidsWorldProfiles") || "[]"); } catch {}
                localStorage.setItem("kidsWorldProfiles", JSON.stringify(
                    world.filter(p => String(p.id) !== String(profile.id))
                ));
                if (localStorage.getItem("kidsActiveProfile") === String(profile.id)) {
                    localStorage.removeItem("kidsActiveProfile");
                }
                render();
                if (message) message.textContent = "Profile deleted successfully.";
            });

            actions.append(open, del);
            card.append(title, age, actions);
            list.appendChild(card);
        });
    }

    if (saveButton) {
        saveButton.onclick = () => {
            const name = nameInput.value.trim();
            const age = Number(ageInput.value);
            if (!name || !Number.isInteger(age) || age < 4 || age > 14) {
                if (message) message.textContent = "Please enter a name and age between 4 and 14.";
                return;
            }
            if (window.KidsProfiles.add(name, age, avatarInput ? avatarInput.value : "🦊")) {
                const all = window.KidsProfiles.getAll();
                openProfile(all[all.length - 1]);
            }
        };
    }
    render();
});
document.addEventListener("DOMContentLoaded", () => {
    const list = document.getElementById("profileList");
    if (!list) return;

    // Capture delete clicks before older button handlers run.
    list.addEventListener("click", function(event) {
        const button = event.target.closest("button");
        if (!button || !/delete profile/i.test(button.textContent || "")) return;

        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation();

        const cards = Array.from(list.querySelectorAll("article"));
        const card = button.closest("article");
        const index = cards.indexOf(card);

        let profiles = [];
        try {
            profiles = JSON.parse(localStorage.getItem("kidsProfiles") || "[]");
        } catch {}

        const profile = profiles[index];
        if (!profile) {
            alert("Profile nahi mila. Page refresh karke dobara try karein.");
            return;
        }

        if (!confirm("Kya aap " + profile.name + " ka profile delete karna chahte hain?")) return;

        const id = String(profile.id);

        for (const key of ["kidsProfiles", "kidsWorldProfiles"]) {
            try {
                const saved = JSON.parse(localStorage.getItem(key) || "[]");
                localStorage.setItem(key, JSON.stringify(
                    saved.filter(p => String(p.id) !== id)
                ));
            } catch {}
        }

        if (localStorage.getItem("kidsActiveProfile") === id) {
            localStorage.removeItem("kidsActiveProfile");
        }

        if (window.KidsProfiles) {
            window.KidsProfiles.profiles = profiles.filter(p => String(p.id) !== id);
            if (typeof window.KidsProfiles.save === "function") {
                window.KidsProfiles.save();
            }
        }

        alert("Profile successfully deleted!");
        location.reload();
    }, true);
});
