import type { Metadata } from "next";
import { Geist, Geist_Mono, Figtree } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import "./globals.css";
import { cn } from "@/lib/utils";

const figtree = Figtree({subsets:['latin'],variable:'--font-sans'});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PetApp",
  description: "App para el cuidado de mascotas",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={cn("h-full", "antialiased", geistSans.variable, geistMono.variable, "font-sans", figtree.variable)}
    >
      <body className="flex min-h-full flex-col bg-zinc-50 dark:bg-black">
        <Navbar>{children}</Navbar>
        <footer className="mt-auto border-t border-zinc-200 bg-zinc-50/80 dark:border-zinc-800 dark:bg-zinc-950/50">
          <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
            <p className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
              PetApp
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Cuidamos de tus mascotas con herramientas sencillas y claras.
            </p>
          </div>

          <div className="border-t border-zinc-200/80 dark:border-zinc-800/80">
            <div className="mx-auto max-w-5xl px-4 py-4 sm:px-6">
              <p className="text-center text-xs text-zinc-500 dark:text-zinc-500">
                © {new Date().getFullYear()} PetApp. Todos los derechos reservados.
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
