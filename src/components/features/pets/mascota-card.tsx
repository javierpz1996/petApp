import { CardImage } from "@/components/ui/card";
import type { Mascota } from "@/types";

function descripcionMascota(mascota: Mascota) {
  const resumen = [
    mascota.especie,
    mascota.raza,
    mascota.edad != null ? `${mascota.edad} años` : null,
    mascota.sexo,
  ]
    .filter(Boolean)
    .join(" · ");
  return mascota.notas ? `${resumen}. ${mascota.notas}` : resumen;
}

function imagenMascota(mascota: Mascota) {
  return (
    mascota.imagenUrl ??
    `https://avatar.vercel.sh/${encodeURIComponent(mascota.nombre)}`
  );
}

type MascotaCardProps = {
  mascota: Mascota;
};

export function MascotaCard({ mascota }: MascotaCardProps) {
  return (
    <div className="flex h-full min-h-0 w-full flex-col">
    <CardImage
      imageSrc={imagenMascota(mascota)}
      imageAlt={`Foto de ${mascota.nombre}`}
      badgeText={mascota.especie}
      title={mascota.nombre}
      description={descripcionMascota(mascota)}
      actionLabel="Ver mascota"
      actionHref={`/pets/${mascota.id}`}
    />
    </div>
  );
}
