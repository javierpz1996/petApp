-- Ejecutá este SQL en Supabase → SQL Editor (o con la CLI de Supabase).
-- Tabla de mascotas por usuario
create table if not exists public.mascotas (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  nombre text not null,
  especie text not null,
  raza text,
  edad integer,
  sexo text check (sexo is null or sexo in ('macho', 'hembra')),
  notas text,
  imagen_path text,
  created_at timestamptz not null default now()
);

create index if not exists mascotas_user_id_idx on public.mascotas (user_id);

alter table public.mascotas enable row level security;

create policy "mascotas_select_own" on public.mascotas for select
  using (auth.uid() = user_id);

create policy "mascotas_insert_own" on public.mascotas for insert
  with check (auth.uid() = user_id);

create policy "mascotas_update_own" on public.mascotas for update
  using (auth.uid() = user_id);

create policy "mascotas_delete_own" on public.mascotas for delete
  using (auth.uid() = user_id);

-- Bucket público para URLs directas de imágenes (5 MB, solo imágenes)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'mascotas',
  'mascotas',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif']::text[]
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- Políticas de Storage: lectura pública del bucket, escritura solo en carpeta = tu user id
create policy "mascotas_storage_select" on storage.objects for select
  using (bucket_id = 'mascotas');

create policy "mascotas_storage_insert_own" on storage.objects for insert to authenticated
  with check (
    bucket_id = 'mascotas'
    and (storage.foldername (name))[1] = auth.uid()::text
  );

create policy "mascotas_storage_update_own" on storage.objects for update to authenticated
  using (
    bucket_id = 'mascotas'
    and (storage.foldername (name))[1] = auth.uid()::text
  );

create policy "mascotas_storage_delete_own" on storage.objects for delete to authenticated
  using (
    bucket_id = 'mascotas'
    and (storage.foldername (name))[1] = auth.uid()::text
  );
