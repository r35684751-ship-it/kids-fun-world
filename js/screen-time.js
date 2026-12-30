(function () {
  const KEY = "kidsDailyScreenTime";
  const LIMIT = 30;
  const today = new Date().toLocaleDateString("en-CA");
  let data = {};

  try { data = JSON.parse(localStorage.getItem(KEY) || "{}"); }
  catch { data = {}; }

  if (data.date !== today) data = { date: today, seconds: 0 };

  const started = Date.now();
  let warned30 = false;
  let warned60 = false;

  function save() {
    const seconds = data.seconds + Math.floor((Date.now() - started) / 1000);
    localStorage.setItem(KEY, JSON.stringify({
      date: today,
      seconds: seconds
    }));
    return seconds;
  }

  function format(seconds) {
    return Math.floor(seconds / 60) + " min " + (seconds % 60) + " sec";
  }

  function update() {
    const seconds = save();
    const el = document.getElementById("screen-time");
    if (el) el.textContent = format(seconds);

    if (seconds >= 1800 && !warned30) {
      warned30 = true;
      alert("⏰ 30 minutes completed! Take a short break.");
    }
    if (seconds >= 3600 && !warned60) {
      warned60 = true;
      alert("🌟 1 hour completed! Please take a longer break.");
    }
  }

  window.addEventListener("beforeunload", save);
  setInterval(update, 5000);

  if (location.pathname.endsWith("parent.html")) {
    function addReport() {
      const panel = document.createElement("section");
      panel.className = "panel";
      panel.innerHTML = '<h2>⏱️ Today Screen Time</h2><h2 id="screen-time">0 min 0 sec</h2><p>Time is counted on this browser for today.</p>';
      document.querySelector("main")?.prepend(panel);
      update();
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", addReport);
    } else addReport();
  }
})();
