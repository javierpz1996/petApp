"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

const BUCKET = "mascotas";
const MAX_BYTES = 5 * 1024 * 1024;

export type CreateMascotaResult = { error: string } | void;

export async function createMascota(
  formData: FormData
): Promise<CreateMascotaResult> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return { error: "Tenés que iniciar sesión." };
  }

  const nombre = String(formData.get("nombre") ?? "").trim();
  const especie = String(formData.get("especie") ?? "").trim();
  const raza = String(formData.get("raza") ?? "").trim() || null;
  const edadRaw = String(formData.get("edad") ?? "").trim();
  const edad = edadRaw ? parseInt(edadRaw, 10) : null;
  const sexo = String(formData.get("sexo") ?? "").trim();
  const notas = String(formData.get("notas") ?? "").trim() || null;
  const file = formData.get("imagen") as File | null;

  if (!nombre || !especie) {
    return { error: "Nombre y especie son obligatorios." };
  }

  if (!file || file.size === 0) {
    return { error: "Subí una foto de la mascota." };
  }

  if (file.size > MAX_BYTES) {
    return { error: "La imagen no puede superar 5 MB." };
  }

  if (!file.type.startsWith("image/")) {
    return { error: "El archivo tiene que ser una imagen." };
  }

  const ext = file.name.split(".").pop()?.toLowerCase();
  const safeExt =
    ext && ["jpg", "jpeg", "png", "webp", "gif"].includes(ext)
      ? ext === "jpeg"
        ? "jpg"
        : ext
      : "jpg";

  const objectPath = `${user.id}/${crypto.randomUUID()}.${safeExt}`;

  const { error: uploadError } = await supabase.storage
    .from(BUCKET)
    .upload(objectPath, file, {
      contentType: file.type,
      upsert: false,
    });

  if (uploadError) {
    return { error: uploadError.message };
  }

  const { error: insertError } = await supabase.from("mascotas").insert({
    user_id: user.id,
    nombre,
    especie,
    raza,
    edad: Number.isFinite(edad) ? edad : null,
    sexo:
      sexo === "macho" || sexo === "hembra"
        ? sexo
        : null,
    notas,
    imagen_path: objectPath,
  });

  if (insertError) {
    await supabase.storage.from(BUCKET).remove([objectPath]);
    return { error: insertError.message };
  }

  revalidatePath("/");
  revalidatePath("/pets");
  revalidatePath("/perfil");
  revalidatePath("/pets/nueva");
  redirect("/perfil");
}
