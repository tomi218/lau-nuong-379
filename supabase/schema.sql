-- Chạy script này trong Supabase SQL Editor để kích hoạt lưu trữ Cloud (0 đồng)
-- cho website Lẩu Nướng 379 (món ăn + thư viện ảnh + bucket upload ảnh).

create table if not exists public.dishes (
  id text primary key,
  name text not null,
  category text not null check (category in ('nuong', 'lau', 'combo', 'douong')),
  price text not null,
  description text not null default '',
  image_url text not null,
  badge text,
  available boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.gallery_photos (
  id text primary key,
  title text not null,
  category text not null check (category in ('Món ăn', 'Không gian')),
  image_url text not null,
  created_at timestamptz not null default now()
);

-- Bật quyền đọc/ghi cho bản khởi đầu nhanh (có thể siết chặt bằng Supabase Auth sau)
alter table public.dishes enable row level security;
alter table public.gallery_photos enable row level security;

create policy "Allow public read dishes" on public.dishes for select using (true);
create policy "Allow public write dishes" on public.dishes for all using (true) with check (true);

create policy "Allow public read gallery" on public.gallery_photos for select using (true);
create policy "Allow public write gallery" on public.gallery_photos for all using (true) with check (true);

-- Tạo Storage Bucket public cho ảnh tải lên
insert into storage.buckets (id, name, public)
values ('restaurant-images', 'restaurant-images', true)
on conflict (id) do nothing;

create policy "Public read restaurant images"
on storage.objects for select
using (bucket_id = 'restaurant-images');

create policy "Public upload restaurant images"
on storage.objects for insert
with check (bucket_id = 'restaurant-images');
