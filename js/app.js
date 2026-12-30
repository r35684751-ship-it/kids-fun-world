const worldData = [
{
icon:"🏎️",en:"Racing World",hi:"रेसिंग वर्ल्ड",
descEn:"Enjoy exciting racing games!",descHi:"मजेदार रेसिंग गेम खेलें!",
url:"games/racing.html"
},
{
icon:"🧩",en:"Puzzle World",hi:"पहेली वर्ल्ड",
descEn:"Solve fun puzzles!",descHi:"मजेदार पहेलियाँ सुलझाएँ!",
url:"games/puzzle.html"
},
{
icon:"🎨",en:"Art Studio",hi:"आर्ट स्टूडियो",
descEn:"Create colourful artwork!",descHi:"रंगीन चित्र बनाएँ!",
url:"activities/art-studio.html"
},
{
icon:"📖",en:"Story World",hi:"कहानी वर्ल्ड",
descEn:"Discover magical stories!",descHi:"जादुई कहानियाँ पढ़ें!",
url:"activities/stories.html"
},
{
icon:"🎵",en:"Music World",hi:"म्यूजिक वर्ल्ड",
descEn:"Create and enjoy music!",descHi:"संगीत बनाएँ और सुनें!",
url:"activities/music.html"
},
{
icon:"🧠",en:"Brain World",hi:"ब्रेन वर्ल्ड",
descEn:"Train your smart brain!",descHi:"अपने दिमाग को तेज बनाएँ!",
url:"activities/brain.html"
},
{
icon:"📚",en:"Learning World",hi:"लर्निंग वर्ल्ड",
descEn:"Learn with fun quizzes!",descHi:"क्विज़ के साथ सीखें!",
url:"activities/quiz.html"
},
{
icon:"🗺️",en:"Adventure World",hi:"एडवेंचर वर्ल्ड",
descEn:"Explore exciting adventures!",descHi:"रोमांचक दुनिया खोजें!",
url:"games/adventure.html"
},
{
icon:"🐠",en:"Ocean World",hi:"ओशन वर्ल्ड",
descEn:"Explore the deep blue sea!",descHi:"समुद्र की दुनिया देखें!",
url:"worlds/ocean.html"
},
{
icon:"🚀",en:"Space World",hi:"स्पेस वर्ल्ड",
descEn:"Travel through space!",descHi:"अंतरिक्ष की सैर करें!",
url:"worlds/space.html"
},
{
icon:"🦁",en:"Animal Kingdom",hi:"एनिमल किंगडम",
descEn:"Meet amazing animals!",descHi:"अद्भुत जानवरों से मिलें!",
url:"worlds/animals.html"
},
{
icon:"👗",en:"Fashion Studio",hi:"फैशन स्टूडियो",
descEn:"Create your own style!",descHi:"अपना स्टाइल बनाएँ!",
url:"worlds/fashion.html"
}
];

let currentLanguage = localStorage.getItem("kidsLanguage") || "en";

function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(window.kidsToastTimer);
    window.kidsToastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

function renderWorlds() {
    const grid = document.getElementById("worldGrid");
    if (!grid) return;

    grid.replaceChildren();

    worldData.forEach((world, index) => {
        const card = document.createElement("a");
        card.className = "world-card slide-in-up";
        card.href = world.url;
        card.style.animationDelay = `${index * 0.06}s`;
        card.style.textDecoration = "none";
        card.setAttribute("aria-label", currentLanguage === "hi" ? world.hi : world.en);

        const icon = document.createElement("span");
        icon.className = "world-icon";
        icon.textContent = world.icon;

        const heading = document.createElement("h3");
        heading.textContent = currentLanguage === "hi" ? world.hi : world.en;

        const description = document.createElement("p");
        description.textContent = currentLanguage === "hi" ? world.descHi : world.descEn;

        const play = document.createElement("span");
        play.className = "world-play";
        play.textContent = currentLanguage === "hi" ? "खेलें और देखें" : "Play & Explore";

        card.append(icon, heading, description, play);
        grid.appendChild(card);
    });
}

function updateLanguage() {
    document.body.classList.toggle("hindi", currentLanguage === "hi");

    document.querySelectorAll("[data-en][data-hi]").forEach(element => {
        element.textContent = currentLanguage === "hi"
            ? element.dataset.hi
            : element.dataset.en;
    });

    const languageBtn = document.getElementById("languageBtn");
    if (languageBtn) {
        languageBtn.textContent = currentLanguage === "hi" ? "English" : "हिंदी";
    }

    document.documentElement.lang = currentLanguage;
    localStorage.setItem("kidsLanguage", currentLanguage);
    renderWorlds();
}

document.addEventListener("DOMContentLoaded", () => {
    renderWorlds();
    updateLanguage();

    document.getElementById("languageBtn")?.addEventListener("click", () => {
        currentLanguage = currentLanguage === "en" ? "hi" : "en";
        updateLanguage();
    });

    document.getElementById("profileBtn")?.addEventListener("click", () => {
        window.location.href = "profile.html";
    });

    document.getElementById("parentBtn")?.addEventListener("click", () => {
        window.location.href = "profile.html";
    });

    console.log("KIDS FUN WORLD homepage integration loaded!");
});

// KIDS CARTOON CINEMA HOMEPAGE INTEGRATION
(function(){
  function addCartoonCinema(){
    const grid=document.getElementById("worldGrid");
    if(!grid || document.getElementById("cartoonCinemaHomeCard")) return;

    const card=document.createElement("a");
    card.id="cartoonCinemaHomeCard";
    card.href="activities/cartoon-cinema.html";
    card.className="world-card";
    card.style.cssText="display:block;text-decoration:none;color:inherit;background:linear-gradient(135deg,#ffb5d5,#ffd77e);border-radius:22px;padding:22px;text-align:center;box-shadow:0 8px 20px #0002;";
    card.innerHTML='<div style="font-size:48px">🍿🎬</div><h3>Cartoon Cinema</h3><p>Funny Cartoons & Amazing Stories</p><strong>WATCH NOW ▶</strong>';
    grid.appendChild(card);
  }
  if(document.readyState==="loading"){
    document.addEventListener("DOMContentLoaded",addCartoonCinema);
  }else{
    addCartoonCinema();
  }
})();

// SMART LEARNING WORLD INTEGRATION
(function(){
 function addSmartLearning(){
  const grid=document.getElementById("worldGrid");
  if(!grid || document.getElementById("smartLearningHomeCard"))return;
  const card=document.createElement("a");
  card.id="smartLearningHomeCard";
  card.href="activities/smart-learning.html";
  card.className="world-card";
  card.style.cssText="display:block;text-decoration:none;color:inherit;background:linear-gradient(135deg,#a8e8ff,#cbb7ff);border-radius:22px;padding:22px;text-align:center;box-shadow:0 8px 20px #0002;";
  card.innerHTML='<div style="font-size:48px">🧠🎓</div><h3>Smart Learning World</h3><p>Learn Body Parts, Fruits, Animals, Science & More!</p><strong>START LEARNING ▶</strong>';
  grid.appendChild(card);
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",addSmartLearning);
 else addSmartLearning();
})();
