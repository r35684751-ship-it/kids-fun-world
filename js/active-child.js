(function () {
  const KEY = "kidsWorldProfiles";
  const ACTIVE = "kidsActiveProfile";

  function showProfile() {
    if (!location.pathname.endsWith("parent.html")) return;

    let profiles = [];
    try { profiles = JSON.parse(localStorage.getItem(KEY) || "[]"); }
    catch {}

    let active = profiles.find(p =>
      String(p.id) === String(localStorage.getItem(ACTIVE))
    );

    if (!active && profiles.length) {
      active = profiles[0];
      localStorage.setItem(ACTIVE, String(active.id));
    }

    let panel = document.getElementById("active-child-panel");
    if (!panel) {
      panel = document.createElement("section");
      panel.id = "active-child-panel";
      panel.className = "panel";
      document.querySelector("main")?.prepend(panel);
    }

    if (!active) {
      panel.textContent = "👋 Add a child profile to see a personalized dashboard.";
      return;
    }

    panel.innerHTML = "";
    const title = document.createElement("h2");
    title.textContent = "🌈 Welcome, " + active.name + "!";
    const details = document.createElement("p");
    details.textContent = "Age: " + active.age + " years | " +
      (active.age <= 6 ? "Little Explorer 🧸" :
       active.age <= 10 ? "Junior Explorer 🚀" : "Teen Explorer 🌟");

    const select = document.createElement("select");
    select.style.cssText = "padding:12px;border:1px solid #ccc;border-radius:10px;max-width:100%";
    profiles.forEach(p => {
      const option = document.createElement("option");
      option.value = p.id;
      option.textContent = p.name;
      option.selected = p.id === active.id;
      select.appendChild(option);
    });

    select.onchange = () => {
      localStorage.setItem(ACTIVE, select.value);
      showProfile();
    };

    const label = document.createElement("p");
    label.textContent = "Switch Child Profile:";
    panel.append(title, details, label, select);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", showProfile);
  } else showProfile();
})();
