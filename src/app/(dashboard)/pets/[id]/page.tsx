import Link from "next/link";
import { notFound } from "next/navigation";
import { getMascotaById } from "@/lib/supabase/mascotas";
import { MascotaCard } from "@/components/features/pets/mascota-card";
import { Button } from "@/components/ui/button";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const m = await getMascotaById(id);
  return {
    title: m ? `${m.nombre} · PetApp` : "Mascota · PetApp",
  };
}

export default async function MascotaDetallePage({ params }: Props) {
  const { id } = await params;
  const mascota = await getMascotaById(id);
  if (!mascota) notFound();

  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-6 px-6 py-10 sm:px-10">
      <Button variant="outline" size="sm" className="w-fit" asChild>
        <Link href="/">← Volver al inicio</Link>
      </Button>
      <MascotaCard mascota={mascota} variant="detail" />
    </div>
  );
}
