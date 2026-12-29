import "server-only";
import { createClient } from "@supabase/supabase-js";

/**
 * Cliente Supabase con service_role: SOLO servidor. Se usa únicamente para
 * leer los resultados (category_results), que ya no son públicos. Nunca debe
 * importarse desde un componente cliente ni exponerse con NEXT_PUBLIC_.
 */
export function createAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    throw new Error(
      "Falta SUPABASE_SERVICE_ROLE_KEY (o NEXT_PUBLIC_SUPABASE_URL) en las variables de entorno del servidor."
    );
  }
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false }
  });
}
