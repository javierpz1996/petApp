export type Mascota = {
  id: string;
  nombre: string;
  especie: string;
  raza?: string;
  edad?: number;
  sexo?: "macho" | "hembra";
  notas?: string;
};
