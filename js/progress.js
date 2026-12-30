window.KidsProgress = {
    data: JSON.parse(localStorage.getItem("kidsProgress") || '{"gamesPlayed":0,"activitiesCompleted":0,"history":[]}'),

    save() {
        localStorage.setItem("kidsProgress", JSON.stringify(this.data));
    },

    record(type, title) {
        if (!["game", "activity"].includes(type) || !title) return false;

        if (type === "game") this.data.gamesPlayed++;
        if (type === "activity") this.data.activitiesCompleted++;

        this.data.history.unshift({
            type,
            title,
            date: new Date().toISOString()
        });

        this.data.history = this.data.history.slice(0, 100);
        this.save();
        return true;
    },

    getSummary() {
        return {
            gamesPlayed: this.data.gamesPlayed,
            activitiesCompleted: this.data.activitiesCompleted,
            history: [...this.data.history]
        };
    },

    reset() {
        this.data = { gamesPlayed: 0, activitiesCompleted: 0, history: [] };
        this.save();
    }
};
