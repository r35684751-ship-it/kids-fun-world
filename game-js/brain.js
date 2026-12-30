let hindi=false;
let score=0;
let rounds=0;
let mode="math";
let answer=0;
let answered=false;

const question=document.getElementById("question");
const answers=document.getElementById("answers");
const feedback=document.getElementById("feedback");

function random(min,max){return Math.floor(Math.random()*(max-min+1))+min;}

function updateStats(){
 document.getElementById("score").textContent=score;
 document.getElementById("round").textContent=rounds;
}

function showOptions(options,correct){
 answer=correct;
 answered=false;
 answers.innerHTML="";
 feedback.textContent="";
 document.getElementById("next").style.display="none";
 options.forEach((value,index)=>{
  const btn=document.createElement("button");
  btn.className="answer";
  btn.textContent=value;
  btn.addEventListener("click",()=>checkAnswer(index,correct,btn));
  answers.appendChild(btn);
 });
}

function checkAnswer(selected,correct,button){
 if(answered)return;
 answered=true;
 rounds++;
 const buttons=[...answers.children];
 buttons.forEach((b,i)=>{
  b.disabled=true;
  if(i===correct)b.classList.add("correct");
 });
 if(selected===correct){
  score++;
  feedback.textContent=hindi?"🎉 सही जवाब! +1 पॉइंट":"🎉 Correct! +1 Point";
 }else{
  button.classList.add("wrong");
  feedback.textContent=hindi?"🙂 कोई बात नहीं! फिर कोशिश करें।":"🙂 No worries! Try again.";
 }
 updateStats();
 document.getElementById("next").style.display="inline-block";
}

function mathChallenge(){
 const a=random(2,20),b=random(1,15);
 const operations=["+","-","×"];
 const op=operations[random(0,2)];
 let result=op==="+"?a+b:op==="-"?a-b:a*b;
 question.textContent=hindi?`${a} ${op} ${b} कितना होगा?`:`What is ${a} ${op} ${b}?`;
 const values=new Set([result]);
 while(values.size<4)values.add(result+random(-10,10));
 const options=[...values].sort(()=>Math.random()-.5);
 showOptions(options,options.indexOf(result));
}

function guessChallenge(){
 const secret=random(1,20);
 question.textContent=hindi?"1 से 20 के बीच सही संख्या चुनें!":"Guess the number between 1 and 20!";
 const options=new Set([secret]);
 while(options.size<4)options.add(random(1,20));
 const values=[...options].sort(()=>Math.random()-.5);
 showOptions(values,values.indexOf(secret));
}

function oddChallenge(){
 const groups=[
  {items:["🍎","🍌","🍇","🚗"],odd:3},
  {items:["🐶","🐱","🐰","🚲"],odd:3},
  {items:["🚗","🚌","🚕","🍕"],odd:3},
  {items:["⚽","🏀","🎾","🐘"],odd:3},
  {items:["🌞","⭐","🌙","🐟"],odd:3}
 ];
 const group=groups[random(0,groups.length-1)];
 question.textContent=hindi?"अलग चीज़ पहचानें!":"Find the odd one out!";
 showOptions(group.items,group.odd);
}

function newChallenge(){
 if(mode==="math")mathChallenge();
 if(mode==="guess")guessChallenge();
 if(mode==="odd")oddChallenge();
}

document.querySelectorAll("[data-mode]").forEach(btn=>{
 btn.addEventListener("click",()=>{
  mode=btn.dataset.mode;
  newChallenge();
 });
});

document.getElementById("next").addEventListener("click",newChallenge);

document.getElementById("language").addEventListener("click",()=>{
 hindi=!hindi;
 document.getElementById("subtitle").textContent=hindi?"मज़ेदार चुनौतियों से दिमाग तेज करें!":"Train your brain with fun challenges!";
 document.getElementById("modeTitle").textContent=hindi?"अपनी चुनौती चुनें":"Choose Your Challenge";
 document.querySelector('[data-mode="math"]').textContent=hindi?"➕ गणित":"➕ Math";
 document.querySelector('[data-mode="guess"]').textContent=hindi?"🔢 संख्या पहचानें":"🔢 Guess Number";
 document.querySelector('[data-mode="odd"]').textContent=hindi?"🧐 अलग पहचानें":"🧐 Odd One Out";
 if(!answered && mode)newChallenge();
});
updateStats();
