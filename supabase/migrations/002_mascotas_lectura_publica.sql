-- Permite que cualquier visitante (anon) y usuarios logueados vean todas las filas de mascotas.
-- Las políticas de INSERT/UPDATE/DELETE siguen limitadas al dueño.
-- Ejecutá esto en Supabase → SQL Editor si ya aplicaste 001.

create policy "mascotas_select_public" on public.mascotas
  for select
  to anon, authenticated
  using (true);
