window.KidsProfiles = {
    profiles: JSON.parse(localStorage.getItem("kidsProfiles") || "[]"),

    save() {
        localStorage.setItem("kidsProfiles", JSON.stringify(this.profiles));
    },

    add(name, age, avatar = "🦊") {
        if (!name || !Number.isInteger(Number(age)) || age < 4 || age > 14) {
            return false;
        }

        this.profiles.push({
            id: Date.now().toString(),
            name: name.trim(),
            age: Number(age),
            avatar
        });

        this.save();
        return true;
    },

    getAll() {
        return [...this.profiles];
    },

    remove(id) {
        this.profiles = this.profiles.filter(profile => profile.id !== id);
        this.save();
    }
};
