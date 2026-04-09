import Link from "next/link";
import { MascotaCard } from "@/components/features/pets/mascota-card";
import { createClient } from "@/lib/supabase/server";
import { getMascotasForCurrentUser } from "@/lib/supabase/mascotas";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Mi perfil · PetApp",
};

export default async function PerfilPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return (
      <div className="mx-auto flex w-full max-w-lg flex-col gap-6 px-6 py-12 sm:px-10">
        <h1 className="text-2xl font-semibold text-foreground">Tu perfil</h1>
        <p className="text-muted-foreground">
          Iniciá sesión para ver tu cuenta y las mascotas que fuiste subiendo.
        </p>
        <Button asChild>
          <Link href="/login?next=/perfil">Iniciar sesión</Link>
        </Button>
      </div>
    );
  }

  const mascotas = await getMascotasForCurrentUser();

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 py-10 sm:px-10">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Mi perfil</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Acá se guardan las mascotas que cargás con tu cuenta.
        </p>
        <p className="mt-2 text-sm text-foreground">
          <span className="text-muted-foreground">Email: </span>
          {user.email}
        </p>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-lg font-medium text-foreground">
          Mascotas en mi perfil ({mascotas.length})
        </h2>
        <Button asChild>
          <Link href="/pets/nueva">Agregar mascota</Link>
        </Button>
      </div>

      {mascotas.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border bg-muted/20 px-6 py-12 text-center">
          <p className="text-muted-foreground">
            Todavía no subiste ninguna mascota. Van a aparecer acá cuando las
            agregues.
          </p>
          <Button className="mt-4" asChild>
            <Link href="/pets/nueva">Subir la primera</Link>
          </Button>
        </div>
      ) : (
        <ul className="grid list-none grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {mascotas.map((m) => (
            <li key={m.id} className="flex min-h-0 w-full flex-col">
              <MascotaCard mascota={m} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
