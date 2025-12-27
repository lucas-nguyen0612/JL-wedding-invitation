-- Create rsvps table
create table public.rsvps (
  id uuid default gen_random_uuid() primary key,
  website_id uuid references public.wedding_websites(id) on delete cascade not null,
  full_name text not null,
  phone text,
  number_of_guests integer default 1,
  attending boolean default true,
  message text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS for rsvps
alter table public.rsvps enable row level security;

create policy "Anyone can insert rsvps for a website."
  on rsvps for insert
  with check ( true );

create policy "Website owners can view rsvps for their website."
  on rsvps for select
  using ( exists (
    select 1 from public.wedding_websites
    where id = rsvps.website_id and user_id = auth.uid()
  ) );

-- Create guestbook_entries table
create table public.guestbook_entries (
  id uuid default gen_random_uuid() primary key,
  website_id uuid references public.wedding_websites(id) on delete cascade not null,
  name text not null,
  message text not null,
  is_approved boolean default true, -- Default to true for now, can be changed to false for moderation
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS for guestbook_entries
alter table public.guestbook_entries enable row level security;

create policy "Anyone can view approved guestbook entries."
  on guestbook_entries for select
  using ( is_approved = true );

create policy "Anyone can insert guestbook entries."
  on guestbook_entries for insert
  with check ( true );

create policy "Website owners can moderate guestbook entries."
  on guestbook_entries for update
  using ( exists (
    select 1 from public.wedding_websites
    where id = guestbook_entries.website_id and user_id = auth.uid()
  ) );
