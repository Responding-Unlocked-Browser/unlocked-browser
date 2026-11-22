-- SuperVM core tables. All access goes through the server with the service role key;
-- RLS is on with no public policies, so the anon key can read/write nothing.

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id text,                         -- Clerk user id (null for guest checkout)
  email text,
  plan text not null check (plan in ('day', 'week')),
  qty int not null check (qty > 0),
  days int not null check (days > 0),
  amount_cents int not null check (amount_cents >= 0),
  student boolean not null default false,
  stripe_session_id text unique,
  status text not null default 'pending' check (status in ('pending', 'paid', 'canceled')),
  shipping jsonb,
  created_at timestamptz not null default now(),
  paid_at timestamptz
);
create index if not exists orders_user_id_idx on public.orders (user_id);

create table if not exists public.keys (
  id text primary key,                  -- e.g. SVM-4F2A-91C7
  user_id text,
  order_id uuid references public.orders (id) on delete set null,
  days int not null check (days > 0),
  status text not null default 'preparing'
    check (status in ('preparing', 'shipped', 'delivered', 'paired', 'locked')),
  paired_device text,                   -- set by the backend on first plug-in
  created_at timestamptz not null default now()
);
create index if not exists keys_user_id_idx on public.keys (user_id);

create table if not exists public.student_verifications (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  token_hash text not null unique,      -- sha256 of the emailed token; the token itself is never stored
  expires_at timestamptz not null,
  verified_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists student_verifications_email_idx on public.student_verifications (lower(email));

alter table public.orders enable row level security;
alter table public.keys enable row level security;
alter table public.student_verifications enable row level security;
