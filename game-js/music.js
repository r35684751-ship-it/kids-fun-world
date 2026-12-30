let audioContext=null;
let masterGain=null;
let compressor=null;
let recording=false;
let playing=false;
let tune=[];
let timers=[];
let hindi=false;
let activeVoices=new Set();

const notesBox=document.getElementById("notes");
const statusBox=document.getElementById("status");
const volumeSlider=document.getElementById("musicVolume");
const volumeValue=document.getElementById("volumeValue");

function getAudio(){
 if(!audioContext){
  const AudioClass=window.AudioContext||window.webkitAudioContext;
  if(!AudioClass){
   statusBox.textContent="Audio is not supported in this browser.";
   return null;
  }
  audioContext=new AudioClass();
  masterGain=audioContext.createGain();
  compressor=audioContext.createDynamicsCompressor();
  compressor.threshold.value=-18;
  compressor.knee.value=20;
  compressor.ratio.value=4;
  compressor.attack.value=0.003;
  compressor.release.value=0.25;
  masterGain.gain.value=Number(volumeSlider.value)/100;
  masterGain.connect(compressor);
  compressor.connect(audioContext.destination);
 }
 if(audioContext.state==="suspended")audioContext.resume();
 return audioContext;
}

function playTone(frequency,duration=1.15){
 const audio=getAudio();
 if(!audio)return;

 const now=audio.currentTime;
 const voiceGain=audio.createGain();
 const filter=audio.createBiquadFilter();
 filter.type="lowpass";
 filter.frequency.setValueAtTime(9000,now);
 filter.frequency.exponentialRampToValueAtTime(1800,now+duration);
 voiceGain.gain.setValueAtTime(0.0001,now);
 voiceGain.gain.linearRampToValueAtTime(0.8,now+0.009);
 voiceGain.gain.exponentialRampToValueAtTime(0.0001,now+duration);

 filter.connect(voiceGain);
 voiceGain.connect(masterGain);

 const harmonics=[
  [1,1],[2,0.48],[3,0.24],[4,0.12],[5,0.07],[6,0.035]
 ];

 harmonics.forEach(([ratio,level])=>{
  const osc=audio.createOscillator();
  const partialGain=audio.createGain();
  osc.type="sine";
  osc.frequency.setValueAtTime(frequency*ratio,now);
  osc.detune.value=(Math.random()-0.5)*2;
  partialGain.gain.value=level;
  osc.connect(partialGain);
  partialGain.connect(filter);
  osc.start(now);
  osc.stop(now+duration+0.04);
  activeVoices.add(osc);
  osc.onended=()=>activeVoices.delete(osc);
 });

 const hammer=audio.createOscillator();
 const hammerGain=audio.createGain();
 hammer.type="triangle";
 hammer.frequency.value=frequency*3.2;
 hammerGain.gain.setValueAtTime(0.035,now);
 hammerGain.gain.exponentialRampToValueAtTime(0.0001,now+0.045);
 hammer.connect(hammerGain);
 hammerGain.connect(masterGain);
 hammer.start(now);
 hammer.stop(now+0.05);
 activeVoices.add(hammer);
 hammer.onended=()=>activeVoices.delete(hammer);
}

function stopAllSounds(){
 activeVoices.forEach(voice=>{
  try{voice.stop()}catch(e){}
 });
 activeVoices.clear();
}

function playDrum(kind) {
    const ctx = getAudio();
    if (!ctx) return;

    const now = ctx.currentTime;
    const output = masterGain || ctx.destination;

    function oscillator(type, frequency, endFrequency, duration, volume) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(frequency, now);
        if (endFrequency) {
            osc.frequency.exponentialRampToValueAtTime(endFrequency, now + duration);
        }

        gain.gain.setValueAtTime(volume, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

        osc.connect(gain);
        gain.connect(output);
        osc.start(now);
        osc.stop(now + duration + 0.02);
        activeVoices.push(osc);
        osc.onended = () => {
            activeVoices = activeVoices.filter(v => v !== osc);
        };
    }

    if (kind === "kick") {
        oscillator("sine", 160, 38, 0.42, 1.0);
    }
    else if (kind === "snare") {
        const length = Math.floor(ctx.sampleRate * 0.19);
        const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
        const data = buffer.getChannelData(0);

        for (let i = 0; i < length; i++) {
            data[i] = (Math.random() * 2 - 1) * (1 - i / length);
        }

        const noise = ctx.createBufferSource();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();

        noise.buffer = buffer;
        filter.type = "bandpass";
        filter.frequency.value = 1900;
        filter.Q.value = 0.8;

        gain.gain.setValueAtTime(0.9, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.19);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(output);
        noise.start(now);
        noise.stop(now + 0.2);
        activeVoices.push(noise);
        noise.onended = () => {
            activeVoices = activeVoices.filter(v => v !== noise);
        };

        oscillator("triangle", 190, 90, 0.12, 0.65);
    }
    else if (kind === "hat") {
        [4200, 5700, 7300].forEach((frequency, index) => {
            oscillator("square", frequency, frequency * 0.98, 0.055 + index * 0.012, 0.16);
        });
    }
}

function updateNotes(){
 notesBox.textContent=tune.length
  ?tune.map(item=>item.label).join(" 🎵 ")
  :(hindi?"🎶 आपके सुर यहाँ दिखेंगे 🎶":"🎶 Your notes will appear here 🎶");
}

function playKey(button){
 if(playing)return;
 const frequency=Number(button.dataset.note);
 playTone(frequency);
 button.style.background="#ffe47b";
 setTimeout(()=>button.style.background="#fff",220);

 if(recording){
  tune.push({frequency,label:button.textContent.trim(),duration:1.15});
  updateNotes();
 }
}

document.querySelectorAll(".key").forEach(button=>{
 button.addEventListener("click",()=>playKey(button));
});

document.querySelectorAll("[data-drum]").forEach(button => {
    button.addEventListener("click", () => {
        const kind = button.dataset.drum;
        playDrum(kind);

        const status = document.getElementById("status");
        if (status) {
            status.textContent =
                kind === "kick" ? "🥁 KICK - Deep Bass" :
                kind === "snare" ? "👏 SNARE - Sharp Drum" :
                "✨ HI-HAT - Metallic Sound";
        }
    });
});

volumeSlider.addEventListener("input",()=>{
 const value=Number(volumeSlider.value);
 volumeValue.textContent=value+"%";
 if(masterGain)masterGain.gain.setTargetAtTime(value/100,audioContext.currentTime,0.03);
});

document.getElementById("record").addEventListener("click",()=>{
 if(playing)return;
 tune=[];
 recording=true;
 updateNotes();
 statusBox.textContent=hindi?"🔴 रिकॉर्डिंग शुरू! पियानो बजाएँ।":"🔴 Recording! Play the piano keys.";
});

document.getElementById("play").addEventListener("click",()=>{
 if(!tune.length||playing){
  statusBox.textContent=hindi?"पहले अपनी धुन रिकॉर्ड करें!":"Record a tune first!";
  return;
 }
 recording=false;
 playing=true;
 timers.forEach(clearTimeout);
 timers=[];
 tune.forEach((item,index)=>{
  timers.push(setTimeout(()=>{
   playTone(item.frequency,item.duration);
   if(index===tune.length-1){
    timers.push(setTimeout(()=>{
     playing=false;
     statusBox.textContent=hindi?"🎉 आपकी धुन पूरी हुई!":"🎉 Your tune is complete!";
    },1200));
   }
  },index*550));
 });
 statusBox.textContent=hindi?"🎶 आपकी धुन बज रही है...":"🎶 Playing your tune...";
});

document.getElementById("stop").addEventListener("click",()=>{
 timers.forEach(clearTimeout);
 timers=[];
 stopAllSounds();
 playing=false;
 recording=false;
 statusBox.textContent=hindi?"संगीत रोक दिया गया।":"Music stopped.";
});

document.getElementById("clear").addEventListener("click",()=>{
 timers.forEach(clearTimeout);
 timers=[];
 stopAllSounds();
 tune=[];
 playing=false;
 recording=false;
 updateNotes();
 statusBox.textContent=hindi?"धुन साफ हो गई!":"Tune cleared!";
});

document.getElementById("language").addEventListener("click",()=>{
 hindi=!hindi;
 document.getElementById("subtitle").textContent=hindi
 ?"संगीत बजाएँ, आवाज़ें बनाएँ और अपनी धुन तैयार करें!"
 :"Play music, make sounds and create your own tune!";
 document.getElementById("pianoTitle").textContent=hindi?"🎹 जादुई पियानो":"🎹 Magic Piano";
 document.getElementById("pianoHint").textContent=hindi?"संगीत के सुर बजाने के लिए बटन दबाएँ!":"Tap the keys to play musical notes!";
 document.getElementById("drumTitle").textContent=hindi?"🥁 मजेदार ड्रम":"🥁 Funny Drums";
 document.getElementById("createTitle").textContent=hindi?"🎼 अपनी धुन बनाएँ":"🎼 Create Your Tune";
 document.getElementById("createHint").textContent=hindi?"पियानो बजाएँ और अपनी धुन रिकॉर्ड करें!":"Play piano keys and record your own music!";
 document.getElementById("record").textContent=hindi?"🔴 रिकॉर्ड":"🔴 Record";
 document.getElementById("play").textContent=hindi?"▶ धुन बजाएँ":"▶ Play Tune";
 document.getElementById("stop").textContent=hindi?"⏹ रोकें":"⏹ Stop";
 document.getElementById("clear").textContent=hindi?"🗑 साफ करें":"🗑 Clear";
 updateNotes();
});

window.addEventListener("beforeunload",()=>{
 timers.forEach(clearTimeout);
 if(audioContext)audioContext.close();
});

updateNotes();

