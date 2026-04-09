import Link from "next/link";
import { MascotaCard } from "@/components/features/pets/mascota-card";
import { createClient } from "@/lib/supabase/server";
import { getTodasLasMascotas } from "@/lib/supabase/mascotas";
import { Button } from "@/components/ui/button";

export default async function DashboardHomePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const mascotas = await getTodasLasMascotas();

  return (
    <div className="flex flex-1 flex-col">
      <section className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-8 px-6 py-12 sm:px-10 sm:py-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              PetApp
            </h1>
            <p className="mt-2 max-w-lg text-lg leading-relaxed text-muted-foreground">
              {user
                ? "Acá ves las mascotas que compartió la comunidad. Las tuyas también aparecen en tu perfil."
                : "Todas las mascotas publicadas se muestran abajo. Para subir la tuya, iniciá sesión."}
            </p>
          </div>
          {user ? (
            <Button className="shrink-0 self-start sm:self-auto" asChild>
              <Link href="/pets/nueva">Agregar mascota</Link>
            </Button>
          ) : (
            <Button className="shrink-0 self-start sm:self-auto" asChild>
              <Link href="/login">Iniciar sesión</Link>
            </Button>
          )}
        </div>

        <div>
          <h2 className="text-lg font-medium text-foreground">Mascotas</h2>
          {mascotas.length === 0 ? (
            <div className="mt-6 rounded-lg border border-dashed border-border bg-muted/20 px-6 py-12 text-center">
              <p className="text-muted-foreground">
                Todavía no hay mascotas publicadas.
                {user ? (
                  <>
                    {" "}
                    <Link
                      href="/pets/nueva"
                      className="font-medium text-foreground underline"
                    >
                      Subí la primera
                    </Link>
                    .
                  </>
                ) : (
                  <>
                    {" "}
                    <Link
                      href="/login?next=/pets/nueva"
                      className="font-medium text-foreground underline"
                    >
                      Iniciá sesión
                    </Link>{" "}
                    para agregar una.
                  </>
                )}
              </p>
            </div>
          ) : (
            <ul className="mt-4 grid list-none grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {mascotas.map((m) => (
                <li key={m.id} className="flex min-h-0 w-full flex-col">
                  <MascotaCard mascota={m} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
