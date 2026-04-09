import { Navbar } from "@/components/layout/Navbar";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Navbar>{children}</Navbar>
      <footer className="mt-auto border-t border-border bg-muted/30">
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
          <p className="text-lg font-semibold text-foreground">PetApp</p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Cuidamos de tus mascotas con herramientas sencillas y claras.
          </p>
        </div>

        <div className="border-t border-border">
          <div className="mx-auto max-w-5xl px-4 py-4 sm:px-6">
            <p className="text-center text-xs text-muted-foreground">
              © {new Date().getFullYear()} PetApp. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
