(function () {
    "use strict";

    const TABLE = "website_submissions";
    let running = false;

    async function getClient() {
        if (window.KIDS_SUPABASE_READY) {
            try { return await window.KIDS_SUPABASE_READY; } catch(e) {}
        }

        for (let i=0; i<100; i++) {
            const client=window.db || window.KidsSupabaseClient;
            if(client && typeof client.from==="function") return client;
            await new Promise(r=>setTimeout(r,300));
        }
        throw new Error("Supabase client not available");
    }

    function readProfiles() {
        const map=new Map();

        ["kidsProfiles","kidsWorldProfiles"].forEach(key=>{
            try {
                const parsed=JSON.parse(localStorage.getItem(key)||"[]");
                const list=Array.isArray(parsed)?parsed:
                    (Array.isArray(parsed?.profiles)?parsed.profiles:
                    (parsed && typeof parsed==="object"?Object.values(parsed):[]));

                list.forEach(p=>{
                    if(p && p.id!=null) map.set(String(p.id),{...p,id:String(p.id)});
                });
            } catch(e) {
                console.warn("Could not read "+key,e);
            }
        });

        return [...map.values()];
    }

    async function syncProfiles() {
        if(running) {
            while(running) await new Promise(r=>setTimeout(r,200));
        }

        running=true;

        try {
            const client=await getClient();
            const profiles=readProfiles();

            if(!profiles.length) return true;

            const rows=profiles.map(p=>({
                profile_id:String(p.id),
                page_name:"Kids Profile",
                form_name:"Kids Profile",
                user_name:p.name || "Unknown",
                user_email:null,
                form_data:{...p,profile_id:String(p.id),record_type:"kids_profile"},
                source_url:location.href
            }));

            const {error}=await client
                .from(TABLE)
                .upsert(rows,{onConflict:"profile_id"});

            if(error) throw error;

            console.info("Kids profiles successfully synced:",rows.length);
            return true;
        } catch(e) {
            console.error("Kids profile sync failed:",e);
            alert("Profile Supabase mein save nahi ho paya: "+e.message);
            return false;
        } finally {
            running=false;
        }
    }

    window.KidsCloudSync={syncProfiles};

    let timer;
    function schedule() {
        clearTimeout(timer);
        timer=setTimeout(syncProfiles,1000);
    }

    const original=Storage.prototype.setItem;
    Storage.prototype.setItem=function(key,value) {
        const result=original.call(this,key,value);
        if(this===localStorage &&
            ["kidsProfiles","kidsWorldProfiles"].includes(key)) schedule();
        return result;
    };

    window.addEventListener("kids-profile-saved",schedule);
    window.addEventListener("load",schedule);
    schedule();
})();
