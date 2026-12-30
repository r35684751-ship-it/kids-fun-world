(function(){
"use strict";

const URL="https://mepbllncjxqkwgvtlvmg.supabase.co";
const KEY="sb_publishable_8DlcXuOAe_yLZOjV_qaNGQ_SNqNPxmU";

window.KIDS_SUPABASE_URL=URL;
window.KIDS_SUPABASE_KEY=KEY;

let clientPromise=null;

function initialize(){
    if(window.supabase && typeof window.supabase.createClient==="function"){
        const client=window.supabase.createClient(URL,KEY);
        window.db=client;
        window.KidsSupabaseClient=client;
        console.info("Supabase connected and initialized.");
        return client;
    }
    throw new Error("Supabase SDK could not load.");
}

window.KIDS_SUPABASE_READY=new Promise((resolve,reject)=>{
    if(window.supabase && window.supabase.createClient){
        try{resolve(initialize());}catch(e){reject(e);}
        return;
    }

    const existing=document.querySelector(
        'script[src*="supabase-js"]'
    );

    if(existing){
        existing.addEventListener("load",()=>{
            try{resolve(initialize());}catch(e){reject(e);}
        },{once:true});

        existing.addEventListener("error",()=>{
            reject(new Error("Supabase SDK loading failed."));
        },{once:true});

        return;
    }

    const script=document.createElement("script");
    script.src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
    script.onload=()=>{
        try{resolve(initialize());}catch(e){reject(e);}
    };
    script.onerror=()=>reject(
        new Error("Could not download Supabase SDK. Check internet.")
    );
    document.head.appendChild(script);
});

window.KIDS_SUPABASE_READY.catch(error=>{
    console.error("Supabase initialization error:",error);
});
})();
