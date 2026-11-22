import { createClient } from '@supabase/supabase-js';

// These are pulled from your Vercel Environment Variables
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

if (!supabaseUrl || !supabaseServiceKey) {
  console.warn("Missing Supabase environment variables. Database features will not work.");
}

// We use the SERVICE ROLE key here.
// This means this client has FULL admin access to the database.
// Because of this, it must NEVER be used in the browser (frontend).
// It should only be imported inside API routes or Server Components.
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});
