-- Run this in your Supabase SQL Editor

create table if not exists bookings (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  email text not null,
  date_time text not null,
  people integer not null check (people >= 1 and people <= 10),
  special_request text default '',
  created_at timestamptz not null default now()
);

create table if not exists enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  created_at timestamptz not null default now()
);

create table if not exists takeaway_orders (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  email text not null,
  pickup_time text not null,
  order_type text not null default 'pickup' check (order_type in ('pickup', 'delivery')),
  delivery_address text default '',
  order_status text not null default 'RECEIVED' check (order_status in ('RECEIVED', 'PREPARING', 'OUT_FOR_DELIVERY', 'COMPLETED')),
  items jsonb not null,
  total_jpy integer not null check (total_jpy > 0),
  payment_method text not null check (payment_method in ('paypal', 'counter')),
  payment_status text not null check (payment_status in ('PENDING', 'PAID', 'FAILED')),
  paypal_order_id text,
  special_instructions text default '',
  created_at timestamptz not null default now()
);
