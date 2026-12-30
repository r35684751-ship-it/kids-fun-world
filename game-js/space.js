const planets=[
{emoji:"☀️",en:"Sun",hi:"सूर्य",factEn:"The Sun is a star. It gives Earth light and heat.",factHi:"सूर्य एक तारा है। यह पृथ्वी को रोशनी और गर्मी देता है।"},
{emoji:"☿️",en:"Mercury",hi:"बुध",factEn:"Mercury is the closest planet to the Sun.",factHi:"बुध सूर्य के सबसे पास का ग्रह है।"},
{emoji:"♀️",en:"Venus",hi:"शुक्र",factEn:"Venus is the hottest planet in our solar system.",factHi:"शुक्र हमारे सौरमंडल का सबसे गर्म ग्रह है।"},
{emoji:"🌍",en:"Earth",hi:"पृथ्वी",factEn:"Earth is our home and has liquid water on its surface.",factHi:"पृथ्वी हमारा घर है और इसकी सतह पर तरल पानी है।"},
{emoji:"🔴",en:"Mars",hi:"मंगल",factEn:"Mars is called the Red Planet.",factHi:"मंगल को लाल ग्रह कहा जाता है।"},
{emoji:"🟠",en:"Jupiter",hi:"बृहस्पति",factEn:"Jupiter is the largest planet in our solar system.",factHi:"बृहस्पति हमारे सौरमंडल का सबसे बड़ा ग्रह है।"},
{emoji:"🪐",en:"Saturn",hi:"शनि",factEn:"Saturn is famous for its beautiful rings.",factHi:"शनि अपने सुंदर छल्लों के लिए प्रसिद्ध है।"},
{emoji:"🔵",en:"Neptune",hi:"वरुण",factEn:"Neptune is a very distant, cold and windy planet.",factHi:"वरुण बहुत दूर स्थित ठंडा और तेज हवाओं वाला ग्रह है।"}
];
const questions=[
{en:"Which planet is our home?",hi:"हमारा घर कौन सा ग्रह है?",opts:["Mars","Earth","Venus"],hints:["मंगल","पृथ्वी","शुक्र"],a:1},
{en:"Which is the largest planet?",hi:"सबसे बड़ा ग्रह कौन सा है?",opts:["Jupiter","Mercury","Mars"],hints:["बृहस्पति","बुध","मंगल"],a:0},
{en:"Which planet is called the Red Planet?",hi:"लाल ग्रह किसे कहा जाता है?",opts:["Venus","Saturn","Mars"],hints:["शुक्र","शनि","मंगल"],a:2},
{en:"Which planet has famous rings?",hi:"किस ग्रह के प्रसिद्ध छल्ले हैं?",opts:["Saturn","Earth","Mercury"],hints:["शनि","पृथ्वी","बुध"],a:0},
{en:"What is the Sun?",hi:"सूर्य क्या है?",opts:["A planet","A star","A moon"],hints:["एक ग्रह","एक तारा","एक चंद्रमा"],a:1}
];
let lang="en",score=0,current=0,order=[];
function renderPlanets(){document.getElementById("planetGrid").innerHTML=planets.map((p,i)=>`<div class="planet" onclick="showFact(${i})"><div class="emoji">${p.emoji}</div><h3>${lang==="en"?p.en:p.hi}</h3><p>${lang==="en"?"Tap to explore":"जानने के लिए दबाएँ"}</p></div>`).join("");}
function showFact(i){const p=planets[i];document.getElementById("fact").textContent=lang==="en"?p.factEn:p.factHi;}
function shuffle(){order=questions.map((_,i)=>i).sort(()=>Math.random()-.5);current=0;showQuestion();}
function showQuestion(){const q=questions[order[current%order.length]];document.getElementById("question").textContent=lang==="en"?q.en:q.hi;document.getElementById("answers").innerHTML=q.opts.map((o,i)=>`<button onclick="answer(${i})">${lang==="en"?o:q.hints[i]}</button>`).join("");document.getElementById("score").textContent=(lang==="en"?"⭐ Score: ":"⭐ अंक: ")+score;document.getElementById("next").textContent=lang==="en"?"Next Mission ➜":"अगला मिशन ➜";}
function answer(i){const q=questions[order[current%order.length]];const buttons=document.querySelectorAll("#answers button");buttons.forEach(b=>b.disabled=true);if(i===q.a){score++;document.getElementById("score").textContent=(lang==="en"?"⭐ Score: ":"⭐ अंक: ")+score;document.getElementById("question").textContent=lang==="en"?"🎉 Correct! Great space explorer!":"🎉 सही जवाब! शानदार अंतरिक्ष यात्री!";}else{document.getElementById("question").textContent=lang==="en"?"🌟 Good try! Keep exploring!":"🌟 अच्छी कोशिश! आगे बढ़ते रहो!";}}
function nextQuestion(){current++;if(current%questions.length===0)shuffle();else showQuestion();}
function setLanguage(l){lang=l;document.getElementById("subtitle").textContent=l==="en"?"Explore planets and become a space explorer!":"ग्रहों की खोज करें और अंतरिक्ष यात्री बनें!";document.getElementById("planetTitle").textContent=l==="en"?"🪐 Explore the Planets":"🪐 ग्रहों की खोज करें";document.getElementById("missionTitle").textContent=l==="en"?"🌟 Space Mission Quiz":"🌟 अंतरिक्ष मिशन क्विज़";document.getElementById("fact").textContent=l==="en"?"Choose any planet to discover something amazing!":"कुछ नया जानने के लिए कोई ग्रह चुनें!";renderPlanets();showQuestion();}
renderPlanets();shuffle();
