(function () {
  const cinemaCategories = [
    ["🎬","Cartoon"],
    ["😂","Funny Videos"],
    ["📖","Kahaniyan"],
    ["🎵","Rhymes"],
    ["📝","Poems"],
    ["👻","Bhoot Stories"],
    ["🚀","Motivation"]
  ];

  const learningTopics = [
    ["🧍","Body Parts"],
    ["🍎","Fruits"],
    ["🥕","Vegetables"],
    ["🐘","Animals & Birds"],
    ["🌍","Science & Space"],
    ["🚦","Real Life Knowledge"],
    ["🔤","ABCD, Numbers & Colours"]
  ];

  function createCinemaCategories() {
    if (!location.pathname.endsWith("cartoon-cinema.html")) return;
    if (document.getElementById("cinema-category-upgrade")) return;

    const section = document.createElement("section");
    section.id = "cinema-category-upgrade";
    section.className = "smart-topic-upgrade";

    const heading = document.createElement("h2");
    heading.textContent = "🌈 Explore Kids Video Categories";

    const grid = document.createElement("div");
    grid.className = "cinema-category-upgrade";

    cinemaCategories.forEach(([emoji, name]) => {
      const button = document.createElement("button");
      button.textContent = emoji + "\n" + name;

      button.onclick = () => {
        const candidates = [...document.querySelectorAll(
          "button,a,[role=button]"
        )];

        const match = candidates.find(el =>
          el !== button &&
          el.textContent.trim().toLowerCase().includes(name.toLowerCase())
        );

        if (match) match.click();
        else {
          const player = document.querySelector("iframe,video");
          if (player) player.scrollIntoView({behavior:"smooth"});
          else section.scrollIntoView({behavior:"smooth"});
        }
      };

      grid.appendChild(button);
    });

    section.append(heading, grid);
    const target = document.querySelector("main") || document.body;
    target.prepend(section);
  }

  function createLearningGuide() {
    if (!location.pathname.endsWith("smart-learning.html")) return;
    if (document.getElementById("learning-topic-guide")) return;

    const section = document.createElement("section");
    section.id = "learning-topic-guide";
    section.className = "smart-topic-upgrade";

    const heading = document.createElement("h2");
    heading.textContent = "🌟 What Will We Learn Today?";

    const grid = document.createElement("div");
    grid.className = "cinema-category-upgrade";

    learningTopics.forEach(([emoji, name]) => {
      const button = document.createElement("button");
      button.textContent = emoji + "\n" + name;
      button.onclick = () => {
        const candidates = [...document.querySelectorAll(
          "button,a,[role=button]"
        )];

        const match = candidates.find(el =>
          el !== button &&
          el.textContent.trim().toLowerCase().includes(name.toLowerCase())
        );

        if (match) match.click();
        else section.scrollIntoView({behavior:"smooth"});
      };
      grid.appendChild(button);
    });

    section.append(heading, grid);
    const target = document.querySelector("main") || document.body;
    target.prepend(section);
  }

  function start() {
    createCinemaCategories();
    createLearningGuide();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else start();
})();
