-- Create profiles table
create table public.profiles (
  id uuid references auth.users on delete cascade not null primary key,
  email text,
  full_name text,
  phone text,
  role text check (role in ('admin', 'customer')) default 'customer',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table public.profiles enable row level security;

create policy "Public profiles are viewable by everyone."
  on profiles for select
  using ( true );

create policy "Users can insert their own profile."
  on profiles for insert
  with check ( auth.uid() = id );

create policy "Users can update own profile."
  on profiles for update
  using ( auth.uid() = id );

-- Create templates table
create table public.templates (
  id uuid default gen_random_uuid() primary key,
  code text unique not null,
  name text not null,
  description text,
  thumbnail_url text,
  price numeric default 0,
  is_active boolean default true,
  config_schema jsonb,
  component_path text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table public.templates enable row level security;

create policy "Templates are viewable by everyone."
  on templates for select
  using ( true );

create policy "Only admins can insert templates."
  on templates for insert
  with check ( exists ( select 1 from profiles where id = auth.uid() and role = 'admin' ) );

create policy "Only admins can update templates."
  on templates for update
  using ( exists ( select 1 from profiles where id = auth.uid() and role = 'admin' ) );

-- Create orders table
create table public.orders (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) not null,
  template_id uuid references public.templates(id) not null,
  status text check (status in ('pending', 'paid', 'approved', 'rejected')) default 'pending',
  total_amount numeric not null,
  payment_method text,
  payment_proof_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table public.orders enable row level security;

create policy "Users can view their own orders."
  on orders for select
  using ( auth.uid() = user_id );

create policy "Admins can view all orders."
  on orders for select
  using ( exists ( select 1 from profiles where id = auth.uid() and role = 'admin' ) );

create policy "Users can create orders."
  on orders for insert
  with check ( auth.uid() = user_id );

create policy "Admins can update orders."
  on orders for update
  using ( exists ( select 1 from profiles where id = auth.uid() and role = 'admin' ) );

-- Create wedding_websites table
create table public.wedding_websites (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) not null,
  order_id uuid references public.orders(id) not null,
  subdomain text unique not null,
  custom_domain text,
  page_title text,
  data jsonb,
  is_published boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table public.wedding_websites enable row level security;

create policy "Public websites are viewable by everyone."
  on wedding_websites for select
  using ( is_published = true );

create policy "Users can view their own websites."
  on wedding_websites for select
  using ( auth.uid() = user_id );

create policy "Users can update their own websites."
  on wedding_websites for update
  using ( auth.uid() = user_id );

-- Function to handle new user signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name, role)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name', 'customer');
  return new;
end;
$$ language plpgsql security definer;

-- Trigger for new user signup
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
