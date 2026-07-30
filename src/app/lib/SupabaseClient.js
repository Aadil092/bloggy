import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Create a helper function for missing configuration
function notConfigured() {
  throw new Error(
    "Supabase is not configured. Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local"
  );
}

// Export a real client if configured, otherwise a safe stub
export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : {
        from: notConfigured,
        storage: {
          from: notConfigured,
        },
        auth: {
          signInWithPassword: notConfigured,
          signUp: notConfigured,
          signOut: notConfigured,
        },
      };