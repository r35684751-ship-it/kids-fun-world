let hindi=false;
let treasures=0;
let questionIndex=0;
let answered=false;

const animals={
 dolphin:{en:"Dolphins are intelligent sea mammals. They communicate using clicks and whistles.",hi:"डॉल्फिन बुद्धिमान समुद्री स्तनधारी जीव हैं। वे आवाज़ों से एक-दूसरे से बात करती हैं।"},
 turtle:{en:"Sea turtles have lived in oceans for millions of years. They breathe air.",hi:"समुद्री कछुए लाखों वर्षों से महासागरों में रहते आए हैं। वे हवा में साँस लेते हैं।"},
 octopus:{en:"An octopus has eight arms and is very clever.",hi:"ऑक्टोपस की आठ भुजाएँ होती हैं और यह बहुत बुद्धिमान होता है।"},
 shark:{en:"Sharks are fish. Different shark species eat different kinds of food.",hi:"शार्क मछलियाँ हैं। अलग-अलग शार्क अलग-अलग प्रकार का भोजन खाती हैं।"},
 whale:{en:"The blue whale is the largest animal known to have lived on Earth.",hi:"नीली व्हेल पृथ्वी पर रहने वाला अब तक का सबसे बड़ा ज्ञात जानवर है।"},
 fish:{en:"Many tropical fish have bright and beautiful colours.",hi:"कई उष्णकटिबंधीय मछलियों के रंग बहुत सुंदर और चमकीले होते हैं।"},
 crab:{en:"Crabs have a hard outer shell and usually walk sideways.",hi:"केकड़ों के शरीर पर कठोर खोल होता है और वे अक्सर तिरछे चलते हैं।"},
 jelly:{en:"Jellyfish have soft bodies and tentacles. They are not actually fish.",hi:"जेलीफ़िश का शरीर नरम होता है और उनके पास टेंटेकल होते हैं। वे असली मछली नहीं हैं।"}
};

const quizzes=[
{en:"Which is the largest animal in the ocean?",hi:"समुद्र का सबसे बड़ा जानवर कौन है?",options:["Shark","Blue Whale","Dolphin","Crab"],hiOptions:["शार्क","नीली व्हेल","डॉल्फिन","केकड़ा"],answer:1},
{en:"How many arms does an octopus have?",hi:"ऑक्टोपस की कितनी भुजाएँ होती हैं?",options:["6","8","10","4"],answer:1},
{en:"Which animal has a hard shell?",hi:"किस जानवर के पास कठोर खोल होता है?",options:["Dolphin","Turtle","Whale","Jellyfish"],hiOptions:["डॉल्फिन","कछुआ","व्हेल","जेलीफ़िश"],answer:1},
{en:"Which animal is a mammal?",hi:"इनमें से कौन स्तनधारी है?",options:["Shark","Crab","Dolphin","Octopus"],hiOptions:["शार्क","केकड़ा","डॉल्फिन","ऑक्टोपस"],answer:2},
{en:"What do fish use to breathe underwater?",hi:"मछलियाँ पानी में साँस लेने के लिए क्या इस्तेमाल करती हैं?",options:["Lungs","Gills","Nose","Wings"],hiOptions:["फेफड़े","गलफड़े","नाक","पंख"],answer:1}
];

document.querySelectorAll("[data-animal]").forEach(card=>{
 card.addEventListener("click",()=>{
  const animal=animals[card.dataset.animal];
  document.getElementById("animalInfo").textContent=hindi?animal.hi:animal.en;
 });
});

function showQuestion(){
 answered=false;
 const q=quizzes[questionIndex];
 document.getElementById("question").textContent=hindi?q.hi:q.en;
 document.getElementById("feedback").textContent="";
 const area=document.getElementById("answers");
 area.innerHTML="";
 q.options.forEach((option,index)=>{
  const button=document.createElement("button");
  button.className="answer";
  button.textContent=hindi&&q.hiOptions?q.hiOptions[index]:option;
  button.addEventListener("click",()=>checkAnswer(index,button));
  area.appendChild(button);
 });
 document.getElementById("next").disabled=true;
}

function checkAnswer(index,button){
 if(answered)return;
 answered=true;
 const correct=quizzes[questionIndex].answer;
 [...document.getElementById("answers").children].forEach((b,i)=>{
  b.disabled=true;
  if(i===correct)b.style.background="#91f3a8";
 });
 if(index===correct){
  document.getElementById("feedback").textContent=hindi?"🎉 सही जवाब!":"🎉 Correct answer!";
 }else{
  document.getElementById("feedback").textContent=hindi?"🙂 फिर कोशिश करें!":"🙂 Good try!";
 }
 document.getElementById("next").disabled=false;
}

document.getElementById("next").addEventListener("click",()=>{
 if(!answered)return;
 questionIndex=(questionIndex+1)%quizzes.length;
 showQuestion();
});

document.getElementById("treasureButton").addEventListener("click",()=>{
 treasures++;
 document.getElementById("treasures").textContent=treasures;
 const rewards=["💎","🐚","⭐","🪸","🦪"];
 document.getElementById("treasureText").textContent=hindi
 ? "वाह! आपने "+rewards[(treasures-1)%rewards.length]+" खजाना पाया!"
 : "Amazing! You found "+rewards[(treasures-1)%rewards.length]+" treasure!";
});

document.getElementById("language").addEventListener("click",()=>{
 hindi=!hindi;
 document.getElementById("subtitle").textContent=hindi?"समुद्र की अद्भुत दुनिया में गोता लगाएँ!":"Dive into the amazing underwater world!";
 document.getElementById("exploreTitle").textContent=hindi?"🐚 समुद्री दोस्तों से मिलें":"🐚 Meet Ocean Friends";
 document.getElementById("quizTitle").textContent=hindi?"🧠 समुद्री क्विज":"🧠 Ocean Quiz";
 document.getElementById("treasureTitle").textContent=hindi?"💎 खजाना संग्रह":"💎 Treasure Collection";
 document.getElementById("treasureButton").textContent=hindi?"खजाना खोजें!":"Find Treasure!";
 document.getElementById("next").textContent=hindi?"अगला सवाल ➜":"Next Question ➜";
 document.getElementById("treasureText").textContent=hindi?"छिपे हुए समुद्री खजाने खोजें!":"Find the hidden ocean treasures!";
 document.querySelectorAll("[data-animal] strong").forEach((el,i)=>{
  el.textContent=hindi?["डॉल्फिन","समुद्री कछुआ","ऑक्टोपस","शार्क","व्हेल","रंगीन मछली","केकड़ा","जेलीफ़िश"][i]:["Dolphin","Sea Turtle","Octopus","Shark","Whale","Tropical Fish","Crab","Jellyfish"][i];
 });
 document.getElementById("animalInfo").textContent=hindi?"किसी समुद्री जीव पर टैप करके जानकारी पाएँ!":"Tap an ocean animal to learn something amazing!";
 showQuestion();
});

showQuestion();
