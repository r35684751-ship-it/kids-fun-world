document.addEventListener("DOMContentLoaded", () => {
    const summary = window.KidsRewards.getSummary();

    document.getElementById("totalPoints").textContent = summary.points;
    document.getElementById("totalStars").textContent = summary.stars;
    document.getElementById("totalBadges").textContent = summary.badges.length;

    const badgeList = document.getElementById("badgeList");
    badgeList.replaceChildren();

    if (summary.badges.length === 0) {
        badgeList.textContent = "No badges earned yet. Keep playing!";
    }

    summary.badges.forEach(name => {
        const badge = document.createElement("article");
        badge.className = "activity-card";
        badge.textContent = `🏅 ${name}`;
        badgeList.appendChild(badge);
    });
});
