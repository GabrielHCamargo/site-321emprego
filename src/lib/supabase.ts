import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.SUPABASE_URL;
const anonKey = import.meta.env.SUPABASE_ANON_KEY;

/**
 * Cliente Supabase para uso no frontend.
 * Use apenas a chave ANON (pública). Nunca use service_role no frontend.
 * Variáveis: SUPABASE_URL e SUPABASE_ANON_KEY no .env
 */
export const supabase =
  url && anonKey
    ? createClient(url, anonKey, {
        auth: { persistSession: true },
      })
    : null;

export const hasSupabase = Boolean(supabase);
