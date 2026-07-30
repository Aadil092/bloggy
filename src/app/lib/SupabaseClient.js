import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Prevent build-time crashes on Vercel when env vars are not present yet.
// If keys are missing, export a safe stub that throws only when used.
const isConfigured = Boolean(supabaseUrl) && Boolean(supabaseKey);

export const supabase = isConfigured
  ? createClient(supabaseUrl, supabaseKey)
  : {
      storage: {
        from: () => {
          throw new Error(
            "Supabase is not configured on this environment. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY."
          );
        },
      },
      from: () => {
        throw new Error(
          "Supabase is not configured on this environment. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY."
        );
      },
    };

