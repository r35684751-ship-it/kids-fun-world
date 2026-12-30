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

let activeCategory = "all";
let currentVideo = null;
let player = null;
let apiReady = false;
let pendingVideo = null;
let english = false;
let toastTimer = null;
let playlistQueue = [];
let queueMode = false;
let floatingEnabled = true;
let playerClosed = false;

const history = (() => {
 try { return JSON.parse(localStorage.getItem("kfwCinemaHistory")) || []; }
 catch(e) { return []; }
})();

function toast(message) {
 const el = $("toast");
 el.textContent = message;
 el.classList.add("show");
 clearTimeout(toastTimer);
 toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

function categoryVideos() {
 const query = $("searchInput").value.trim().toLowerCase();
 return videos.filter(v =>
  (activeCategory === "all" || v.category === activeCategory) &&
  (!query || (v.title + " " + v.label + " " + v.category).toLowerCase().includes(query))
 );
}

function renderCategories() {
 $("categoryNav").innerHTML = categories.map(c =>
  `<button class="category-btn ${activeCategory === c[0] ? "active" : ""}" data-category="${c[0]}">${english ? c[1] : c[2]}</button>`
 ).join("");

 document.querySelectorAll(".category-btn").forEach(btn => {
  btn.addEventListener("click", () => {
   activeCategory = btn.dataset.category;
   queueMode = false;
   renderCategories();
   renderVideos();
   updatePlaylistInfo();
  });
 });
}

function renderVideos() {
 const list = categoryVideos();

 $("videoGrid").innerHTML = list.map(v => `
  <article class="video-card" data-video="${v.id}">
   <div class="thumb">
    <img src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="${v.title}" loading="lazy" onerror="this.style.opacity='.25'">
    <span class="play-icon">▶</span>
   </div>
   <div class="video-info"><h3>${v.title}</h3><p>${v.label} · YouTube</p></div>
  </article>
 `).join("");

 $("emptyState").hidden = list.length !== 0;

 document.querySelectorAll(".video-card").forEach(card => {
  card.addEventListener("click", () => {
   const video = videos.find(v => v.id === card.dataset.video);
   if (video) {
    queueMode = false;
    playVideo(video);
    $("watchSection").scrollIntoView({behavior:"smooth",block:"start"});
   }
  });
 });
}

function updatePlaylistInfo() {
 const category = categories.find(c => c[0] === activeCategory);
 const list = videos.filter(v => activeCategory === "all" || v.category === activeCategory);

 $("playlistTitle").textContent = activeCategory === "all"
  ? (english ? "All Videos Playlist" : "सभी वीडियो की Playlist")
  : (english ? category[1] + " Playlist" : category[2] + " Playlist");

 $("playlistSub").textContent = english
  ? list.length + " videos will play one after another"
  : list.length + " वीडियो लगातार चलेंगे";

 $("playPlaylistBtn").disabled = list.length === 0;
}

function rememberVideo(video) {
 try {
  let list = JSON.parse(localStorage.getItem("kfwCinemaHistory")) || [];
  list = list.filter(x => x.id !== video.id);
  list.unshift({id:video.id,title:video.title,category:video.category});
  localStorage.setItem("kfwCinemaHistory", JSON.stringify(list.slice(0,30)));
 } catch(e) {}
}

function loadYouTubeAPI() {
 if (window.YT && window.YT.Player) {
  apiReady = true;
  createPlayer();
  return;
 }
 if (document.getElementById("youtube-api")) return;

 const tag = document.createElement("script");
 tag.id = "youtube-api";
 tag.src = "https://www.youtube.com/iframe_api";
 document.head.appendChild(tag);
}

window.onYouTubeIframeAPIReady = () => {
 apiReady = true;
 createPlayer();
};

function createPlayer() {
 if (!apiReady || player) return;

 $("playerHost").innerHTML = '<div id="youtubePlayer"></div>';

 player = new YT.Player("youtubePlayer", {
  width:"100%",
  height:"100%",
  videoId:"",
  playerVars:{playsinline:1,rel:0,modestbranding:1},
  events:{
   onReady:() => {
    if (pendingVideo) {
     const video = pendingVideo;
     pendingVideo = null;
     playVideo(video);
    }
   },
   onStateChange:event => {
    if (event.data === YT.PlayerState.ENDED) nextVideo(true);
    if (event.data === YT.PlayerState.PLAYING) $("playPauseBtn").textContent = "Ⅱ Pause";
    if (event.data === YT.PlayerState.PAUSED) $("playPauseBtn").textContent = "▶ Play";
   },
   onError:(event) => { const code=event.data; const messages={2:"गलत Video ID",5:"YouTube HTML5 Player Error",100:"वीडियो हटाया गया है या Private है",101:"वीडियो को दूसरी Website पर चलाने की अनुमति नहीं है",150:"वीडियो Embedding बंद है या उपलब्ध नहीं है",153:"Website Referer पहचान की समस्या"}; toast("YouTube Error "+code+": "+(messages[code]||"वीडियो चलाने में समस्या")); }
  }
 });
}

function playVideo(video) {
 currentVideo = video;
 playerClosed = false;
 $("nowTitle").textContent = video.title;
 rememberVideo(video);

 if (!apiReady || !player) {
  pendingVideo = video;
  loadYouTubeAPI();
  toast("वीडियो player तैयार हो रहा है...");
  return;
 }

 try {
  player.loadVideoById(video.id);
  $("playPauseBtn").textContent = "Ⅱ Pause";
 } catch(e) {
  pendingVideo = video;
  toast("Player तैयार हो रहा है, दोबारा कोशिश करें।");
 }
}

function nextVideo(auto = false) {
 if (queueMode && playlistQueue.length) {
  const next = playlistQueue.shift();
  if (next) {
   playVideo(next);
   return;
  }
  queueMode = false;
  toast(english ? "Playlist completed." : "Playlist पूरी हो गई।");
  return;
 }

 const list = videos.filter(v => activeCategory === "all" || v.category === activeCategory);
 if (!list.length) return;

 let index = list.findIndex(v => currentVideo && v.id === currentVideo.id);
 if (index < 0) index = 0;

 if (index + 1 < list.length) {
  playVideo(list[index + 1]);
 } else if (auto) {
  toast(english ? "All available videos completed." : "इस category के सभी वीडियो पूरे हो गए।");
 } else {
  toast(english ? "No next video available." : "अगला वीडियो उपलब्ध नहीं है।");
 }
}

function previousVideo() {
 if (queueMode) {
  toast(english ? "Use the category list to restart the playlist." : "Playlist दोबारा शुरू करने के लिए Playlist बटन दबाएँ।");
  return;
 }

 const list = videos.filter(v => activeCategory === "all" || v.category === activeCategory);
 const index = list.findIndex(v => currentVideo && v.id === currentVideo.id);

 if (index > 0) playVideo(list[index - 1]);
 else toast(english ? "This is the first video." : "यह पहला वीडियो है।");
}

function randomVideo() {
 const list = categoryVideos().filter(v => !currentVideo || v.id !== currentVideo.id);
 if (!list.length) {
  toast(english ? "No other video available." : "दूसरा वीडियो उपलब्ध नहीं है।");
  return;
 }
 queueMode = false;
 playVideo(list[Math.floor(Math.random() * list.length)]);
}

function playPlaylist() {
 const list = videos.filter(v => activeCategory === "all" || v.category === activeCategory);
 if (!list.length) {
  toast(english ? "No videos in this category." : "इस category में वीडियो नहीं हैं।");
  return;
 }

 queueMode = true;
 playlistQueue = list.slice();

 if (currentVideo && playlistQueue.length) {
  const currentIndex = playlistQueue.findIndex(v => v.id === currentVideo.id);
  if (currentIndex >= 0) playlistQueue = playlistQueue.slice(currentIndex + 1);
 }

 const first = playlistQueue.shift();
 if (!first) {
  playlistQueue = list.slice();
  const restart = playlistQueue.shift();
  playVideo(restart);
 } else {
  playVideo(first);
 }

 toast(english ? "Playlist started. Videos will play in order." : "Playlist शुरू हो गई। वीडियो क्रम से चलेंगे।");
}

function togglePlayPause() {
 if (!player || !currentVideo) {
  toast(english ? "Choose a video first." : "पहले कोई वीडियो चुनें।");
  return;
 }
 try {
  if (player.getPlayerState() === YT.PlayerState.PLAYING) player.pauseVideo();
  else player.playVideo();
 } catch(e) {
  toast(english ? "Player is not ready." : "Player अभी तैयार नहीं है।");
 }
}

function toggleMini() {
 const card = $("playerCard");
 const isMini = card.classList.toggle("mini-mode");
 $("miniBtn").textContent = isMini ? "▣ Restore" : "▣ Mini";
}

function closeVideo() {
 if (player && typeof player.stopVideo === "function") {
  try { player.stopVideo(); } catch(e) {}
 }
 currentVideo = null;
 pendingVideo = null;
 queueMode = false;
 playlistQueue = [];
 playerClosed = true;

 $("playerCard").classList.remove("floating-video","mini-mode");
 $("miniBtn").textContent = "▣ Mini";
 $("playerHost").innerHTML = '<div class="placeholder"><span>▶</span><b>वीडियो चुनकर मज़ा शुरू करें</b><small>Your video will appear here</small></div>';
 $("nowTitle").textContent = english ? "Choose your favourite video" : "अपना पसंदीदा वीडियो चुनें";
 $("playPauseBtn").textContent = "▶ Play";
 updateFloatingPlayer();
}

function setupFloatingPlayer() {
 const card = $("playerCard");
 const placeholder = document.createElement("div");
 placeholder.className = "floating-placeholder";
 placeholder.style.display = "none";
 card.parentNode.insertBefore(placeholder, card);

 function update() {
  if (!floatingEnabled || !currentVideo || playerClosed) {
   card.classList.remove("floating-video");
   placeholder.style.display = "none";
   return;
  }

  const rect = placeholder.getBoundingClientRect();
  const shouldFloat = rect.bottom < 0;

  if (shouldFloat && !card.classList.contains("floating-video")) {
   placeholder.style.height = card.offsetHeight + "px";
   placeholder.style.display = "block";
   card.classList.add("floating-video");
  } else if (!shouldFloat && card.classList.contains("floating-video")) {
   card.classList.remove("floating-video");
   placeholder.style.display = "none";
  }
 }

 window.addEventListener("scroll", update, {passive:true});
 window.addEventListener("resize", update);
 window.setInterval(update, 500);
 window.updateCinemaFloating = update;
}

$("prevBtn").addEventListener("click", previousVideo);
$("nextBtn").addEventListener("click", () => nextVideo(false));
$("randomBtn").addEventListener("click", randomVideo);
$("miniBtn").addEventListener("click", toggleMini);
$("closeVideoBtn").addEventListener("click", closeVideo);
$("playPlaylistBtn").addEventListener("click", playPlaylist);
$("searchInput").addEventListener("input", renderVideos);
$("playPauseBtn").addEventListener("click", togglePlayPause);

$("languageBtn").addEventListener("click", () => {
 english = !english;
 document.documentElement.lang = english ? "en" : "hi";

 document.querySelectorAll("[data-hi]").forEach(el => {
  el.innerHTML = english ? el.dataset.en : el.dataset.hi;
 });

 $("searchInput").placeholder = english ? "Search videos" : "वीडियो खोजें / Search videos";
 $("languageBtn").textContent = english ? "English / हिन्दी" : "हिन्दी / English";

 renderCategories();
 updatePlaylistInfo();
});

renderCategories();
renderVideos();
updatePlaylistInfo();
setupFloatingPlayer();
loadYouTubeAPI();


// KFW_AUTO_FLOAT_FIX
(function setupAutomaticCinemaMiniPlayer() {
    function setup() {
        const card = document.querySelector("#playerCard, .player-card");
        const host = document.getElementById("playerHost");
        const closeBtn = document.getElementById("closeVideoBtn");

        if (!card || !host) return;

        // Close button YouTube controls ke bahar rahega.
        if (closeBtn) {
            let topbar = card.querySelector(".cinema-player-topbar");

            if (!topbar) {
                topbar = document.createElement("div");
                topbar.className = "cinema-player-topbar";
                card.insertBefore(topbar, host);
            }

            if (closeBtn.parentElement !== topbar) {
                topbar.appendChild(closeBtn);
            }
        }

        // Player ki original position track karne ke liye chhota marker.
        let marker = document.getElementById("cinemaMiniPlaceholder");

        if (!marker) {
            marker = document.createElement("div");
            marker.id = "cinemaMiniPlaceholder";
            card.parentNode.insertBefore(marker, card);
        }

        marker.style.cssText =
            "display:block;width:100%;height:1px;margin:0;padding:0;visibility:hidden;pointer-events:none;";

        let ticking = false;

        function updateMiniPlayer() {
            ticking = false;

            const hasVideo = !!(
                host.querySelector("iframe") ||
                host.querySelector("video") ||
                host.querySelector("object")
            );

            if (!hasVideo) {
                card.classList.remove("auto-floating-video");
                return;
            }

            // Player ka marker screen ke upar chala gaya = automatic mini mode.
            const markerTop = marker.getBoundingClientRect().top;
            const shouldFloat = markerTop < -1;

            card.classList.toggle("auto-floating-video", shouldFloat);
        }

        function requestUpdate() {
            if (ticking) return;
            ticking = true;
            window.requestAnimationFrame(updateMiniPlayer);
        }

        window.addEventListener("scroll", requestUpdate, { passive: true });
        window.addEventListener("resize", requestUpdate);

        const observer = new MutationObserver(requestUpdate);
        observer.observe(host, { childList: true, subtree: true });

        requestUpdate();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", setup, { once: true });
    } else {
        setup();
    }
})();
// END KFW_AUTO_FLOAT_FIX

// KFW_PAUSE_WHEN_LEAVING
(function setupCompleteCinemaShutdown() {
    let shutdownDone = false;

    function shutdownCinema() {
        if (shutdownDone) return;
        shutdownDone = true;

        // Pehle sabhi YouTube iframe references save karo.
        const frames = Array.from(document.querySelectorAll("iframe")).filter(frame => {
            const src = frame.getAttribute("src") || "";
            return /youtube\.com|youtube-nocookie\.com/i.test(src);
        });

        // Player ko stop, mute aur destroy karo.
        try {
            if (player) {
                try { player.mute(); } catch (e) {}
                try { player.stopVideo(); } catch (e) {}
                try { player.destroy(); } catch (e) {}
            }
        } catch (e) {}

        // Page mein kahin bhi maujood YouTube iframe ko band karo.
        frames.forEach(frame => {
            try {
                frame.src = "about:blank";
                frame.remove();
            } catch (e) {}
        });

        // Player host ko bhi saaf karo.
        const host = document.getElementById("playerHost");
        if (host) {
            host.querySelectorAll("iframe,video,object,embed").forEach(item => {
                try {
                    if (item.tagName === "IFRAME") item.src = "about:blank";
                    item.remove();
                } catch (e) {}
            });
        }

        try {
            document.querySelectorAll("video,audio").forEach(media => {
                try {
                    media.pause();
                    media.removeAttribute("src");
                    media.load();
                } catch (e) {}
            });
        } catch (e) {}

        try {
            currentVideo = null;
            pendingVideo = null;
            player = null;
            playerClosed = true;
        } catch (e) {}
    }

    function isLeavingPage(event) {
        const link = event.target.closest("a[href]");
        if (!link || link.hasAttribute("download")) return;

        let destination;
        try {
            destination = new URL(link.href, location.href);
        } catch (e) {
            return;
        }

        if (destination.href === location.href) return;
        if (destination.origin !== location.origin) return;

        shutdownCinema();
    }

    // Navigation se pehle hi player band karne ki koshish.
    document.addEventListener("pointerdown", isLeavingPage, true);
    document.addEventListener("click", isLeavingPage, true);

    // Normal aur programmatic navigation ke liye.
    window.addEventListener("pagehide", shutdownCinema);
    window.addEventListener("beforeunload", shutdownCinema);
    window.addEventListener("unload", shutdownCinema);

    document.addEventListener("visibilitychange", function() {
        if (document.visibilityState === "hidden") {
            shutdownCinema();
        }
    });
})();
// END KFW_PAUSE_WHEN_LEAVING
})();







