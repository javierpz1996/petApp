import Link from "next/link";
import { MascotaCard } from "@/components/features/pets/mascota-card";
import { createClient } from "@/lib/supabase/server";
import { getTodasLasMascotas } from "@/lib/supabase/mascotas";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Mascotas · PetApp",
};

export default async function MascotasPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const mascotas = await getTodasLasMascotas();

  return (
    <div className="flex flex-1 flex-col px-6 py-10 sm:px-10">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-foreground">Mascotas</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Listado público de todas las mascotas publicadas en la app.
            </p>
          </div>
          {user ? (
            <Button asChild>
              <Link href="/pets/nueva">Agregar mascota</Link>
            </Button>
          ) : (
            <Button variant="outline" asChild>
              <Link href="/login?next=/pets/nueva">Iniciar sesión para agregar</Link>
            </Button>
          )}
        </div>
        {mascotas.length === 0 ? (
          <p className="text-muted-foreground">
            Todavía no hay mascotas publicadas.
            {user ? (
              <>
                {" "}
                <Link href="/pets/nueva" className="underline underline-offset-4">
                  Agregar la primera
                </Link>
              </>
            ) : (
              <>
                {" "}
                <Link
                  href="/login?next=/pets/nueva"
                  className="underline underline-offset-4"
                >
                  Iniciar sesión
                </Link>{" "}
                para subir una.
              </>
            )}
          </p>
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
    </div>
  );
}
