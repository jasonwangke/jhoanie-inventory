-- Jalankan file ini di Supabase > SQL Editor > Run

create table if not exists items (
  id bigint generated always as identity primary key,
  name text not null,
  category text,
  unit text default 'pcs',
  stock numeric default 0,
  min_stock numeric default 0,
  warehouse text,
  created_at timestamp with time zone default now()
);

create table if not exists transactions (
  id bigint generated always as identity primary key,
  item_id bigint references items(id) on delete set null,
  type text not null check (type in ('Masuk', 'Keluar')),
  qty numeric not null,
  pic text,
  note text,
  created_at timestamp with time zone default now()
);

-- Untuk tahap awal agar aplikasi langsung jalan.
-- Nanti kalau sudah stabil, bisa dibuat login dan policy lebih aman.
alter table items disable row level security;
alter table transactions disable row level security;

insert into items (name, category, unit, stock, min_stock, warehouse)
values
('Beras', 'Dapur', 'kg', 50, 20, 'Gudang Resto'),
('Tissue Toilet', 'Hotel', 'pack', 12, 15, 'Gudang Hotel'),
('Air Mineral 600ml', 'Hotel', 'dus', 30, 10, 'Gudang Hotel'),
('Ayam', 'Dapur', 'kg', 18, 10, 'Gudang Resto')
on conflict do nothing;
