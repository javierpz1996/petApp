import { redirect } from "next/navigation";
import { NuevaMascotaForm } from "@/components/features/pets/nueva-mascota-form";
import { createClient } from "@/lib/supabase/server";

export const metadata = {
  title: "Nueva mascota · PetApp",
};

export default async function NuevaMascotaPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect(`/login?next=${encodeURIComponent("/pets/nueva")}`);
  }

  return (
    <div className="flex flex-1 flex-col px-6 py-10 sm:px-10">
      <NuevaMascotaForm />
    </div>
  );
}
