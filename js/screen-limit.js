(function () {
  const KEY = "kidsScreenLimit";
  let limit = Number(localStorage.getItem(KEY) || 30);
  let warned = false;

  function addSettings() {
    if (!location.pathname.endsWith("parent.html")) return;
    if (document.getElementById("screen-limit-panel")) return;

    const panel = document.createElement("section");
    panel.className = "panel";
    panel.id = "screen-limit-panel";
    panel.innerHTML = `
      <h2>⏰ Daily Screen Time Limit</h2>
      <p>Choose the daily screen time allowed for children.</p>
      <select id="screen-limit-select" style="padding:12px;border-radius:10px">
        <option value="15">15 Minutes</option>
        <option value="30">30 Minutes</option>
        <option value="45">45 Minutes</option>
        <option value="60">60 Minutes</option>
        <option value="90">90 Minutes</option>
      </select>
      <p id="limit-status"></p>
    `;
    document.querySelector("main")?.appendChild(panel);

    const select = document.getElementById("screen-limit-select");
    select.value = String(limit);
    select.onchange = () => {
      limit = Number(select.value);
      localStorage.setItem(KEY, String(limit));
      warned = false;
      updateStatus();
    };
    updateStatus();
  }

  function updateStatus() {
    const status = document.getElementById("limit-status");
    if (!status) return;

    let data = {};
    try { data = JSON.parse(localStorage.getItem("kidsDailyScreenTime") || "{}"); }
    catch {}

    const minutes = Math.floor((data.seconds || 0) / 60);
    status.textContent = `Daily limit: ${limit} minutes | Used: ${minutes} minutes`;
  }

  setInterval(() => {
    let data = {};
    try { data = JSON.parse(localStorage.getItem("kidsDailyScreenTime") || "{}"); }
    catch {}

    const minutes = Math.floor((data.seconds || 0) / 60);
    updateStatus();

    if (minutes >= limit && !warned) {
      warned = true;
      alert("⏰ Your daily screen time limit is complete. Please take a break!");
    }
  }, 5000);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", addSettings);
  } else addSettings();
})();
