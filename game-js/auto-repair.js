(function(){
"use strict";
if(window.__KFW_REPAIR_V2__)return;
window.__KFW_REPAIR_V2__=true;

function init(){
 const frame=document.querySelector(".video-frame");
 const iframe=document.getElementById("videoPlayer");
 if(!frame||!iframe){
  console.error("KFW: Player or iframe missing");
  return;
 }

 let placeholder=document.getElementById("kfw-repair-placeholder");
 if(!placeholder){
  placeholder=document.createElement("div");
  placeholder.id="kfw-repair-placeholder";
  frame.parentNode.insertBefore(placeholder,frame);
 }

 placeholder.style.display="block";
 placeholder.style.width="100%";
 placeholder.style.aspectRatio="16/9";
 placeholder.style.height=frame.getBoundingClientRect().height+"px";

 let closed=false;

 function restore(){
  if(placeholder.parentNode && frame.parentNode!==placeholder.parentNode){
   placeholder.parentNode.insertBefore(frame,placeholder);
  }
  frame.classList.remove("kfw-repair-floating");
  placeholder.style.display="block";
 }

 function update(){
  if(closed)return;
  const top=placeholder.getBoundingClientRect().top;
  if(top<0){
   if(!frame.classList.contains("kfw-repair-floating")){
    placeholder.style.height=frame.getBoundingClientRect().height+"px";
    document.body.appendChild(frame);
    frame.classList.add("kfw-repair-floating");
   }
  }else{
   restore();
  }
 }

 function stop(){
  closed=true;
  try{
   iframe.contentWindow.postMessage(
    JSON.stringify({event:"command",func:"stopVideo",args:[]}),"*"
   );
  }catch(e){}
  try{
   if(window.player&&window.player.stopVideo)window.player.stopVideo();
  }catch(e){}
  iframe.src="about:blank";
  restore();
  frame.classList.add("kfw-repair-hidden");
  frame.classList.remove("kfw-repair-floating");
 }

 document.addEventListener("click",function(e){
  if(e.target.closest("#closeVideoBtn")){
   e.preventDefault();
   e.stopImmediatePropagation();
   stop();
  }
 },true);

 document.addEventListener("click",function(e){
  if(e.target.closest(".video-card")){
   closed=false;
   frame.classList.remove("kfw-repair-hidden");
   setTimeout(update,300);
  }
 });

 window.addEventListener("scroll",update,{passive:true});
 window.addEventListener("resize",function(){
  if(!frame.classList.contains("kfw-repair-floating")){
   placeholder.style.height=frame.getBoundingClientRect().height+"px";
  }
  update();
 });

 window.KFWRepair={
  stop:stop,
  restore:restore,
  check:update
 };

 console.log("KFW AUTO REPAIR V2 ACTIVE");
 update();
}

if(document.readyState==="loading"){
 document.addEventListener("DOMContentLoaded",init);
}else init();
})();
