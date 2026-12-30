const readJSON = key => {
  try { return JSON.parse(localStorage.getItem(key) || "[]"); }
  catch { return []; }
};

document.getElementById("stars").textContent =
  localStorage.getItem("kidsFunWorldStars") || "0";

const history = readJSON("cartoonHistory");
const progress = readJSON("cartoonProgress");

document.getElementById("videos").textContent =
  Array.isArray(history) ? history.length : 0;

document.getElementById("stories").textContent =
  Array.isArray(progress) ? progress.length : 0;

const area = document.getElementById("history");
if (history.length) {
  area.innerHTML = "";
  history.slice(0, 15).forEach(item => {
    const p = document.createElement("p");
    p.textContent = typeof item === "string"
      ? item
      : (item.title || item.name || "Watched content");
    area.appendChild(p);
  });
}
