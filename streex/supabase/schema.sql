-- ------------------------------------------------------------------
-- Streex — schéma Supabase pour le tableau de bord /admin
-- À exécuter dans : Supabase > SQL Editor > New query
-- ------------------------------------------------------------------

create extension if not exists "pgcrypto";

-- 1. Visites du site ------------------------------------------------
create table if not exists public.page_views (
  id bigint generated always as identity primary key,
  path text not null,
  referrer text,
  device text,
  session_id text,
  created_at timestamptz not null default now()
);
create index if not exists page_views_created_at_idx
  on public.page_views (created_at desc);

-- 2. Messages (formulaire de contact) -------------------------------
create table if not exists public.messages (
  id bigint generated always as identity primary key,
  name text,
  email text,
  company text,
  need text,
  message text,
  status text not null default 'nouveau',
  created_at timestamptz not null default now()
);
create index if not exists messages_created_at_idx
  on public.messages (created_at desc);

-- 3. Newsletter (abonnés) -------------------------------------------
create table if not exists public.subscribers (
  id bigint generated always as identity primary key,
  email text not null unique,
  status text not null default 'actif',
  created_at timestamptz not null default now()
);

-- 4. Section éditable « Un seul endroit pour faire avancer la marque » 
create table if not exists public.home_services (
  id bigint generated always as identity primary key,
  position int not null default 0,
  kicker text,
  title text,
  text text,
  image text,
  href text,
  updated_at timestamptz not null default now()
);

-- 5. Entreprises connectées (comptes clients) -----------------------
create table if not exists public.companies (
  id bigint generated always as identity primary key,
  name text not null,
  contact_name text,
  email text,
  industry text,
  plan text,
  status text not null default 'actif',
  password_hash text,
  activated_at timestamptz,
  created_at timestamptz not null default now()
);

-- Migration des bases existantes : ajoute les colonnes de connexion client.
alter table public.companies add column if not exists password_hash text;
alter table public.companies add column if not exists activated_at timestamptz;

-- Un e-mail unique par compte (les lignes sans e-mail restent autorisées).
create unique index if not exists companies_email_unique_idx
  on public.companies (lower(email)) where email is not null;

-- 6. Financement (entrées / sorties) --------------------------------
create table if not exists public.transactions (
  id bigint generated always as identity primary key,
  label text not null,
  category text,
  type text not null check (type in ('in', 'out')),
  amount numeric(14, 2) not null default 0,
  currency text not null default 'USD',
  occurred_on date not null default current_date,
  note text,
  created_at timestamptz not null default now()
);

-- Sécurité -----------------------------------------------------------
-- Mode « clé publique uniquement » : le tableau de bord s'authentifie avec la
-- clé publishable (rôle anon). On active RLS puis on autorise explicitement le
-- rôle anon en lecture/écriture sur ces tables.
-- ⚠️ Moins sûr : toute personne possédant la clé publique peut lire/écrire ces
-- données. Pour un usage en production, fournissez plutôt
-- SUPABASE_SERVICE_ROLE_KEY dans .env.local et supprimez les politiques ci-dessous.
alter table public.page_views     enable row level security;
alter table public.messages       enable row level security;
alter table public.subscribers    enable row level security;
alter table public.home_services  enable row level security;
alter table public.companies      enable row level security;
alter table public.transactions   enable row level security;

-- Privilèges de table pour le rôle anon
grant select, insert, update, delete on
  public.page_views, public.messages, public.subscribers,
  public.home_services, public.companies, public.transactions
  to anon;

-- Politiques autorisant le rôle anon (accès complet, idempotentes)
drop policy if exists anon_all on public.page_views;
create policy anon_all on public.page_views    for all to anon using (true) with check (true);
drop policy if exists anon_all on public.messages;
create policy anon_all on public.messages      for all to anon using (true) with check (true);
drop policy if exists anon_all on public.subscribers;
create policy anon_all on public.subscribers   for all to anon using (true) with check (true);
drop policy if exists anon_all on public.home_services;
create policy anon_all on public.home_services for all to anon using (true) with check (true);
drop policy if exists anon_all on public.companies;
create policy anon_all on public.companies     for all to anon using (true) with check (true);
drop policy if exists anon_all on public.transactions;
create policy anon_all on public.transactions  for all to anon using (true) with check (true);

-- Données initiales : les 3 cartes de la section d'accueil -----------
insert into public.home_services (position, kicker, title, text, image, href)
select * from (
  values
    (0, 'Communication digitale', 'Une marque claire, sur tous les écrans',
     'Streex conçoit l''image, les mots et les supports qui font reconnaître une entreprise avant même qu''elle se présente.',
     'https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=1600&q=80',
     '/services/communication'),
    (1, 'Marketing', 'De l''attention à la demande qualifiée',
     'Streex relie le message, les canaux et la mesure. Chaque euro média doit ramener une conversation utile.',
     'https://images.unsplash.com/photo-1533750349088-cd871a92f312?auto=format&fit=crop&w=1600&q=80',
     '/services/marketing'),
    (2, 'Intelligence artificielle', 'Des systèmes qui travaillent avec vos équipes',
     'Streex conçoit des agents et des flux utiles, branchés à vos outils, relus par des humains quand il le faut.',
     'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1600&q=80',
     '/services/intelligence-artificielle')
) as v(position, kicker, title, text, image, href)
where not exists (select 1 from public.home_services);

-- Limitation de débit (anti-force brute / anti-abus) -----------------
-- Compteurs partagés utilisés par lib/rate-limit.js via l'API RPC.
-- Adapté au serverless (Vercel) : la limite est globale, pas par instance.
create table if not exists public.rate_limits (
  key        text primary key,
  count      integer not null default 0,
  expires_at timestamptz not null
);

create index if not exists rate_limits_expires_idx on public.rate_limits (expires_at);

-- Aucun accès direct : seule la fonction ci-dessous (SECURITY DEFINER) lit/écrit.
alter table public.rate_limits enable row level security;

-- Incrément atomique : renvoie si la requête est autorisée dans la fenêtre.
create or replace function public.rate_limit_hit(
  p_key text,
  p_limit integer,
  p_window_seconds integer
)
returns table (allowed boolean, remaining integer, retry_after integer)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_count integer;
  v_expires timestamptz;
begin
  insert into public.rate_limits as rl (key, count, expires_at)
  values (p_key, 1, now() + make_interval(secs => p_window_seconds))
  on conflict (key) do update
    set count = case when rl.expires_at <= now() then 1 else rl.count + 1 end,
        expires_at = case when rl.expires_at <= now()
                          then now() + make_interval(secs => p_window_seconds)
                          else rl.expires_at end
  returning rl.count, rl.expires_at into v_count, v_expires;

  allowed := v_count <= p_limit;
  remaining := greatest(p_limit - v_count, 0);
  retry_after := greatest(ceil(extract(epoch from (v_expires - now())))::integer, 1);
  return next;
end;
$$;

-- La fonction doit être exécutable par la clé utilisée côté serveur (anon si
-- service_role n'est pas fourni).
grant execute on function public.rate_limit_hit(text, integer, integer) to anon, authenticated;

-- Recharge du cache de schéma PostgREST -----------------------------
-- Après l'ajout de colonnes / tables, l'API PostgREST conserve un cache de
-- schéma : sans ce rechargement, une requête échoue avec « Could not find the
-- 'password_hash' column ... in the schema cache ». Idempotent : réexécuter
-- ce script est sans risque.
notify pgrst, 'reload schema';

