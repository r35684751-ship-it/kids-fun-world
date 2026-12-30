document.addEventListener("DOMContentLoaded", () => {
    const nameInput = document.getElementById("childName");
    const ageInput = document.getElementById("childAge");
    const avatarInput = document.getElementById("childAvatar");
    const saveButton = document.getElementById("saveProfile");
    const message = document.getElementById("profileMessage");
    const list = document.getElementById("profileList");

    function renderProfiles() {
        list.replaceChildren();

        window.KidsProfiles.getAll().forEach(profile => {
            const card = document.createElement("article");
            card.className = "activity-card";

            const title = document.createElement("h3");
            title.textContent = `${profile.avatar} ${profile.name}`;

            const age = document.createElement("p");
            age.textContent = `Age: ${profile.age}`;

            const remove = document.createElement("button");
            remove.className = "btn";
            remove.textContent = "Delete Profile";
            remove.addEventListener("click", () => {
                window.KidsProfiles.remove(profile.id);
                renderProfiles();
            });

            card.append(title, age, remove);
            list.appendChild(card);
        });
    }

    saveButton.addEventListener("click", () => {
        const name = nameInput.value.trim();
        const age = Number(ageInput.value);

        if (!name || !Number.isInteger(age) || age < 4 || age > 14) {
            message.textContent = "Please enter a name and age between 4 and 14.";
            return;
        }

        if (window.KidsProfiles.add(name, age, avatarInput.value)) {
            message.textContent = "Profile saved successfully!";
            nameInput.value = "";
            ageInput.value = "";
            renderProfiles();
        }
    });

    renderProfiles();
});
