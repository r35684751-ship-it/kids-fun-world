(function () {
  const KEY = "kidsProgressByProfile";
  const ACTIVE = "kidsActiveProfile";

  function read() {
    try { return JSON.parse(localStorage.getItem(KEY) || "{}"); }
    catch { return {}; }
  }

  function getId() {
    return localStorage.getItem(ACTIVE) || "default";
  }

  function recordActivity(title) {
    const data = read();
    const id = getId();

    if (!Array.isArray(data[id])) data[id] = [];

    data[id].unshift({
      title: title,
      date: new Date().toLocaleString(),
      timestamp: Date.now()
    });

    data[id] = data[id].slice(0, 100);
    localStorage.setItem(KEY, JSON.stringify(data));
  }

  const page = location.pathname.split("/").pop()
    .replace(".html", "").replace(/-/g, " ");

  if (page && page !== "parent" && page !== "index") {
    recordActivity(page.replace(/\b\w/g, c => c.toUpperCase()));
  }

  function renderReport() {
    if (!location.pathname.endsWith("parent.html")) return;

    const main = document.querySelector("main");
    if (!main || document.getElementById("child-progress-report")) return;

    const panel = document.createElement("section");
    panel.className = "panel";
    panel.id = "child-progress-report";
    panel.innerHTML = `
      <h2>📊 Child Learning Progress</h2>
      <p id="progress-child-name"></p>
      <h3 id="progress-total">Activities completed: 0</h3>
      <div id="progress-history"></div>
    `;

    main.appendChild(panel);
    updateReport();
  }

  function updateReport() {
    const panel = document.getElementById("child-progress-report");
    if (!panel) return;

    const profiles = (() => {
      try { return JSON.parse(localStorage.getItem("kidsWorldProfiles") || "[]"); }
      catch { return []; }
    })();

    const id = getId();
    const child = profiles.find(p => String(p.id) === String(id));
    const data = read();
    const activities = Array.isArray(data[id]) ? data[id] : [];

    document.getElementById("progress-child-name").textContent =
      "👧 " + (child ? child.name : "Guest Profile");

    document.getElementById("progress-total").textContent =
      "Activities visited: " + activities.length;

    const history = document.getElementById("progress-history");
    history.innerHTML = "";

    if (!activities.length) {
      history.textContent = "No learning activities recorded yet.";
      return;
    }

    activities.slice(0, 10).forEach(item => {
      const row = document.createElement("p");
      row.style.cssText = "padding:10px;background:#f4f1ff;border-radius:10px;margin:8px 0";
      row.textContent = "📚 " + item.title + " — " + item.date;
      history.appendChild(row);
    });
  }

  window.KidsProgress = { recordActivity, updateReport };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderReport);
  } else renderReport();

  window.addEventListener("kids-stars-updated", updateReport);
  window.addEventListener("storage", updateReport);
})();
