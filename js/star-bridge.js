(function () {
  const KEY = "kidsStarsByProfile";
  const ACTIVE = "kidsActiveProfile";

  function read() {
    try { return JSON.parse(localStorage.getItem(KEY) || "{}"); }
    catch { return {}; }
  }

  function id() {
    return localStorage.getItem(ACTIVE) || "default";
  }

  function getStars() {
    return Number(read()[id()] || 0);
  }

  function addPoints(points = 1) {
    const amount = Math.max(0, Number(points) || 0);
    const data = read();
    data[id()] = Number(data[id()] || 0) + amount;
    localStorage.setItem(KEY, JSON.stringify(data));

    window.dispatchEvent(new CustomEvent("kids-stars-updated", {
      detail: { total: data[id()], added: amount, profileId: id() }
    }));

    return data[id()];
  }

  // Migrate previous global stars once.
  if (!localStorage.getItem("kidsStarsMigrated")) {
    const old = Number(localStorage.getItem("kidsFunWorldStars") || 0);
    const data = read();
    const activeId = id();
    if (old && data[activeId] === undefined) {
      data[activeId] = old;
      localStorage.setItem(KEY, JSON.stringify(data));
    }
    localStorage.setItem("kidsStarsMigrated", "yes");
  }

  window.KidsRewards = window.KidsRewards || {};
  window.KidsRewards.addPoints = addPoints;
  window.KidsRewards.getStars = getStars;
})();
