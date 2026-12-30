window.KidsGames = {
    games: [
        { id: "memory", name: "Memory Match", icon: "🧠", age: "4-14" },
        { id: "puzzle", name: "Puzzle Challenge", icon: "🧩", age: "4-14" },
        { id: "racing", name: "Mini Racing", icon: "🏎️", age: "7-14" },
        { id: "adventure", name: "Adventure Quest", icon: "🗺️", age: "7-14" }
    ],

    getAll() {
        return [...this.games];
    },

    start(id) {
        const game = this.games.find(item => item.id === id);
        if (!game) return false;

        window.KidsProgress?.record("game", game.name);
        window.KidsAudio?.click();
        window.location.href = `games/${game.id}.html`;
        return true;
    }
};
