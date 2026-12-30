(function () {
  const translations = {
    "Home":"होम",
    "Play":"खेलें",
    "Games":"खेल",
    "Learning":"पढ़ाई",
    "Stories":"कहानियाँ",
    "Music":"संगीत",
    "Rewards":"इनाम",
    "Profile":"प्रोफाइल",
    "Parent Dashboard":"अभिभावक डैशबोर्ड",
    "Cartoon Cinema":"कार्टून सिनेमा",
    "Smart Learning World":"स्मार्ट लर्निंग वर्ल्ड",
    "Funny Videos":"मज़ेदार वीडियो",
    "Rhymes":"कविताएँ",
    "Poems":"बाल कविताएँ",
    "Motivation":"प्रेरणा",
    "Adventure":"रोमांच",
    "Memory Game":"याददाश्त का खेल",
    "Puzzle":"पहेली",
    "Racing":"रेसिंग",
    "Art Studio":"कला स्टूडियो",
    "Brain World":"दिमागी खेल",
    "Ocean World":"समुद्र की दुनिया",
    "Space World":"अंतरिक्ष की दुनिया",
    "Animal Kingdom":"जानवरों की दुनिया",
    "Fashion Studio":"फैशन स्टूडियो",
    "Total Stars":"कुल सितारे",
    "Activities Visited":"देखी गई गतिविधियाँ",
    "Recent Activities":"हाल की गतिविधियाँ",
    "Recently Watched Videos":"हाल में देखे गए वीडियो",
    "Today's Screen Time":"आज का स्क्रीन टाइम",
    "Select Profile":"प्रोफाइल चुनें",
    "Save":"सेव करें",
    "Cancel":"रद्द करें",
    "Next":"आगे",
    "Previous":"पिछला",
    "Start":"शुरू करें",
    "Continue":"जारी रखें",
    "Play Again":"फिर से खेलें",
    "Submit":"जमा करें",
    "Correct!":"सही जवाब!",
    "Try Again":"फिर कोशिश करें",
    "Search":"खोजें",
    "Welcome":"स्वागत है",
    "Choose Your World":"अपनी दुनिया चुनें",
    "Explore":"खोजें",
    "Watch Videos":"वीडियो देखें",
    "No activity recorded yet.":"अभी कोई गतिविधि दर्ज नहीं हुई है।",
    "No watched videos recorded yet.":"अभी कोई वीडियो देखने का रिकॉर्ड नहीं है।"
  };

  const reverse = {};
  Object.keys(translations).forEach(key => {
    reverse[translations[key]] = key;
  });

  let language = localStorage.getItem("kidsWorldLanguage") || "en";

  function translateText(root) {
    const walker = document.createTreeWalker(
      root,
      NodeFilter.SHOW_TEXT
    );
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);

    nodes.forEach(node => {
      const original = node.nodeValue;
      const trimmed = original.trim();
      if (!trimmed) return;

      let replacement = null;
      if (language === "hi") {
        replacement = translations[trimmed];
      } else {
        replacement = reverse[trimmed];
      }

      if (replacement) {
        node.nodeValue = original.replace(trimmed, replacement);
      }
    });
  }

  function applyLanguage() {
    document.documentElement.lang = language === "hi" ? "hi" : "en";
    translateText(document.body);

    const button = document.getElementById("kidsLanguageButton");
    if (button) {
      button.textContent = language === "hi"
        ? "🌐 English"
        : "🌐 हिंदी";
    }
  }

  function createButton() {
    if (document.getElementById("kidsLanguageButton")) return;

    const button = document.createElement("button");
    button.id = "kidsLanguageButton";
    button.className = "language-switcher";
    button.type = "button";

    button.addEventListener("click", () => {
      language = language === "en" ? "hi" : "en";
      localStorage.setItem("kidsWorldLanguage", language);
      applyLanguage();
    });

    document.body.appendChild(button);
    applyLanguage();
  }

  function start() {
    createButton();

    const observer = new MutationObserver(records => {
      records.forEach(record => {
        record.addedNodes.forEach(node => {
          if (node.nodeType === Node.ELEMENT_NODE) {
            translateText(node);
          } else if (node.nodeType === Node.TEXT_NODE) {
            const trimmed = node.nodeValue.trim();
            const replacement = language === "hi"
              ? translations[trimmed]
              : reverse[trimmed];

            if (replacement) {
              node.nodeValue = node.nodeValue.replace(trimmed, replacement);
            }
          }
        });
      });
    });

    observer.observe(document.body, {
      childList:true,
      subtree:true
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
