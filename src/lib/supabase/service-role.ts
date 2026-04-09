import { createClient } from "@supabase/supabase-js";

/**
 * Solo para el servidor. Omite RLS: usar únicamente para datos que querés exponer
 * públicamente (p. ej. listado de mascotas). La clave no debe ir al cliente.
 */
export function createServiceRoleClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    throw new Error(
      "Falta NEXT_PUBLIC_SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY para lectura con service role."
    );
  }
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
