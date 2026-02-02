-- Create Products Table
create table products (
  id text primary key,
  name text not null,
  category text,
  price numeric not null,
  barcode text unique,
  image text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create Batches Table
create table batches (
  id text primary key,
  product_id text references products(id),
  batch_number text not null,
  quantity integer not null default 0,
  expiry_date date,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create Sales Table
create table sales (
  id text primary key,
  total numeric not null,
  items jsonb, -- Storing cart items as JSON for simplicity in this demo
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security (Optional, but good practice)
alter table products enable row level security;
alter table batches enable row level security;
alter table sales enable row level security;

-- Create policies to allow public access (Since we are in a demo mode without auth)
-- IN REAL PRODUCTION: You would restrict this to authenticated users only
create policy "Public Products Access" on products for all using (true);
create policy "Public Batches Access" on batches for all using (true);
create policy "Public Sales Access" on sales for all using (true);
