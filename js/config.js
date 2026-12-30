window.KIDS_SUPABASE_URL = "https://mepbllncjxqkwgvtlvmg.supabase.co";
window.KIDS_SUPABASE_KEY = "sb_publishable_8DlcXuOAe_yLZOjV_qaNGQ_SNqNPxmU";

if (window.supabase && window.KIDS_SUPABASE_URL && window.KIDS_SUPABASE_KEY) {
    window.db = window.supabase.createClient(
        window.KIDS_SUPABASE_URL,
        window.KIDS_SUPABASE_KEY
    );
    console.log("KIDS FUN WORLD: Supabase connected successfully.");
} else {
    console.error("Supabase library or configuration is missing.");
}
