import Link from "next/link";

const navItems = [
  { href: "/", label: "Inicio" },
  { href: "/pets", label: "Mascotas" },
  { href: "/paseos", label: "Paseos" },
  { href: "/perfil", label: "Perfil" },
];

export function Navbar({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="shrink-0 border-b border-zinc-200/80 bg-white/90 backdrop-blur-md dark:border-zinc-800/80 dark:bg-black/90">
        <div className="mx-auto flex max-w-5xl items-center px-4 py-3 sm:px-6">
          <Link
            href="/"
            className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
          >
            PetApp
          </Link>
        </div>
      </header>

      <div className="flex min-h-0 flex-1 flex-col md:flex-row">
        <aside className="hidden w-56 shrink-0 border-r border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950 md:block">
          <div className="flex h-full flex-col gap-1 p-4">
            <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Menú
            </p>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </aside>

        <div className="flex min-h-0 min-w-0 flex-1 flex-col">
          <div className="border-b border-zinc-200 bg-white px-4 py-3 dark:border-zinc-800 dark:bg-zinc-950 md:hidden">
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
              Panel
            </p>
          </div>
          <main className="flex-1 overflow-auto">{children}</main>
        </div>
      </div>
    </>
  );
}
