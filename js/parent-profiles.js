(function () {
  const KEY = "kidsWorldProfiles";
  const ACTIVE = "kidsActiveProfile";

  const read = () => {
    try { return JSON.parse(localStorage.getItem(KEY) || "[]"); }
    catch { return []; }
  };

  function render() {
    const list = document.getElementById("child-profile-list");
    if (!list) return;

    list.innerHTML = "";
    const profiles = read();
    const active = localStorage.getItem(ACTIVE);

    if (!profiles.length) {
      list.textContent = "No child profiles added yet.";
      return;
    }

    profiles.forEach(child => {
      const card = document.createElement("article");
      card.style.cssText = "padding:16px;margin:12px 0;background:#f4f1ff;border-radius:15px;display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap";

      const info = document.createElement("div");
      const heading = document.createElement("strong");
      heading.textContent = "👧 " + child.name;
      const age = document.createElement("p");
      age.textContent = "Age: " + child.age + " years";
      const status = document.createElement("small");
      status.textContent = String(active) === String(child.id) ? "⭐ Active Profile" : "Child Profile";
      info.append(heading, age, status);

      const actions = document.createElement("div");
      actions.style.cssText = "display:flex;gap:7px;flex-wrap:wrap";

      function makeButton(label, color, action) {
        const btn = document.createElement("button");
        btn.textContent = label;
        btn.style.cssText = `padding:9px;border:0;border-radius:9px;background:${color};color:white;cursor:pointer`;
        btn.onclick = action;
        actions.appendChild(btn);
      }

      makeButton("⭐ Select", "#7657df", () => {
        localStorage.setItem(ACTIVE, String(child.id));
        render();
      });

      makeButton("✏️ Edit", "#159b91", () => {
        const name = prompt("Enter child's name:", child.name);
        if (name === null) return;
        const ageValue = prompt("Enter age (4 to 14):", child.age);
        if (ageValue === null) return;
        const age = Number(ageValue);
        if (!name.trim() || !Number.isInteger(age) || age < 4 || age > 14) {
          alert("Enter a valid name and age from 4 to 14.");
          return;
        }
        const updated = read().map(p =>
          p.id === child.id ? {...p, name:name.trim(), age} : p
        );
        localStorage.setItem(KEY, JSON.stringify(updated));
        render();
      });

      makeButton("🗑️ Delete", "#e75d78", () => {
        if (!confirm("Delete this child profile?")) return;
        const updated = read().filter(p => p.id !== child.id);
        localStorage.setItem(KEY, JSON.stringify(updated));
        if (String(localStorage.getItem(ACTIVE)) === String(child.id)) {
          localStorage.removeItem(ACTIVE);
        }
        render();
      });

      card.append(info, actions);
      list.appendChild(card);
    });
  }

  function start() {
    if (!location.pathname.endsWith("parent.html")) return;
    if (!document.getElementById("child-profile-list")) return;
    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else start();
})();
