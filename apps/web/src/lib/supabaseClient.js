import { createClient } from '@supabase/supabase-js';

// Estas dos variables se configuran en un archivo .env en la raíz de apps/web
// (ver .env.example). Se obtienen desde el panel de Supabase:
// Project Settings > API > Project URL / anon public key.
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  // No lanzamos un error duro para no romper el build, pero avisamos fuerte
  // en consola porque sin esto ninguna parte de la web va a funcionar.
  console.error(
    '[Supabase] Faltan las variables de entorno VITE_SUPABASE_URL y/o VITE_SUPABASE_ANON_KEY. ' +
    'Creá un archivo .env en apps/web (podés copiar .env.example) con los datos de tu proyecto de Supabase.'
  );
}

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: false,
  },
});

export default supabase;
