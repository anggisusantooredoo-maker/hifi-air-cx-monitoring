
const SUPABASE_URL =
  "https://amrscfxnblmziuuzhgkg.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
  "PASTE_YOUR_SUPABASE_PUBLISHABLE_KEY_HERE";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

window.hifiSupabase = supabaseClient;
