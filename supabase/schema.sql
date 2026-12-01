-- Tabla de publicaciones del calendario.
-- Ejecutar en el SQL Editor de Supabase (proyecto nuevo).

create table if not exists publicaciones (
  id           uuid primary key default gen_random_uuid(),
  creada_en    timestamptz not null default now(),
  programada   timestamptz not null,          -- hora exacta en UTC (guardar convertida desde Guatemala)
  red          text not null check (red in ('instagram', 'facebook')),
  tipo         text not null check (tipo in ('imagen', 'video', 'carrusel', 'reel')),
  archivos     text[] not null,               -- rutas dentro del bucket 'piezas'
  caption      text not null default '',
  estado       text not null default 'programada'
               check (estado in ('programada', 'publicando', 'publicada', 'error', 'cancelada')),
  intentos     int not null default 0,
  error        text,
  id_externo   text                           -- id devuelto por Meta al publicar
);

create index if not exists publicaciones_pendientes
  on publicaciones (programada) where estado = 'programada';

-- Bucket público solo para piezas pendientes. Se borran al publicar.
insert into storage.buckets (id, name, public)
values ('piezas', 'piezas', true)
on conflict (id) do nothing;
