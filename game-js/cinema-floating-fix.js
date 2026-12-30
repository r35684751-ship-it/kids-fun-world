(function(){
  function init(){
    const frame=document.querySelector(".video-frame");
    if(!frame || frame.dataset.permanentFix==="yes") return;
    frame.dataset.permanentFix="yes";

    const originalStyle=frame.getAttribute("style");
    const anchor=document.createElement("div");
    anchor.id="kfwFloatingAnchor";
    anchor.style.cssText="display:none;width:100%;";
    frame.parentNode.insertBefore(anchor,frame);

    let floating=false;
    let closed=false;

    const style=document.createElement("style");
    style.textContent=`
      .kfw-permanent-floating{
        position:fixed!important;right:12px!important;bottom:12px!important;
        left:auto!important;top:auto!important;
        width:min(380px,calc(100vw - 24px))!important;
        max-width:380px!important;aspect-ratio:16/9!important;
        height:auto!important;z-index:2147483000!important;
        margin:0!important;background:#000!important;
        box-shadow:0 5px 25px #0009!important;border-radius:12px!important;
      }
      .kfw-permanent-floating iframe{
        width:100%!important;height:100%!important;
      }
      #kfwPermanentClose{
        position:absolute;right:7px;top:7px;z-index:2147483001;
        width:32px;height:32px;border:0;border-radius:50%;
        background:#dc2626;color:white;font-size:22px;cursor:pointer;
      }
      @media(max-width:600px){
        .kfw-permanent-floating{
          width:calc(100vw - 24px)!important;
          max-width:360px!important;right:12px!important;bottom:12px!important;
        }
      }`;
    document.head.appendChild(style);

    const close=document.createElement("button");
    close.id="kfwPermanentClose";
    close.type="button";
    close.textContent="×";
    close.title="Close video";
    close.style.display="none";
    frame.appendChild(close);

    function restore(){
      if(floating){
        anchor.parentNode.insertBefore(frame,anchor);
        frame.classList.remove("kfw-permanent-floating");
        if(originalStyle===null) frame.removeAttribute("style");
        else frame.setAttribute("style",originalStyle);
        anchor.style.display="none";
        floating=false;
      }
      close.style.display="none";
    }

    function floatPlayer(){
      if(closed || !frame.isConnected) return;
      if(!floating){
        anchor.style.height=frame.getBoundingClientRect().height+"px";
        anchor.style.display="block";
        document.body.appendChild(frame);
        frame.classList.add("kfw-permanent-floating");
        floating=true;
      }
      close.style.display="block";
    }

    function update(){
      if(closed) return;
      const top=anchor.getBoundingClientRect().top;
      if(top<0) floatPlayer();
      else restore();
    }

    close.addEventListener("click",function(){
      closed=true;
      const iframe=frame.querySelector("iframe");
      if(iframe){
        iframe.src="about:blank";
      }
      restore();
      frame.style.display="none";
    });

    document.addEventListener("click",function(e){
      if(e.target.closest(".video-card,#nextBtn,#prevBtn,#randomBtn")){
        closed=false;
        restore();
        frame.style.display="";
        setTimeout(update,300);
      }
    });

    window.addEventListener("scroll",update,{passive:true});
    window.addEventListener("resize",update);
    window.addEventListener("load",update);
    setTimeout(update,500);

    console.log("KFW PERMANENT FLOATING FIX ACTIVE");
  }

  if(document.readyState==="loading")
    document.addEventListener("DOMContentLoaded",init);
  else init();
})();
