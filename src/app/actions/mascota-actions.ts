"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

const BUCKET = "mascotas";
const MAX_BYTES = 5 * 1024 * 1024;

export type CreateMascotaResult = { error: string } | void;

const DESC_MAX = 280;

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
  const descripcion = String(formData.get("descripcion") ?? "").trim();

  if (!nombre || !especie) {
    return { error: "Nombre y tipo son obligatorios." };
  }

  if (!descripcion) {
    return { error: "Agregá una descripción breve para la tarjeta." };
  }

  if (descripcion.length > DESC_MAX) {
    return { error: `La descripción no puede superar ${DESC_MAX} caracteres.` };
  }

  const file = formData.get("imagen") as File | null;
  let objectPath: string | null = null;

  if (file && file.size > 0) {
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
    objectPath = `${user.id}/${crypto.randomUUID()}.${safeExt}`;
    const { error: uploadError } = await supabase.storage
      .from(BUCKET)
      .upload(objectPath, file, {
        contentType: file.type,
        upsert: false,
      });
    if (uploadError) {
      return { error: uploadError.message };
    }
  }

  const { error: insertError } = await supabase.from("mascotas").insert({
    user_id: user.id,
    nombre,
    especie,
    raza: null,
    edad: null,
    sexo: null,
    notas: descripcion,
    imagen_path: objectPath,
  });

  if (insertError) {
    if (objectPath) {
      await supabase.storage.from(BUCKET).remove([objectPath]);
    }
    return { error: insertError.message };
  }

  revalidatePath("/");
  revalidatePath("/pets");
  revalidatePath("/perfil");
  revalidatePath("/pets/nueva");
  redirect("/perfil");
}
