import Link from "next/link";
import { MessageSquarePlus } from "lucide-react";
import { CardImage } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { Mascota } from "@/types";
import { MascotaDetalleSocial } from "@/components/features/pets/mascota-detalle-social";

function descripcionMascota(mascota: Mascota) {
  const desc = mascota.notas?.trim();
  if (desc) return desc;
  const resumen = [
    mascota.especie,
    mascota.raza,
    mascota.edad != null ? `${mascota.edad} años` : null,
    mascota.sexo,
  ]
    .filter(Boolean)
    .join(" · ");
  return resumen;
}

function imagenMascota(mascota: Mascota) {
  return (
    mascota.imagenUrl ??
    `https://avatar.vercel.sh/${encodeURIComponent(mascota.nombre)}`
  );
}

type MascotaCardProps = {
  mascota: Mascota;
  variant?: "list" | "detail";
};

export function MascotaCard({ mascota, variant = "list" }: MascotaCardProps) {
  const isDetail = variant === "detail";

  return (
    <div className="flex h-full min-h-0 w-full flex-col">
      <CardImage
        imageSrc={imagenMascota(mascota)}
        imageAlt={`Foto de ${mascota.nombre}`}
        badgeText={mascota.especie}
        title={mascota.nombre}
        description={descripcionMascota(mascota)}
        clampDescription={!isDetail}
        footer={
          isDetail ? (
            <MascotaDetalleSocial mascotaId={mascota.id} />
          ) : (
            <div className="flex w-full flex-col">
              <MascotaDetalleSocial
                mascotaId={mascota.id}
                showComments={false}
                compact
              />
              <div className="mt-0.5 flex w-full flex-col gap-2">
                <Button variant="outline" className="w-full shrink-0" asChild>
                  <Link href={`/pets/${mascota.id}#comentarios`}>
                    <MessageSquarePlus className="size-4" aria-hidden />
                    Comentar
                  </Link>
                </Button>
              </div>
            </div>
          )
        }
      />
    </div>
  );
}
