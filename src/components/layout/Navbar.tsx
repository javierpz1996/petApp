import Link from "next/link";
import { AuthNav } from "@/components/layout/AuthNav";

const navItems = [
  { href: "/", label: "Inicio" },
  { href: "/pets", label: "Mascotas" },
  { href: "/pets/nueva", label: "Agregar mascota" },
  { href: "/paseos", label: "Paseos" },
  { href: "/perfil", label: "Perfil" },
];

export function Navbar({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="shrink-0 border-b border-border bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link
            href="/"
            className="text-lg font-semibold tracking-tight text-foreground"
          >
            PetApp
          </Link>
          <AuthNav />
        </div>
      </header>

      <div className="flex min-h-0 flex-1 flex-col md:flex-row">
        <aside className="hidden w-56 shrink-0 border-r border-border bg-sidebar text-sidebar-foreground md:block">
          <div className="flex h-full flex-col gap-1 p-4">
            <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Menú
            </p>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-sidebar-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </aside>

        <div className="flex min-h-0 min-w-0 flex-1 flex-col">
          <div className="border-b border-border bg-background px-4 py-3 md:hidden">
            <p className="text-sm font-semibold text-foreground">Panel</p>
          </div>
          <main className="flex-1 overflow-auto">{children}</main>
        </div>
      </div>
    </>
  );
}
