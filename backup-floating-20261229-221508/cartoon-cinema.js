(() => {
"use strict";

const $ = id => document.getElementById(id);
const categories = [
 ["all","🌈 All Videos","सभी वीडियो"],
 ["funny","😂 Funny","मज़ेदार कार्टून"],
 ["adventure","🚀 Adventure","रोमांचक कार्टून"],
 ["stories","📚 Stories","कहानियाँ"],
 ["rhymes","🎵 Rhymes","बच्चों के गाने"],
 ["poems","✍️ Poems","कविताएँ"],
 ["spooky","👻 Spooky Stories","हल्की-फुल्की डरावनी कहानियाँ"],
 ["motivation","⭐ Motivation","प्रेरणादायक कहानियाँ"]
];

const videos = [
 {id:"Kd_YwDfMbus",title:"Motu Patlu - Motu The King Of Tribe",category:"funny",label:"Funny Cartoon"},
 {id:"sI6wgtS9Tjs",title:"Motu Patlu - Masti Unlimited",category:"funny",label:"Funny Cartoon"},
 {id:"-05zf0ZIfPA",title:"Chhota Bheem VS Kalia - Spicy Food Challenge",category:"adventure",label:"Adventure"},
 {id:"6ip29P4tWAc",title:"Chhota Bheem - Dholakpur's Christmas Party",category:"adventure",label:"Adventure"},
 {id:"CmrNmspqhQs",title:"Hindi Moral Story",category:"stories",label:"Moral Story"},
 {id:"nR0SoD8p9mc",title:"Panchatantra Story",category:"stories",label:"Panchatantra"},
 {id:"-KIQ6JYjEyM",title:"Hindi Nursery Rhymes",category:"rhymes",label:"Nursery Rhymes"},
 {id:"vbrJj08Kf_c",title:"Hindi Kids Poems",category:"poems",label:"Kids Poems"},
 {id:"vI3v7jAhRGc",title:"Gentle Ghost Story",category:"spooky",label:"Spooky Story"},
 {id:"yUD0uPHFD4A",title:"Talking Tree Mystery",category:"adventure",label:"Mystery"},
 {id:"ozdBT3IuVq4",title:"Fortune and Wisdom - Kids Story",category:"motivation",label:"Moral Story"}
];

const playlists = {
 stories:"PLXi8h0h9MyVr_s93UNQb_Xqy2U9w0R76o",
 rhymes:"PLXi8h0h9MyVpbL4K1KOQTIVlDl4mn5wA6",
 poems:"PLXi8h0h9MyVoiUU3xp-bOE46CaLjWYteV",
 motivation:"PLOXl30ghcrI8"
};

let activeCategory="all";
let currentVideo=null;
let player=null;
let apiReady=false;
let pendingVideo=null;
let english=false;
let toastTimer=null;

const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))||fallback}catch{return fallback}};
const write=(key,value)=>localStorage.setItem(key,JSON.stringify(value));
let history=read("kfwCinemaHistory",[]);
let saved=read("kfwCinemaContinue",null);

function toast(message){
 const el=$("toast");el.textContent=message;el.classList.add("show");
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2600);
}

function categoryVideos(){
 const query=$("searchInput").value.trim().toLowerCase();
 return videos.filter(v=>(activeCategory==="all"||v.category===activeCategory)&&
 (!query||(v.title+" "+v.label+" "+v.category).toLowerCase().includes(query)));
}

function renderCategories(){
 $("categoryNav").innerHTML=categories.map(c=>
 `<button class="category-btn ${activeCategory===c[0]?"active":""}" data-category="${c[0]}">${c[1]}</button>`
 ).join("");
 document.querySelectorAll(".category-btn").forEach(btn=>btn.addEventListener("click",()=>{
  activeCategory=btn.dataset.category;
  renderCategories();renderVideos();updatePlaylistInfo();
 }));
}

function renderVideos(){
 const list=categoryVideos();
 $("videoGrid").innerHTML=list.map(v=>`
 <article class="video-card" data-video="${v.id}">
  <div class="thumb">
   <img src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="${v.title}" loading="lazy" onerror="this.style.opacity='.25'">
   <span class="play-icon">▶</span>
  </div>
  <div class="video-info"><h3>${v.title}</h3><p>${v.label} · YouTube</p></div>
 </article>`).join("");
 $("emptyState").hidden=list.length!==0;
 document.querySelectorAll(".video-card").forEach(card=>card.addEventListener("click",()=>{
  const video=videos.find(v=>v.id===card.dataset.video);
  if(video)playVideo(video);
 }));
}

function updatePlaylistInfo(){
 const category=categories.find(c=>c[0]===activeCategory);
 $("playlistTitle").textContent=activeCategory==="all"?"All Category Videos":category[1]+" Playlist";
 $("playlistSub").textContent=playlists[activeCategory]?"इस category की playlist चलाएँ":"इस category की playlist अभी उपलब्ध नहीं है";
 $("playPlaylistBtn").disabled=!playlists[activeCategory];
 $("playPlaylistBtn").style.opacity=playlists[activeCategory]?"1":".5";
}

function loadYouTubeAPI(){
 if(window.YT&&window.YT.Player){apiReady=true;createPlayer();return}
 if(document.getElementById("youtube-api"))return;
 const tag=document.createElement("script");
 tag.id="youtube-api";tag.src="https://www.youtube.com/iframe_api";
 document.head.appendChild(tag);
}

window.onYouTubeIframeAPIReady=()=>{
 apiReady=true;createPlayer();
 if(pendingVideo){const v=pendingVideo;pendingVideo=null;playVideo(v)}
};

function createPlayer(){
 if(!apiReady||player)return;
 $("playerHost").innerHTML='<div id="youtubePlayer"></div>';
 player=new YT.Player("youtubePlayer",{
  width:"100%",height:"100%",videoId:"",
  playerVars:{playsinline:1,rel:0,modestbranding:1},
  events:{
   onReady:()=>{if(pendingVideo){const v=pendingVideo;pendingVideo=null;playVideo(v)}},
   onStateChange:event=>{
    if(event.data===YT.PlayerState.ENDED)nextVideo(true);
    if(event.data===YT.PlayerState.PLAYING)saveProgress();
   },
   onError:()=>toast("यह वीडियो YouTube पर उपलब्ध नहीं है। दूसरा वीडियो चुनें।")
  }
 });
}

function playVideo(video){
 currentVideo=video;
 $("nowTitle").textContent=video.title;
 $("sideTitle").textContent=video.title;
 $("sideDescription").textContent="अब आपका चुना हुआ वीडियो चल रहा है।";
 if(!apiReady||!player){
  pendingVideo=video;loadYouTubeAPI();
  toast("वीडियो player तैयार हो रहा है...");
  return;
 }
 if(!player.loadVideoById){pendingVideo=video;return}
 player.loadVideoById(video.id);
 history=history.filter(x=>x.id!==video.id);
 history.unshift({id:video.id,title:video.title,category:video.category});
 history=history.slice(0,30);
 write("kfwCinemaHistory",history);
 saved={id:video.id,title:video.title,category:video.category};
 write("kfwCinemaContinue",saved);
 updateSavedInfo();
}

function nextVideo(auto=false){
 const list=videos.filter(v=>activeCategory==="all"||v.category===activeCategory);
 if(!list.length){toast("इस category में वीडियो नहीं हैं।");return}
 let index=list.findIndex(v=>currentVideo&&v.id===currentVideo.id);
 if(index<0)index=0;
 if(index+1<list.length){playVideo(list[index+1]);return}
 const playlistId=playlists[activeCategory];
 if(auto&&playlistId){playPlaylist();return}
 toast(auto?"इस category के सभी उपलब्ध वीडियो पूरे हो गए।":"अगला वीडियो उपलब्ध नहीं है।");
}
function previousVideo(){
 const list=videos.filter(v=>activeCategory==="all"||v.category===activeCategory);
 let index=list.findIndex(v=>currentVideo&&v.id===currentVideo.id);
 if(index>0)playVideo(list[index-1]);else toast("यह पहला वीडियो है।");
}
function randomVideo(){
 const list=categoryVideos().filter(v=>!currentVideo||v.id!==currentVideo.id);
 if(!list.length){toast("Random वीडियो उपलब्ध नहीं है।");return}
 playVideo(list[Math.floor(Math.random()*list.length)]);
}
function playPlaylist(){
 const id=playlists[activeCategory];
 if(!id){toast("इस category की playlist अभी सेट नहीं है।");return}
 if(!apiReady||!player){toast("Player तैयार होने के बाद फिर कोशिश करें।");loadYouTubeAPI();return}
 try{
  player.loadPlaylist({listType:"playlist",list:id,index:0});
  $("nowTitle").textContent="Category Playlist";
  $("sideTitle").textContent="Playlist playing";
  toast("Playlist शुरू हो रही है...");
 }catch(e){toast("YouTube playlist अभी नहीं चल पाई।")}
}
function updateSavedInfo(){
 $("progressText").textContent=history.length+" videos";
 $("progressBar").style.width=Math.min(history.length*8,100)+"%";
}
function saveProgress(){
 if(!currentVideo||!player||!player.getCurrentTime)return;
 try{
  const time=player.getCurrentTime();
  saved={id:currentVideo.id,title:currentVideo.title,category:currentVideo.category,time};
  write("kfwCinemaContinue",saved);
 }catch(e){}
}
function continueWatching(){
 if(!saved){toast("अभी कोई video history नहीं है।");return}
 const video=videos.find(v=>v.id===saved.id);
 if(!video){toast("पिछला वीडियो अब सूची में नहीं है।");return}
 playVideo(video);
 if(saved.time>0&&player&&player.seekTo){
  setTimeout(()=>{try{player.seekTo(saved.time,true)}catch(e){}},1200);
 }
}
function showHistory(){
 if(!history.length){toast("अभी watch history खाली है।");return}
 const item=history[0];
 const video=videos.find(v=>v.id===item.id);
 if(video)playVideo(video);else toast("History का वीडियो सूची में नहीं मिला।");
}
function toggleMini(){
 const card=document.querySelector(".player-card");
 card.classList.toggle("mini-mode");
 $("miniBtn").textContent=card.classList.contains("mini-mode")?"▣ Restore":"▣ Mini";
}

$("prevBtn").addEventListener("click",previousVideo);
$("nextBtn").addEventListener("click",()=>nextVideo(false));
$("randomBtn").addEventListener("click",randomVideo);
$("miniBtn").addEventListener("click",toggleMini);
$("playPlaylistBtn").addEventListener("click",playPlaylist);
$("continueBtn").addEventListener("click",continueWatching);
$("historyBtn").addEventListener("click",showHistory);
$("searchInput").addEventListener("input",renderVideos);

$("playPauseBtn").addEventListener("click",()=>{
 if(!player){toast("पहले कोई वीडियो चुनें।");return}
 try{
  if(player.getPlayerState()===YT.PlayerState.PLAYING)player.pauseVideo();
  else player.playVideo();
 }catch(e){toast("पहले कोई वीडियो चुनें।")}
});

$("languageBtn").addEventListener("click",()=>{
 english=!english;
 document.documentElement.lang=english?"en":"hi";
 document.querySelectorAll("[data-hi]").forEach(el=>{
  el.innerHTML=english?el.dataset.en:el.dataset.hi;
 });
 $("searchInput").placeholder=english?"Search videos":"वीडियो खोजें / Search videos";
 $("languageBtn").textContent=english?"English / हिन्दी":"हिन्दी / English";
});

window.addEventListener("beforeunload",saveProgress);
renderCategories();
renderVideos();
updatePlaylistInfo();
updateSavedInfo();
loadYouTubeAPI();

})();
