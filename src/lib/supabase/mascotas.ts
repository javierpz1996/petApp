import { createClient } from "@/lib/supabase/server";
import { createServiceRoleClient } from "@/lib/supabase/service-role";
import type { Mascota } from "@/types/mascota";

async function getClientForPublicRead() {
  if (process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return createServiceRoleClient();
  }
  return createClient();
}

const BUCKET = "mascotas";

function mapRow(
  supabase: Awaited<ReturnType<typeof createClient>>,
  row: {
    id: string;
    nombre: string;
    especie: string;
    raza: string | null;
    edad: number | null;
    sexo: string | null;
    notas: string | null;
    imagen_path: string | null;
  }
): Mascota {
  return {
    id: row.id,
    nombre: row.nombre,
    especie: row.especie,
    raza: row.raza ?? undefined,
    edad: row.edad ?? undefined,
    sexo:
      row.sexo === "macho" || row.sexo === "hembra"
        ? row.sexo
        : undefined,
    notas: row.notas ?? undefined,
    imagenUrl: row.imagen_path
      ? supabase.storage.from(BUCKET).getPublicUrl(row.imagen_path).data.publicUrl
      : undefined,
  };
}

/**
 * Todas las mascotas (feed público).
 * Con `SUPABASE_SERVICE_ROLE_KEY` en el servidor se lee sin depender de políticas RLS.
 * Sin esa variable, hace falta la política `mascotas_select_public` (ver migración 002).
 */
export async function getTodasLasMascotas(): Promise<Mascota[]> {
  const supabase = await getClientForPublicRead();
  const { data, error } = await supabase
    .from("mascotas")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    if (process.env.NODE_ENV === "development") {
      console.warn("[getTodasLasMascotas]", error.message);
    }
    return [];
  }
  if (!data) return [];

  return data.map((row) => mapRow(supabase, row));
}

export async function getMascotasForCurrentUser(): Promise<Mascota[]> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return [];

  const { data, error } = await supabase
    .from("mascotas")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error || !data) return [];

  return data.map((row) => mapRow(supabase, row));
}

/** Detalle público por id (cualquiera puede ver la ficha). */
export async function getMascotaById(id: string): Promise<Mascota | null> {
  const supabase = await getClientForPublicRead();
  const { data: row, error } = await supabase
    .from("mascotas")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    if (process.env.NODE_ENV === "development") {
      console.warn("[getMascotaById]", error.message);
    }
    return null;
  }
  if (!row) return null;

  return mapRow(supabase, row);
}
