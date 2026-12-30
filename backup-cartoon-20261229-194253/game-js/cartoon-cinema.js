const videos = [
 {id:"Kd_YwDfMbus",title:"Motu Patlu - Motu The King Of Tribe",category:"funny",label:"Motu Patlu"},
 {id:"sI6wgtS9Tjs",title:"Motu Patlu - Masti Unlimited",category:"funny",label:"Motu Patlu"},
 {id:"-05zf0ZIfPA",title:"Chhota Bheem VS Kalia - Spicy Food Challenge",category:"adventure",label:"Chhota Bheem"},
 {id:"6ip29P4tWAc",title:"Chhota Bheem - Dholakpur's Christmas Party",category:"adventure",label:"Chhota Bheem"},
 {id:"CmrNmspqhQs",title:"Panchatantra - Samay Ka Mahatva",category:"story",label:"Hindi Moral Story"},
 {id:"nR0SoD8p9mc",title:"Khajane Ki Khoj - Hindi Moral Story",category:"story",label:"Panchatantra Story"},
 {id:"-KIQ6JYjEyM",title:"Ek Mota Hathi - Hindi Nursery Rhyme",category:"rhymes",label:"Hindi Nursery Rhyme"},
 {id:"vbrJj08Kf_c",title:"Ek Mota Hathi - Hindi Kids Poem",category:"poems",label:"Hindi Kids Poem"}
];

let current = -1;
let selectedCategory = "all";
let player = null;
let playerReady = false;
let progressTimer = null;
let history = [];
let progress = {};
let videoClosed = true;
let videoSessionState = false;
let miniMode = false;
let resumeAt = 0;
let language = "en";

const $ = id => document.getElementById(id);
const frame = $("videoFrame");
const shell = $("playerShell");

try { history = JSON.parse(localStorage.getItem("cartoonHistory") || "[]"); } catch(e) {}
try { progress = JSON.parse(localStorage.getItem("cartoonProgress") || "{}"); } catch(e) {}

function save() {
 try {
  localStorage.setItem("cartoonHistory", JSON.stringify(history));
  localStorage.setItem("cartoonProgress", JSON.stringify(progress));
 } catch(e) {}
}

function toast(message) {
 const box = $("toast");
 if (!box) return;
 box.textContent = message;
 box.classList.add("show");
 setTimeout(() => box.classList.remove("show"), 2600);
}

function t(en, hi) {
 return language === "hi" ? hi : en;
}

function formatTime(seconds) {
 seconds = Math.floor(seconds || 0);
 return Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
}

function ensureHost() {
 let host = $("videoPlayer");
 if (host && host.tagName.toLowerCase() !== "div") {
  const replacement = document.createElement("div");
  replacement.id = "videoPlayer";
  replacement.className = "video-host";
  host.replaceWith(replacement);
  host = replacement;
 }
 if (!host) {
  host = document.createElement("div");
  host.id = "videoPlayer";
  host.className = "video-host";
  frame.prepend(host);
 }
 return host;
}

function loadAPI() {
 if (window.YT && window.YT.Player) {
  createPlayer();
  return;
 }
 if (document.getElementById("youtubeIframeApi")) return;

 const script = document.createElement("script");
 script.id = "youtubeIframeApi";
 script.src = "https://www.youtube.com/iframe_api";
 script.onerror = () => toast(t("Could not load YouTube. Check your internet connection.","YouTube लोड नहीं हुआ। इंटरनेट कनेक्शन जाँचें।"));
 document.head.appendChild(script);

 window.onYouTubeIframeAPIReady = () => {
  if (!videoClosed && current >= 0) createPlayer();
 };
}

function createPlayer() {
 if (videoClosed || current < 0 || !window.YT || !window.YT.Player) return;

 if (player) {
  try {
   player.loadVideoById({videoId:videos[current].id,startSeconds:resumeAt});
   resumeAt = 0;
   return;
  } catch(e) {
   try { player.destroy(); } catch(err) {}
   player = null;
   playerReady = false;
  }
 }

 const host = ensureHost();
 playerReady = false;

 try {
  player = new YT.Player(host, {
   videoId: videos[current].id,
   playerVars: {
    autoplay: 1,
    controls: 1,
    rel: 0,
    playsinline: 1,
    enablejsapi: 1
   },
   events: {
    onReady: () => {
     playerReady = true;
     if (resumeAt > 0) {
      player.seekTo(resumeAt, true);
      resumeAt = 0;
     }
     if (progressTimer) clearInterval(progressTimer);
     progressTimer = setInterval(updateProgress, 1000);
    },
    onError: event => {
     const messages = {
      2:"Invalid video ID.",
      5:"This video cannot play in the HTML player.",
      100:"This video is unavailable or private.",
      101:"The owner does not allow embedded playback.",
      150:"The owner does not allow embedded playback."
     };
     toast(messages[event.data] || "This video could not be played.");
    },
    onStateChange: event => {
     if (event.data === YT.PlayerState.ENDED && current >= 0) {
      const finishedId = videos[current].id;
      progress[finishedId] = 0;
      save();
      renderHistory();

      const queue = getFilteredVideos();
      const position = queue.findIndex(v => v.id === finishedId);

      if (position >= 0 && position < queue.length - 1) {
       const nextVideo = queue[position + 1];
       toast(t("Playing next video...","अगला वीडियो शुरू हो रहा है..."));
       setTimeout(() => {
        const nextIndex = videos.findIndex(v => v.id === nextVideo.id);
        if (!videoClosed && nextIndex >= 0) playVideo(nextIndex);
       }, 1200);
      } else {
       toast(t("Playlist finished! Choose another video.","Playlist पूरी हो गई! अगला वीडियो चुनें।"));
      }
     }
    }
   }
  });
 } catch(e) {
  toast("Player could not start. Please try again.");
 }
}

function updateProgress() {
 if (!player || !playerReady || current < 0 || videoClosed) return;
 try {
  const time = player.getCurrentTime();
  const duration = player.getDuration();
  if (duration > 0) {
   progress[videos[current].id] = Math.floor(time);
   save();
   $("seekBar").max = Math.floor(duration);
   $("seekBar").value = Math.floor(time);
   $("timeText").textContent = formatTime(time) + " / " + formatTime(duration);
  }
 } catch(e) {}
}

function destroyPlayer() {
 if (progressTimer) clearInterval(progressTimer);
 progressTimer = null;
 try {
  if (player && playerReady) {
   updateProgress();
   player.destroy();
  }
 } catch(e) {}
 player = null;
 playerReady = false;
 ensureHost();
}

function setMini(enabled) {
 if (videoClosed) return;
 miniMode = enabled;
 if (enabled) {
  frame.classList.add("kfw-repair-floating");
  shell.classList.add("mini-placeholder");
  $("expandMiniPlayer").style.display = "block";
 } else {
  frame.classList.remove("kfw-repair-floating");
  shell.classList.remove("mini-placeholder");
  $("expandMiniPlayer").style.display = "none";
 }
}

function expandPlayer() {
 setMini(false);
 $("playerSection").scrollIntoView({behavior:"smooth",block:"start"});
}

function closeVideo() {
 if (videoClosed) return;
 const shouldReturn = videoSessionState;
 videoClosed = true;
 videoSessionState = false;
 miniMode = false;
 destroyPlayer();
 frame.classList.remove("kfw-repair-floating");
 shell.classList.remove("mini-placeholder");
 $("expandMiniPlayer").style.display = "none";
 $("playerEmpty").hidden = false;
 $("videoTitle").textContent = t("Choose a cartoon to watch","देखने के लिए कार्टून चुनें");
 $("videoCategory").textContent = t("Your selected video will appear here.","आपका चुना हुआ वीडियो यहाँ दिखाई देगा।");
 $("videoCounter").textContent = t("No video selected","कोई वीडियो नहीं चुना गया");
 $("timeText").textContent = "--:--";
 $("seekBar").value = 0;
 save();
 renderHistory();
 if (shouldReturn) window.history.back();
}

function pushVideoState() {
 if (videoSessionState) return;
 window.history.pushState({cinemaPlayer:true},"",location.href);
 videoSessionState = true;
}

function playVideo(index) {
 const list = getFilteredVideos();
 if (!videos[index]) return;

 if (!videoSessionState) pushVideoState();

 current = index;
 const video = videos[current];
 videoClosed = false;
 setMini(false);
 $("playerEmpty").hidden = true;
 $("videoTitle").textContent = video.title;
 $("videoCategory").textContent = video.label + " • " + video.category;
 $("videoCounter").textContent = "Video " + (current + 1) + " of " + videos.length;

 resumeAt = Number(progress[video.id] || 0);
 history = history.filter(item => item.id !== video.id);
 history.unshift({...video,watchedAt:Date.now()});
 history = history.slice(0,30);
 save();

 $("seekBar").value = resumeAt;
 $("timeText").textContent = formatTime(resumeAt);
 renderHistory();
 loadAPI();
 $("playerSection").scrollIntoView({behavior:"smooth",block:"start"});
}

function getFilteredVideos() {
 return videos.filter(v => selectedCategory === "all" || v.category === selectedCategory);
}

function renderVideos() {
 const search = $("videoSearch").value.trim().toLowerCase();
 const list = getFilteredVideos().filter(v =>
  (v.title + " " + v.label + " " + v.category).toLowerCase().includes(search)
 );

 $("videoGrid").innerHTML = list.map(v => `
  <article class="video-card" data-id="${v.id}">
   <img src="https://img.youtube.com/vi/${v.id}/hqdefault.jpg" alt="">
   <h3>${v.title}</h3>
   <p>${v.label} • ▶ ${t("Watch video","वीडियो देखें")}</p>
  </article>
 `).join("");

 $("videoGrid").querySelectorAll(".video-card").forEach(card => {
  card.onclick = () => {
   const index = videos.findIndex(v => v.id === card.dataset.id);
   if (index >= 0) playVideo(index);
  };
 });

 $("emptyMessage").hidden = list.length !== 0;
 $("categoryNotice").textContent = selectedCategory === "all"
  ? t("Showing all available videos.","सभी उपलब्ध वीडियो दिखाए जा रहे हैं।")
  : t("Showing only " + selectedCategory + " videos.","सिर्फ " + selectedCategory + " श्रेणी के वीडियो दिख रहे हैं।");
}

function playHistoryItem(id) {
 const index = videos.findIndex(v => v.id === id);
 if (index >= 0) playVideo(index);
}

function renderHistory() {
 $("historyList").innerHTML = history.length ? history.map(v => `
  <div class="history-item" data-id="${v.id}">
   <img src="https://img.youtube.com/vi/${v.id}/mqdefault.jpg" alt="">
   <div><strong>${v.title}</strong><small>${t("Previously watched","पहले देखा गया")}</small></div>
  </div>
 `).join("") : `<p class="empty-message">${t("No videos watched yet.","अभी कोई वीडियो नहीं देखा गया।")}</p>`;

 $("continueList").innerHTML = videos.filter(v => Number(progress[v.id] || 0) > 0).map(v => `
  <div class="history-item" data-id="${v.id}">
   <img src="https://img.youtube.com/vi/${v.id}/mqdefault.jpg" alt="">
   <div><strong>${v.title}</strong><small>${t("Saved progress: ","सेव की गई प्रगति: ")}${formatTime(progress[v.id])}</small></div>
  </div>
 `).join("") || `<p class="empty-message">${t("Your saved progress will appear here.","आपकी सेव की गई प्रगति यहाँ दिखाई देगी।")}</p>`;

 document.querySelectorAll(".history-item").forEach(item => {
  item.onclick = () => playHistoryItem(item.dataset.id);
 });
}

document.querySelectorAll(".category-card").forEach(button => {
 button.addEventListener("click", () => {
  selectedCategory = button.dataset.category;
  document.querySelectorAll(".category-card").forEach(b => b.classList.toggle("active",b === button));
  $("libraryTitle").textContent = button.querySelector("b").textContent;
  renderVideos();
 });
});

$("videoSearch").addEventListener("input",renderVideos);

$("prevBtn").onclick = () => {
 const list = getFilteredVideos();
 const index = list.findIndex(v => current >= 0 && v.id === videos[current].id);
 if (index > 0) playVideo(videos.indexOf(list[index - 1]));
 else toast(t("This is the first video in this category.","यह इस श्रेणी का पहला वीडियो है।"));
};

$("nextBtn").onclick = () => {
 const list = getFilteredVideos();
 const index = list.findIndex(v => current >= 0 && v.id === videos[current].id);
 if (index >= 0 && index < list.length - 1) playVideo(videos.indexOf(list[index + 1]));
 else toast(t("This is the last video in this category.","यह इस श्रेणी का आखिरी वीडियो है।"));
};

$("randomBtn").onclick = () => {
 const list = getFilteredVideos().filter(v => current < 0 || v.id !== videos[current].id);
 if (!list.length) {
  toast(t("No other videos in this category yet.","इस श्रेणी में अभी दूसरा वीडियो नहीं है।"));
  return;
 }
 playVideo(videos.indexOf(list[Math.floor(Math.random() * list.length)]));
};

$("closeVideoBtn").onclick = closeVideo;
$("expandMiniPlayer").onclick = expandPlayer;

$("seekBar").addEventListener("change",() => {
 if (player && playerReady) player.seekTo(Number($("seekBar").value),true);
});

$("clearHistory").onclick = () => {
 history = [];
 progress = {};
 save();
 renderHistory();
 toast(t("Watch history cleared.","देखने का इतिहास मिटा दिया गया।"));
};

$("languageBtn").onclick = () => {
 language = language === "en" ? "hi" : "en";
 document.documentElement.lang = language;
 $("languageBtn").textContent = language === "en" ? "हिंदी" : "English";
 document.querySelectorAll("[data-en][data-hi]").forEach(el => {
  el.textContent = el.dataset[language];
 });
 renderVideos();
 renderHistory();
};

window.addEventListener("popstate",() => {
 if (!videoClosed && current >= 0 && videoSessionState) {
  videoSessionState = false;
  setMini(true);
  $("libraryTitle").scrollIntoView({behavior:"smooth",block:"start"});
 }
});

document.addEventListener("visibilitychange",() => {
 if (document.hidden && player && playerReady) {
  try { player.pauseVideo(); } catch(e) {}
 }
});

window.addEventListener("pagehide",updateProgress);

renderVideos();
renderHistory();


