"use client";

import { useState } from "react";
import Link from "next/link";
import { createMascota } from "@/app/actions/mascota-actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function NuevaMascotaForm() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const form = e.currentTarget;
    const fd = new FormData(form);
    try {
      const result = await createMascota(fd);
      if (result?.error) setError(result.error);
    } catch {
      /* redirect() del server action */
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto flex w-full max-w-md flex-col gap-4 rounded-none border border-border bg-card p-6 ring-1 ring-foreground/10"
    >
      <div className="space-y-1">
        <h1 className="text-xl font-semibold text-foreground">Nueva mascota</h1>
        <p className="text-sm text-muted-foreground">
          Los datos y la foto solo los ves vos en tu cuenta.
        </p>
      </div>

      <div className="space-y-2">
        <label htmlFor="nombre" className="text-sm font-medium text-foreground">
          Nombre
        </label>
        <Input id="nombre" name="nombre" required placeholder="Ej. Luna" />
      </div>

      <div className="space-y-2">
        <label htmlFor="especie" className="text-sm font-medium text-foreground">
          Especie
        </label>
        <Input id="especie" name="especie" required placeholder="Perro, Gato…" />
      </div>

      <div className="space-y-2">
        <label htmlFor="raza" className="text-sm font-medium text-foreground">
          Raza (opcional)
        </label>
        <Input id="raza" name="raza" placeholder="Ej. Mestizo" />
      </div>

      <div className="space-y-2">
        <label htmlFor="edad" className="text-sm font-medium text-foreground">
          Edad en años (opcional)
        </label>
        <Input
          id="edad"
          name="edad"
          type="number"
          min={0}
          max={40}
          placeholder="3"
        />
      </div>

      <div className="space-y-2">
        <span className="text-sm font-medium text-foreground">Sexo (opcional)</span>
        <div className="flex gap-4 text-sm">
          <label className="flex items-center gap-2">
            <input type="radio" name="sexo" value="hembra" className="accent-primary" />
            Hembra
          </label>
          <label className="flex items-center gap-2">
            <input type="radio" name="sexo" value="macho" className="accent-primary" />
            Macho
          </label>
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="notas" className="text-sm font-medium text-foreground">
          Notas (opcional)
        </label>
        <textarea
          id="notas"
          name="notas"
          rows={3}
          className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          placeholder="Cuidados, alergias…"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="imagen" className="text-sm font-medium text-foreground">
          Foto
        </label>
        <Input
          id="imagen"
          name="imagen"
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          required
          className="cursor-pointer file:mr-3 file:rounded-md file:border-0 file:bg-secondary file:px-3 file:py-1.5 file:text-sm file:font-medium"
        />
        <p className="text-xs text-muted-foreground">JPG, PNG, WebP o GIF. Máx. 5 MB.</p>
      </div>

      {error ? (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : null}

      <div className="flex flex-col gap-2 sm:flex-row">
        <Button type="submit" className="flex-1" disabled={loading}>
          {loading ? "Guardando…" : "Guardar mascota"}
        </Button>
        <Button type="button" variant="outline" className="flex-1" asChild>
          <Link href="/">Cancelar</Link>
        </Button>
      </div>
    </form>
  );
}
