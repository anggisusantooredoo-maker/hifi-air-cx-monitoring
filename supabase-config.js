
const SUPABASE_URL =
  "https://amrscfxnblmziuuzhgkg.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
  "sb_publishable_89XLJCbkGBmwahhLSRb2lQ_kFwi1F1n";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

window.hifiSupabase = supabaseClient;
