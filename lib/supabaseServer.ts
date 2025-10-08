import { createClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

if (!url || !serviceKey) {
  throw new Error('Supabase URL ou SERVICE_ROLE_KEY ausentes no .env.local');
}

export const supabaseServer = createClient(url, serviceKey, {
  auth: { persistSession: false },
});
