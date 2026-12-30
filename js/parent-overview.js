(function () {
  const get = key => {
    try { return JSON.parse(localStorage.getItem(key) || "null"); }
    catch { return null; }
  };

  const activeId = localStorage.getItem("kidsActiveProfile") || "default";

  function activeProfile() {
    const profiles = get("kidsWorldProfiles") || [];
    return Array.isArray(profiles)
      ? profiles.find(p => String(p.id) === String(activeId)) ||
        profiles.find(p => String(p.name) === String(activeId))
      : null;
  }

  function secondsToday() {
    const data = get("kidsDailyScreenTime");
    if (!data) return 0;
    if (typeof data === "number") return data;
    if (typeof data.seconds === "number") return data.seconds;
    if (typeof data.totalSeconds === "number") return data.totalSeconds;
    return 0;
  }

  function formatTime(seconds) {
    seconds = Math.max(0, Number(seconds) || 0);
    const mins = Math.floor(seconds / 60);
    const hours = Math.floor(mins / 60);
    return hours ? hours + "h " + (mins % 60) + "m" : mins + " min";
  }

  function getHistory() {
    const data = get("cartoonHistory");
    if (Array.isArray(data)) return data;
    if (data && Array.isArray(data.items)) return data.items;
    return [];
  }

  function getProgress() {
    const all = get("kidsProgressByProfile") || {};
    const data = all[activeId];
    return Array.isArray(data) ? data : [];
  }

  function render() {
    if (document.getElementById("parentOverviewUpgrade")) return;

    const main = document.querySelector("main") || document.body;
    const profile = activeProfile();
    const stars = get("kidsStarsByProfile") || {};
    const starCount = Number(stars[activeId] || 0);
    const progress = getProgress();
    const history = getHistory();

    const panel = document.createElement("section");
    panel.id = "parentOverviewUpgrade";
    panel.className = "parent-overview";

    const title = document.createElement("h2");
    title.textContent = "🌈 Parent Activity Overview";

    const child = document.createElement("p");
    child.style.textAlign = "center";
    child.style.fontWeight = "bold";
    child.textContent = "👶 Active Child: " +
      (profile ? profile.name : "Default Profile");

    const stats = document.createElement("div");
    stats.className = "parent-stats";

    [
      ["⭐", starCount, "Total Stars"],
      ["📚", progress.length, "Activities Visited"],
      ["🎬", history.length, "Video History"],
      ["⏱️", formatTime(secondsToday()), "Today's Screen Time"]
    ].forEach(([emoji, value, label]) => {
      const card = document.createElement("div");
      card.className = "parent-stat";
      const big = document.createElement("span");
      big.className = "big";
      big.textContent = emoji + " " + value;
      const small = document.createElement("small");
      small.textContent = label;
      card.append(big, small);
      stats.appendChild(card);
    });

    const recent = document.createElement("div");
    recent.className = "parent-overview-list";
    const heading = document.createElement("h3");
    heading.textContent = "🕒 Recent Activities";
    recent.appendChild(heading);

    const recentItems = progress.slice(-8).reverse();
    if (!recentItems.length) {
      const empty = document.createElement("p");
      empty.textContent = "No activity recorded yet.";
      recent.appendChild(empty);
    }

    recentItems.forEach(item => {
      const line = document.createElement("div");
      line.className = "parent-overview-item";
      line.textContent = "📌 " +
        (item.title || item.name || item.page || "Activity") +
        (item.time ? " — " + new Date(item.time).toLocaleString() : "");
      recent.appendChild(line);
    });

    const videos = document.createElement("div");
    videos.className = "parent-overview-list";
    const videoHeading = document.createElement("h3");
    videoHeading.textContent = "🎥 Recently Watched Videos";
    videos.appendChild(videoHeading);

    const recentVideos = history.slice(-6).reverse();
    if (!recentVideos.length) {
      const empty = document.createElement("p");
      empty.textContent = "No watched videos recorded yet.";
      videos.appendChild(empty);
    }

    recentVideos.forEach(item => {
      const line = document.createElement("div");
      line.className = "parent-overview-item";
      line.textContent = "▶️ " +
        (typeof item === "string"
          ? item
          : item.title || item.name || "Watched video");
      videos.appendChild(line);
    });

    const note = document.createElement("p");
    note.className = "parent-overview-note";
    note.textContent =
      "Note: Activity and screen-time information is stored in this browser. It may not sync across devices.";

    panel.append(title, child, stats, recent, videos, note);
    main.prepend(panel);
  }

  function start() {
    if (!location.pathname.endsWith("parent.html")) return;
    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else start();
})();
