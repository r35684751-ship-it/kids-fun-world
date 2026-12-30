window.KidsRewards = {
    data: JSON.parse(localStorage.getItem("kidsRewards") || '{"points":0,"stars":0,"badges":[]}'),

    save() {
        localStorage.setItem("kidsRewards", JSON.stringify(this.data));
    },

    addPoints(amount = 1) {
        amount = Number(amount);
        if (!Number.isInteger(amount) || amount < 1) return false;

        this.data.points += amount;
        this.data.stars += Math.floor(this.data.points / 10) - Math.floor((this.data.points - amount) / 10);
        this.save();
        window.KidsAudio?.reward();
        return true;
    },

    addBadge(name) {
        if (!name || this.data.badges.includes(name)) return false;
        this.data.badges.push(name);
        this.save();
        return true;
    },

    getSummary() {
        return {
            points: this.data.points,
            stars: this.data.stars,
            badges: [...this.data.badges]
        };
    }
};
