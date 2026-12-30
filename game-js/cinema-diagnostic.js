(function(){
  function start(){
    if(document.getElementById("kfwDiagnostic")) return;

    const panel=document.createElement("div");
    panel.id="kfwDiagnostic";
    panel.style.cssText="position:fixed;left:10px;bottom:10px;width:min(340px,92vw);max-height:45vh;overflow:auto;background:#111827;color:white;padding:13px;border:2px solid #22c55e;border-radius:12px;z-index:2147483647;font:13px Arial;box-shadow:0 5px 25px #0009";
    panel.innerHTML=`
      <b style="font-size:15px;color:#86efac">KIDS FUN WORLD - PLAYER TEST</b>
      <div id="kfwDiagInfo" style="margin:9px 0;line-height:1.6">Checking...</div>
      <button id="kfwFloatTest" style="padding:8px;margin:3px;background:#16a34a;color:white;border:0;border-radius:6px">TEST FLOAT</button>
      <button id="kfwRestore" style="padding:8px;margin:3px;background:#2563eb;color:white;border:0;border-radius:6px">RESTORE</button>
      <button id="kfwHide" style="padding:8px;margin:3px;background:#dc2626;color:white;border:0;border-radius:6px">CLOSE PANEL</button>`;
    document.body.appendChild(panel);

    const frame=document.querySelector(".video-frame");
    const info=panel.querySelector("#kfwDiagInfo");
    let parent=null,next=null,originalStyle="";

    function report(){
      const f=document.querySelector(".video-frame");
      const r=f?f.getBoundingClientRect():null;
      info.innerHTML=
        "Player found: <b>"+!!f+"</b><br>"+
        "Auto Repair: <b>"+!!window.KFWRepair+"</b><br>"+
        "Close button: <b>"+!!document.querySelector("#closeVideoBtn")+"</b><br>"+
        "Floating class: <b>"+(f?f.className.includes("floating"):"N/A")+"</b><br>"+
        "Position: <b>"+(f?getComputedStyle(f).position:"N/A")+"</b><br>"+
        "Top: <b>"+(r?Math.round(r.top):"N/A")+"</b><br>"+
        "Scroll: <b>"+Math.round(window.scrollY)+"</b><br>"+
        "Screen: <b>"+innerWidth+" × "+innerHeight+"</b>";
    }

    panel.querySelector("#kfwFloatTest").onclick=function(){
      const f=document.querySelector(".video-frame");
      if(!f){info.innerHTML="ERROR: .video-frame not found";return;}
      if(!parent){parent=f.parentNode;next=f.nextSibling;originalStyle=f.getAttribute("style")||"";}
      document.body.appendChild(f);
      f.style.setProperty("position","fixed","important");
      f.style.setProperty("right","12px","important");
      f.style.setProperty("bottom","12px","important");
      f.style.setProperty("left","auto","important");
      f.style.setProperty("top","auto","important");
      f.style.setProperty("width","min(420px,92vw)","important");
      f.style.setProperty("height","auto","important");
      f.style.setProperty("z-index","2147483646","important");
      f.style.setProperty("display","block","important");
      f.style.setProperty("background","#000","important");
      f.style.setProperty("aspect-ratio","16/9","important");
      report();
      info.innerHTML+="<br><b style='color:#86efac'>Manual float test applied.</b>";
    };

    panel.querySelector("#kfwRestore").onclick=function(){
      const f=document.querySelector(".video-frame");
      if(f&&parent){
        if(next&&next.parentNode===parent) parent.insertBefore(f,next);
        else parent.appendChild(f);
        if(originalStyle) f.setAttribute("style",originalStyle);
        else f.removeAttribute("style");
        parent=null;next=null;
      }
      report();
    };
    panel.querySelector("#kfwHide").onclick=()=>panel.remove();

    window.addEventListener("scroll",report);
    window.addEventListener("resize",report);
    report();
    setInterval(()=>{if(document.getElementById("kfwDiagnostic"))report();},1500);
  }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",start);
  else start();
})();
