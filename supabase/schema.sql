-- Create a table for public profiles
create table profiles (
  id uuid references auth.users not null primary key,
  updated_at timestamp with time zone,
  username text unique,
  full_name text,
  avatar_url text,
  gender text,
  website text,

  constraint username_length check (char_length(username) >= 3)
);

-- Set up Row Level Security!
alter table profiles enable row level security;

create policy "Public profiles are viewable by everyone." on profiles
  for select using (true);

create policy "Users can insert their own profile." on profiles
  for insert with check (auth.uid() = id);

create policy "Users can update own profile." on profiles
  for update using (auth.uid() = id);

-- Create a table for products
create table products (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  brand text not null,
  price numeric not null,
  rating numeric,
  reviews_count integer,
  image text not null,
  category text not null,
  is_3d_ready boolean default false,
  target_gender text check (target_gender in ('Female', 'Male', 'Unisex')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table products enable row level security;

create policy "Products are viewable by everyone." on products
  for select using (true);

-- Create a table for body profiles (measurements)
create table body_profiles (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users(id) not null,
  name text,
  height_cm numeric,
  weight_kg numeric,
  chest_cm numeric,
  waist_cm numeric,
  hips_cm numeric,
  inseam_cm numeric,
  body_shape text,
  avatar_url text,
  is_default boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table body_profiles enable row level security;

create policy "Users can view own body profiles." on body_profiles
  for select using (auth.uid() = user_id);

create policy "Users can insert own body profiles." on body_profiles
  for insert with check (auth.uid() = user_id);

create policy "Users can update own body profiles." on body_profiles
  for update using (auth.uid() = user_id);

create policy "Users can delete own body profiles." on body_profiles
  for delete using (auth.uid() = user_id);

-- Create a table for cart items (closet/outfit builder)
create table cart_items (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users(id) not null,
  product_id uuid references products(id) not null,
  quantity integer default 1,
  added_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table cart_items enable row level security;

create policy "Users can view own cart items." on cart_items
  for select using (auth.uid() = user_id);

create policy "Users can insert own cart items." on cart_items
  for insert with check (auth.uid() = user_id);

create policy "Users can update own cart items." on cart_items
  for update using (auth.uid() = user_id);

create policy "Users can delete own cart items." on cart_items
  for delete using (auth.uid() = user_id);

-- Create a table for orders
create table orders (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users(id) not null,
  total_amount numeric not null,
  status text default 'pending',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table orders enable row level security;

create policy "Users can view own orders." on orders
  for select using (auth.uid() = user_id);

create policy "Users can insert own orders." on orders
  for insert with check (auth.uid() = user_id);

-- Function to handle new user creation
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'avatar_url');
  return new;
end;
$$ language plpgsql security definer;

-- Trigger to automatically create profile on signup
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

--
-- SEED DATA
--

-- 1. Products (Insert only if empty to avoid duplicates on re-runs)
INSERT INTO products (name, brand, price, rating, reviews_count, image, category, is_3d_ready, target_gender)
SELECT 'Silk Blouse', 'ZARA', 89.99, 4.5, 120, 'https://lh3.googleusercontent.com/aida-public/AB6AXuBIbnPjjp4NGljf35zk4R1QrqXgAmUQpNCMaQODC9tH_W5j-mQ111oIXHn1NLn_yBxAoCOgYfPv0_HbexE377A3SLAUux34yTOZTOIlTSdli2QmGBkBHB7jCcTz0A_73yXq2Tbz_bfvuACWLu8zDYwHaPP8WI9H3BF0gT0-aj9LDUmPuzwJz9zPCkdHVo9OTWdNFN3SDiU4KaWo28251SjkCpaqmzE7VinN43xeLMG9JJrbZ83jdaQqjWu9R99jq-Lxq9dtzRIFNv0', 'Tops', true, 'Female'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Silk Blouse');

INSERT INTO products (name, brand, price, rating, reviews_count, image, category, is_3d_ready, target_gender)
SELECT 'Floral Summer Dress', 'H&M', 59.99, 4.8, 85, 'https://lh3.googleusercontent.com/aida-public/AB6AXuDOu43LWPl-NMWEvsriJEb0uYpeUv9noLLt0vH1rX0FTSSTUrX6xQosBwyq0ZTkFwBTGiTMJj_jljPJiWQaMxNoGHHpUUrJcG5vIwrD49dVI2L0scfVr6qgN9e_b9VmqOUZNhIk6UUu2dF5lW5Bsl1pGuTN-X9hydeO5iDo3J0HhOAzpWwUvRhxu2-zurqpJNPfILTR-eXCqdllYwfzfgGma4bK-ROpwIvU9uaSKLVC9D9lH7qGhUuNzo5fXDO1XH2I3sUbrmc3Zl0', 'Dresses', true, 'Female'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Floral Summer Dress');

INSERT INTO products (name, brand, price, rating, reviews_count, image, category, is_3d_ready, target_gender)
SELECT 'Classic Denim Jacket', 'Levi''s', 129.50, 4.7, 210, 'https://images.unsplash.com/photo-1523205771623-e0faa4d2813d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80', 'Outerwear', false, 'Unisex'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Classic Denim Jacket');

INSERT INTO products (name, brand, price, rating, reviews_count, image, category, is_3d_ready, target_gender)
SELECT 'Slim Fit Chinos', 'Uniqlo', 49.90, 4.6, 150, 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80', 'Pants', true, 'Male'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Slim Fit Chinos');

INSERT INTO products (name, brand, price, rating, reviews_count, image, category, is_3d_ready, target_gender)
SELECT 'Leather Biker Jacket', 'AllSaints', 450.00, 4.9, 45, 'https://images.unsplash.com/photo-1551028919-ac7fa7d4d4aa?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80', 'Outerwear', true, 'Female'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Leather Biker Jacket');

INSERT INTO products (name, brand, price, rating, reviews_count, image, category, is_3d_ready, target_gender)
SELECT 'Running Sneakers', 'Nike', 119.99, 4.8, 300, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80', 'Shoes', true, 'Unisex'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Running Sneakers');


-- 2. Body Profiles (Mock data for the first user found in auth.users)
-- Only inserts if at least one user exists.
INSERT INTO body_profiles (user_id, name, height_cm, weight_kg, chest_cm, waist_cm, hips_cm, inseam_cm, body_shape, is_default)
SELECT id, 'Model Fit', 175, 65, 92, 72, 98, 82, 'Hourglass', true
FROM auth.users
ORDER BY created_at DESC
LIMIT 1;

-- 3. Cart Items (Mock data: Add the first product to the first user's cart)
INSERT INTO cart_items (user_id, product_id, quantity)
SELECT u.id, p.id, 1
FROM auth.users u, products p
WHERE p.name = 'Silk Blouse'
ORDER BY u.created_at DESC
LIMIT 1;

INSERT INTO cart_items (user_id, product_id, quantity)
SELECT u.id, p.id, 2
FROM auth.users u, products p
WHERE p.name = 'Slim Fit Chinos'
ORDER BY u.created_at DESC
LIMIT 1;

-- 4. Orders (Mock data: Create a completed order for the first user)
INSERT INTO orders (user_id, total_amount, status)
SELECT id, 239.98, 'completed'
FROM auth.users
ORDER BY created_at DESC
LIMIT 1;

INSERT INTO orders (user_id, total_amount, status)
SELECT id, 120.50, 'pending'
FROM auth.users
ORDER BY created_at DESC
LIMIT 1;
