const DEFAULT_ANIMALS = [
 {id:"lion",e:"🦁",en:"Lion",hi:"शेर",a:"Roars loudly and is called the king of the jungle.",b:"ज़ोर से दहाड़ता है और जंगल का राजा कहलाता है।",query:"lion roar",aliases:["lion"]},
 {id:"elephant",e:"🐘",en:"Elephant",hi:"हाथी",a:"It has a long trunk and excellent memory.",b:"इसकी लंबी सूंड और अच्छी याददाश्त होती है।",query:"elephant trumpet",aliases:["elephant"]},
 {id:"dolphin",e:"🐬",en:"Dolphin",hi:"डॉल्फिन",a:"Dolphins are intelligent sea mammals.",b:"डॉल्फिन बुद्धिमान समुद्री स्तनधारी हैं।",query:"dolphin clicks whistles",aliases:["dolphin"]},
 {id:"giraffe",e:"🦒",en:"Giraffe",hi:"जिराफ",a:"It is the tallest living land animal.",b:"यह धरती का सबसे लंबा स्थलीय जानवर है।",query:"giraffe sound",aliases:["giraffe"]},
 {id:"penguin",e:"🐧",en:"Penguin",hi:"पेंगुइन",a:"Penguins are birds that swim well.",b:"पेंगुइन अच्छे तैराक पक्षी हैं।",query:"penguin call",aliases:["penguin"]},
 {id:"panda",e:"🐼",en:"Panda",hi:"पांडा",a:"Giant pandas love eating bamboo.",b:"विशाल पांडा को बाँस खाना पसंद है।",query:"giant panda sound",aliases:["panda"]},
 {id:"butterfly",e:"🦋",en:"Butterfly",hi:"तितली",a:"Butterflies taste using their feet.",b:"तितलियाँ अपने पैरों से स्वाद पहचानती हैं।",query:"butterfly sound",aliases:["butterfly"]},
 {id:"turtle",e:"🐢",en:"Turtle",hi:"कछुआ",a:"A turtle has a protective shell.",b:"कछुए के पास सुरक्षा के लिए मजबूत खोल होता है।",query:"turtle vocalization",aliases:["turtle"] }
];

const ANIMAL_CATALOG = [
 {id:"tiger",e:"🐅",en:"Tiger",hi:"बाघ",query:"tiger roar",aliases:["tiger"]},
 {id:"wolf",e:"🐺",en:"Wolf",hi:"भेड़िया",query:"wolf howl",aliases:["wolf"]},
 {id:"dog",e:"🐕",en:"Dog",hi:"कुत्ता",query:"dog bark",aliases:["dog"]},
 {id:"cat",e:"🐈",en:"Cat",hi:"बिल्ली",query:"cat meow",aliases:["cat"]},
 {id:"horse",e:"🐎",en:"Horse",hi:"घोड़ा",query:"horse neigh",aliases:["horse"]},
 {id:"cow",e:"🐄",en:"Cow",hi:"गाय",query:"cow moo",aliases:["cow"]},
 {id:"goat",e:"🐐",en:"Goat",hi:"बकरी",query:"goat bleat",aliases:["goat"]},
 {id:"sheep",e:"🐑",en:"Sheep",hi:"भेड़",query:"sheep bleat",aliases:["sheep"]},
 {id:"duck",e:"🦆",en:"Duck",hi:"बतख",query:"duck quack",aliases:["duck"]},
 {id:"rooster",e:"🐓",en:"Rooster",hi:"मुर्गा",query:"rooster crow",aliases:["rooster","cock"]},
 {id:"frog",e:"🐸",en:"Frog",hi:"मेंढक",query:"frog croak",aliases:["frog"]},
 {id:"snake",e:"🐍",en:"Snake",hi:"साँप",query:"snake hiss",aliases:["snake"]},
 {id:"monkey",e:"🐒",en:"Monkey",hi:"बंदर",query:"monkey calls",aliases:["monkey"]},
 {id:"bear",e:"🐻",en:"Bear",hi:"भालू",query:"bear growl",aliases:["bear"]},
 {id:"fox",e:"🦊",en:"Fox",hi:"लोमड़ी",query:"fox vocalization",aliases:["fox"]},
 {id:"crow",e:"🐦‍⬛",en:"Crow",hi:"कौआ",query:"crow call",aliases:["crow"]},
 {id:"owl",e:"🦉",en:"Owl",hi:"उल्लू",query:"owl hoot",aliases:["owl"]},
 {id:"eagle",e:"🦅",en:"Eagle",hi:"चील",query:"eagle call",aliases:["eagle"]},
 {id:"parrot",e:"🦜",en:"Parrot",hi:"तोता",query:"parrot calls",aliases:["parrot"]},
 {id:"peacock",e:"🦚",en:"Peacock",hi:"मोर",query:"peacock call",aliases:["peacock"]},
 {id:"hyena",e:"🐾",en:"Hyena",hi:"लकड़बग्घा",query:"hyena calls",aliases:["hyena"]},
 {id:"zebra",e:"🦓",en:"Zebra",hi:"ज़ेब्रा",query:"zebra bray",aliases:["zebra"]},
 {id:"rhinoceros",e:"🦏",en:"Rhinoceros",hi:"गैंडा",query:"rhinoceros vocalization",aliases:["rhinoceros","rhino"]},
 {id:"hippopotamus",e:"🦛",en:"Hippopotamus",hi:"दरियाई घोड़ा",query:"hippopotamus sound",aliases:["hippopotamus","hippo"]},
 {id:"seal",e:"🦭",en:"Seal",hi:"सील",query:"seal calls",aliases:["seal"]},
 {id:"whale",e:"🐋",en:"Whale",hi:"व्हेल",query:"humpback whale song",aliases:["whale","humpback"]},
 {id:"sealion",e:"🦭",en:"Sea Lion",hi:"समुद्री शेर",query:"sea lion vocalization",aliases:["sea lion","sealion"]},
 {id:"cricket",e:"🦗",en:"Cricket",hi:"झींगुर",query:"cricket insect chirping",aliases:["cricket"]},
 {id:"cicada",e:"🪲",en:"Cicada",hi:"सिकाडा",query:"cicada insect sound",aliases:["cicada"]},
 {id:"mosquito",e:"🦟",en:"Mosquito",hi:"मच्छर",query:"mosquito buzzing",aliases:["mosquito"]}
];

const questions = [
 {q:"Which animal has a long trunk?",h:"किस जानवर की लंबी सूंड होती है?",o:["Elephant","Lion","Panda"],oh:["हाथी","शेर","पांडा"],a:0},
 {q:"Which is the tallest land animal?",h:"धरती का सबसे लंबा जानवर कौन है?",o:["Turtle","Giraffe","Penguin"],oh:["कछुआ","जिराफ","पेंगुइन"],a:1},
 {q:"Which animal loves bamboo?",h:"किस जानवर को बाँस पसंद है?",o:["Dolphin","Panda","Lion"],oh:["डॉल्फिन","पांडा","शेर"],a:1},
 {q:"Which animal lives in the sea?",h:"कौन सा जानवर समुद्र में रहता है?",o:["Dolphin","Giraffe","Butterfly"],oh:["डॉल्फिन","जिराफ","तितली"],a:0},
 {q:"Which animal has a protective shell?",h:"किस जानवर के पास खोल होता है?",o:["Lion","Turtle","Panda"],oh:["शेर","कछुआ","पांडा"],a:1}
];

let animals = [...DEFAULT_ANIMALS];
let lang = "en", selected = 0, score = 0, index = 0, order = [];
let audioCache = {};
let currentAudio = null;
let addingAnimal = false;

function safeText(s) {
 return String(s || "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}

async function commonsSearch(query,type) {
 const p=new URLSearchParams({
  action:"query",
  format:"json",
  origin:"*",
  generator:"search",
  gsrsearch:(type==="audio"?"filetype:audio ":"filetype:bitmap ")+query,
  gsrnamespace:"6",
  gsrlimit:"30",
  prop:"imageinfo",
  iiprop:"url|mime"
 });
 if(type==="image")p.set("iiurlwidth","500");

 const response=await fetch("https://commons.wikimedia.org/w/api.php?"+p);
 if(!response.ok)throw Error("Commons search failed");
 const data=await response.json();
 const pages=Object.values(data.query?.pages||{});

 const valid=pages.filter(x=>{
  const info=x.imageinfo?.[0];
  if(!info?.url)return false;
  return type==="audio"
   ? /^audio\//i.test(info.mime||"") || /\.(ogg|mp3|wav|flac|oga|opus)(?:$|\?)/i.test(info.url)
   : /^image\//i.test(info.mime||"");
 });

 const words=query.toLowerCase().split(/[\s-]+/).filter(w=>w.length>2);
 valid.sort((a,b)=>{
  const getScore=x=>{
   const title=x.title.toLowerCase();
   return words.reduce((n,w)=>n+(title.includes(w)?3:0),0);
  };
  return getScore(b)-getScore(a);
 });
 return valid[0]||null;
}
async function findAnimalAudio(animal) {
 if(audioCache[animal.id])return audioCache[animal.id];

 // Direct real recordings for animals with verified sources.
 const direct = {
  lion: {
   url:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Lion_raring-sound1TamilNadu178.ogg",
   title:"Lion roar"
  },
  dolphin: {
   url:"https://iwdg.ie/cms_files/wp-content/uploads/2019/04/BottleNose-Dolphin-clicks-and-whistles.mp3",
   title:"Bottlenose Dolphin clicks and whistles"
  },
  tiger: {
   url:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Tiger%20sound%20effect.wav",
   title:"Tiger sound effect"
  },
  giraffe: {
   url:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Giraffe%20Hum.oga",
   title:"Giraffe hum"
  },
  crow: {
   url:"https://commons.wikimedia.org/wiki/Special:Redirect/file/House%20crow%2C%20Corvus%20splendens.ogg",
   title:"House Crow call"
  },
  turtle: {
   url:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Dermochelys%20coriacea%20001.ogg",
   title:"Leatherback turtle breathing"
  }
 };

 if(direct[animal.id]) {
  audioCache[animal.id]={
   ...direct[animal.id],
   source:"Verified recording source"
  };
  return audioCache[animal.id];
 }

 // Do not invent a butterfly sound.
 if(animal.id==="butterfly")return null;

 const terms=[
  animal.query,
  animal.en+" animal sound",
  animal.en+" animal call",
  animal.en+" vocalization",
  animal.en+" wildlife recording"
 ];

 for(const term of terms) {
  try {
   const params=new URLSearchParams({
    action:"query",
    list:"search",
    srsearch:term+" filetype:audio",
    srnamespace:"6",
    srlimit:"30",
    format:"json",
    origin:"*"
   });

   const response=await fetch(
    "https://commons.wikimedia.org/w/api.php?"+params
   );
   if(!response.ok)continue;

   const data=await response.json();
   const results=data.query?.search||[];

   for(const result of results) {
    const title=result.title||"";
    const lower=title.toLowerCase();

    if(/\b(pronunciation|spoken|voice recording)\b/i.test(lower))continue;
    if(/\.(mid|midi)$/i.test(lower))continue;

    const detailParams=new URLSearchParams({
     action:"query",
     titles:title,
     prop:"imageinfo",
     iiprop:"url|mime",
     format:"json",
     origin:"*"
    });

    const detailResponse=await fetch(
     "https://commons.wikimedia.org/w/api.php?"+detailParams
    );
    if(!detailResponse.ok)continue;

    const detailData=await detailResponse.json();
    const page=Object.values(detailData.query?.pages||{})[0];
    const info=page?.imageinfo?.[0];
    if(!info?.url)continue;

    const mime=(info.mime||"").toLowerCase();
    const url=info.url.toLowerCase();

    const isAudio=mime.startsWith("audio/")||
     mime==="application/ogg"||
     /\.(ogg|oga|opus|mp3|wav|flac)(?:$|\?)/.test(url);

    if(!isAudio)continue;

    audioCache[animal.id]={
     url:info.url,
     title:page.title,
     source:"Wikimedia Commons",
     sourcePage:info.descriptionurl||""
    };
    return audioCache[animal.id];
   }
  } catch(error) {
   console.warn("Audio search failed:",term,error);
  }
 }
 return null;
}
async function findAnimalImage(animal) {
 try {
  const results = await commonsSearch(animal.en+" animal","image");
  const matching = results.find(page=>
   page.title.toLowerCase().includes(animal.en.toLowerCase())
  );
  const chosen = matching || results[0];
  if(!chosen) return null;
  const info = chosen.imageinfo[0];
  return info.thumburl || info.url;
 } catch(error) {
  console.warn("Image search failed:",error);
  return null;
 }
}

function stopAnimalAudio() {
 if(currentAudio) {
  currentAudio.pause();
  currentAudio.currentTime=0;
  currentAudio=null;
 }
}

async function playAnimalSound(animal) {
 stopAnimalAudio();

 const fact=document.getElementById("fact");
 fact.textContent=lang==="en"
  ?"Loading real animal recording..."
  :"जानवर की असली रिकॉर्डिंग लोड हो रही है...";

 try {
  let sound;

  if(animal.id==="lion") {
   sound={
    url:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Lion_raring-sound1TamilNadu178.ogg",
    title:"Lion real roar"
   };
  } else {
   sound=await findAnimalAudio(animal);
  }

  if(!sound) {
   fact.textContent=animal.id==="butterfly"
    ?(lang==="en"
      ?"No verified natural butterfly sound recording is available. No fake sound will be played."
      :"तितली की भरोसेमंद असली आवाज़ की रिकॉर्डिंग नहीं मिली। नकली आवाज़ नहीं चलाई जाएगी।")
    :(lang==="en"
      ?"No verified real recording found. Please try again later."
      :"अभी असली रिकॉर्डिंग नहीं मिली। बाद में फिर कोशिश करें।");
   return;
  }

  const player=new Audio(sound.url);
  player.preload="auto";
  currentAudio=player;

  player.onended=()=>{
   if(currentAudio===player)currentAudio=null;
  };

  player.onerror=()=>{
   if(currentAudio===player)currentAudio=null;
   fact.textContent=lang==="en"
    ?"Recording failed to load. Check internet and tap again."
    :"रिकॉर्डिंग लोड नहीं हुई। इंटरनेट जाँचें और दोबारा दबाएँ।";
  };

  await player.play();

  fact.textContent=(lang==="en"?"▶ Real recording: ":"▶ असली रिकॉर्डिंग: ")+sound.title;
 } catch(error) {
  console.error("Animal playback error:",error);
  fact.textContent=lang==="en"
   ?"Sound could not play. Tap the animal again."
   :"आवाज़ नहीं चली। जानवर को दोबारा दबाएँ।";
 }
}
function renderAnimals() {
 const grid=document.getElementById("animalGrid");
 if(!grid)return;

 grid.innerHTML=animals.map((a,i)=>`
  <div class="animal" onclick="showAnimal(${i})" style="cursor:pointer">
   <div class="emoji">
    ${a.image
     ? `<img src="${safeText(a.image)}" alt="${safeText(a.en)}" style="width:75px;height:75px;object-fit:contain;border-radius:12px">`
     : a.e}
   </div>
   <h3>${safeText(lang==="en"?a.en:a.hi)}</h3>
   <p>${lang==="en"?"Tap to hear real sound":"असली आवाज़ सुनने के लिए दबाएँ"}</p>
  </div>
 `).join("");
}

function showAnimal(i) {
 selected=i;
 const a=animals[i];
 document.getElementById("fact").textContent=lang==="en"?a.a:a.b;
 const oldButton=document.getElementById("soundBtn");
 if(oldButton) oldButton.style.display="none";
 playAnimalSound(a);
}

function shuffle() {
 order=questions.map((_,i)=>i).sort(()=>Math.random()-.5);
 index=0;
}

function showQuestion() {
 const q=questions[order[index%order.length]];
 document.getElementById("question").textContent=lang==="en"?q.q:q.h;
 document.getElementById("answers").innerHTML=q.o.map((v,i)=>
  `<button onclick="answer(${i})">${lang==="en"?v:q.oh[i]}</button>`
 ).join("");
 document.getElementById("score").textContent=(lang==="en"?"⭐ Score: ":"⭐ अंक: ")+score;
}

function answer(i) {
 const q=questions[order[index%order.length]];
 document.querySelectorAll("#answers button").forEach(b=>b.disabled=true);
 if(i===q.a) {
  score++;
  document.getElementById("question").textContent=lang==="en"?"🎉 Correct! Amazing!":"🎉 सही जवाब! बहुत खूब!";
 } else {
  document.getElementById("question").textContent=lang==="en"?"🌟 Good try! Learn and try again.":"🌟 अच्छी कोशिश! सीखते रहो।";
 }
 document.getElementById("score").textContent=(lang==="en"?"⭐ Score: ":"⭐ अंक: ")+score;
}

function nextQuestion() {
 index++;
 if(index%questions.length===0)shuffle();
 showQuestion();
}

function restartQuiz() {
 score=0;
 shuffle();
 showQuestion();
}

function setLanguage(l) {
 lang=l;
 document.getElementById("subtitle").textContent=l==="en"
  ?"Discover amazing animals from around the world!"
  :"दुनिया भर के अद्भुत जानवरों को जानें!";
 document.getElementById("exploreTitle").textContent=l==="en"
  ?"🌳 Meet the Animals":"🌳 जानवरों से मिलें";
 document.getElementById("quizTitle").textContent=l==="en"
  ?"🧠 Animal Quiz":"🧠 जानवरों की क्विज़";
 document.getElementById("fact").textContent=l==="en"
  ?"Tap an animal to hear its real sound!"
  :"असली आवाज़ सुनने के लिए किसी जानवर को दबाएँ!";
 document.getElementById("next").textContent=l==="en"
  ?"Next Question ➜":"अगला सवाल ➜";
 document.getElementById("restart").textContent=l==="en"
  ?"Restart Quiz ↻":"क्विज़ फिर शुरू करें ↻";

 const oldButton=document.getElementById("soundBtn");
 if(oldButton)oldButton.style.display="none";

 const addStatus=document.getElementById("addAnimalStatus");
 if(addStatus && !addingAnimal) {
  addStatus.textContent=l==="en"
   ?"Press + to automatically add another animal with a real recording."
   :"असली रिकॉर्डिंग के साथ नया जानवर जोड़ने के लिए + दबाएँ।";
 }
 renderAnimals();
 showQuestion();
}

function loadCustomAnimals() {
 try {
  const custom=JSON.parse(localStorage.getItem("kidsCustomAnimals")||"[]");
  custom.forEach(a=>{
   if(a.id && !animals.some(x=>x.id===a.id))animals.push(a);
  });
 } catch(error) {
  console.warn("Saved animal list unavailable",error);
 }
}

function saveCustomAnimal(animal) {
 const custom=JSON.parse(localStorage.getItem("kidsCustomAnimals")||"[]");
 if(!custom.some(a=>a.id===animal.id))custom.push(animal);
 localStorage.setItem("kidsCustomAnimals",JSON.stringify(custom));
}

function addAnimalPanel() {
 if(document.getElementById("addAnimalPanel"))return;

 const section=document.createElement("section");
 section.className="panel";
 section.id="addAnimalPanel";
 section.innerHTML=`
  <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
   <h2 style="color:#ffe77a;margin:5px">
    ➕ ${lang==="en"?"Add More Animals":"नए जानवर जोड़ें"}
   </h2>
   <button id="addRandomAnimal" type="button"
    style="font-size:25px;padding:8px 20px;border-radius:12px;cursor:pointer">＋</button>
  </div>
  <p id="addAnimalStatus" aria-live="polite">
   ${lang==="en"?"Press + to automatically add another animal with a real recording.":"असली रिकॉर्डिंग के साथ नया जानवर जोड़ने के लिए + दबाएँ।"}
  </p>
 `;
 const grid=document.getElementById("animalGrid");
 if(grid && grid.closest(".panel")) {
  grid.closest(".panel").insertAdjacentElement("afterend",section);
 } else {
  document.body.appendChild(section);
 }
 document.getElementById("addRandomAnimal").onclick=addRandomAnimal;
}

async function addRandomAnimal() {
 if(addingAnimal)return;
 addingAnimal=true;

 const button=document.getElementById("addRandomAnimal");
 const status=document.getElementById("addAnimalStatus");
 button.disabled=true;
 button.textContent="⏳";
 status.textContent=lang==="en"
  ?"Searching for a new animal with a real recording..."
  :"असली रिकॉर्डिंग वाला नया जानवर खोजा जा रहा है...";

 try {
  const available=ANIMAL_CATALOG.filter(candidate=>
   !animals.some(a=>a.id===candidate.id)
  );

  if(!available.length) {
   status.textContent=lang==="en"
    ?"You have added all animals in this collection!"
    :"इस सूची के सभी जानवर जोड़े जा चुके हैं!";
   return;
  }

  const shuffled=available.sort(()=>Math.random()-.5);
  let added=null;

  for(const candidate of shuffled) {
   status.textContent=lang==="en"
    ?"Checking real recording for "+candidate.en+"..."
    :candidate.hi+" की असली रिकॉर्डिंग खोजी जा रही है...";

   const animal={
    ...candidate,
    a:candidate.en+" is an amazing animal. Explore and learn more about it.",
    b:candidate.hi+" एक अद्भुत जानवर है। इसके बारे में और जानें।"
   };

   const sound=await findAnimalAudio(animal);
   if(!sound)continue;

   animal.image=await findAnimalImage(animal);
   audioCache[animal.id]=sound;
   animals.push(animal);
   saveCustomAnimal(animal);
   added=animal;
   break;
  }

  if(added) {
   renderAnimals();
   status.textContent=lang==="en"
    ?"✅ "+added.en+" added! Click its card to hear its real recording."
    :"✅ "+added.hi+" जुड़ गया! उसकी असली आवाज़ सुनने के लिए कार्ड दबाएँ।";
  } else {
   status.textContent=lang==="en"
    ?"No new verified recording was found right now. Please try + again."
    :"अभी किसी नए जानवर की सही रिकॉर्डिंग नहीं मिली। कृपया + फिर दबाएँ।";
  }
 } catch(error) {
  console.error("Add animal error:",error);
  status.textContent=lang==="en"
   ?"Internet/search problem. Please try again."
   :"इंटरनेट या सर्च में समस्या है। फिर कोशिश करें।";
 } finally {
  addingAnimal=false;
  button.disabled=false;
  button.textContent="＋";
 }
}

function preloadSounds() {
 DEFAULT_ANIMALS.forEach(a=>{
  findAnimalAudio(a).catch(error=>console.warn("Sound search failed:",a.en,error));
 });
}

function startAnimalKingdom() {
 loadCustomAnimals();
 renderAnimals();
 shuffle();
 showQuestion();
 addAnimalPanel();

 const oldButton=document.getElementById("soundBtn");
 if(oldButton)oldButton.style.display="none";

 preloadSounds();
}

if(document.readyState==="loading") {
 document.addEventListener("DOMContentLoaded",startAnimalKingdom);
} else {
 startAnimalKingdom();
}






