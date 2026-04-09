import { mascotas } from "@/lib/mascotas";
import type { Mascota } from "@/types";

function MascotaCard({ mascota }: { mascota: Mascota }) {
  return (
    <article className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
      <h2 className="font-semibold text-zinc-900 dark:text-zinc-50">
        {mascota.nombre}
      </h2>
      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
        {mascota.especie}
        {mascota.raza ? ` · ${mascota.raza}` : null}
        {mascota.edad != null ? ` · ${mascota.edad} años` : null}
        {mascota.sexo ? ` · ${mascota.sexo}` : null}
      </p>
      {mascota.notas ? (
        <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-500">
          {mascota.notas}
        </p>
      ) : null}
    </article>
  );
}

export default function DashboardHomePage() {
  return (
    <div className="flex flex-1 flex-col">
      <section className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8 px-6 py-12 sm:px-10 sm:py-20">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
            PetApp
          </h1>
          <p className="mt-2 max-w-lg text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            Tu espacio para gestionar el cuidado de tus mascotas.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-medium text-zinc-900 dark:text-zinc-50">
            Mascotas de ejemplo
          </h2>
          <ul className="mt-4 flex flex-col gap-3">
            {mascotas.map((m) => (
              <li key={m.id}>
                <MascotaCard mascota={m} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
