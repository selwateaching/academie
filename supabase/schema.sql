-- ════════════════════════════════════════════════════════════════════
--  ACADÉMIE SAAS — schéma Supabase
--  À coller dans Supabase > SQL Editor > New query > Run
--  Ré-exécutable sans danger (if not exists / or replace).
-- ════════════════════════════════════════════════════════════════════

-- 1. PALIERS (Débutant / Intermédiaire / Expert) ----------------------
create table if not exists public.levels (
  id          text primary key,                 -- 'debutant' | 'intermediaire' | 'expert' | 'avance'
  position    int  not null,
  title       text not null,
  subtitle    text,
  pitch       text,
  price_eur   int  not null default 0
);

-- 2. LEÇONS -----------------------------------------------------------
create table if not exists public.lessons (
  id          text primary key,                 -- slug, ex. 'python-bases'
  level_id    text not null references public.levels(id) on delete cascade,
  position    int  not null,
  title       text not null,
  minutes     int  not null default 10,
  is_free     boolean not null default false,   -- aperçu gratuit
  summary     text,
  slides      jsonb not null default '[]',      -- scènes de la vidéo-cours [{t, s}]
  code        jsonb not null default '{}',      -- {lang, src}
  exercise    text,
  video_url   text not null default '',         -- YouTube / Vimeo / MP4 ; vide = vidéo animée
  updated_at  timestamptz not null default now()
);
create index if not exists lessons_level_idx on public.lessons(level_id, position);

-- 3. PROFILS (créés automatiquement à l'inscription) ------------------
create table if not exists public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  email       text,
  full_name   text,
  created_at  timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name', ''))
  on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 4. ACHATS (écrits UNIQUEMENT par le webhook Stripe côté serveur) ----
create table if not exists public.purchases (
  id                 bigint generated always as identity primary key,
  user_id            uuid not null references auth.users(id) on delete cascade,
  level_id           text not null check (level_id in ('debutant','intermediaire','expert','avance','pack')),
  stripe_session_id  text unique,
  amount_total       int,                       -- en centimes
  currency           text,
  created_at         timestamptz not null default now(),
  unique (user_id, level_id)
);

-- Mise à jour d'une base déjà créée (ajout du palier « avance ») :
alter table public.purchases drop constraint if exists purchases_level_id_check;
alter table public.purchases add constraint purchases_level_id_check
  check (level_id in ('debutant','intermediaire','expert','avance','pack'));

-- 5. PROGRESSION ------------------------------------------------------
create table if not exists public.progress (
  user_id      uuid not null references auth.users(id) on delete cascade,
  lesson_id    text not null references public.lessons(id) on delete cascade,
  completed_at timestamptz not null default now(),
  primary key (user_id, lesson_id)
);

-- ════════════════════════ SÉCURITÉ : ROW LEVEL SECURITY ══════════════
alter table public.levels    enable row level security;
alter table public.lessons   enable row level security;
alter table public.profiles  enable row level security;
alter table public.purchases enable row level security;
alter table public.progress  enable row level security;

-- Paliers : catalogue public
drop policy if exists "levels lisibles" on public.levels;
create policy "levels lisibles" on public.levels for select to anon, authenticated using (true);

-- Leçons : AUCUNE policy => seul le serveur (clé service_role) les lit,
-- après avoir vérifié l'achat. Le contenu payant ne fuit jamais via la clé anon.

-- Profils : chacun le sien
drop policy if exists "mon profil" on public.profiles;
create policy "mon profil" on public.profiles for select to authenticated using (auth.uid() = id);
drop policy if exists "modifier mon profil" on public.profiles;
create policy "modifier mon profil" on public.profiles for update to authenticated
  using (auth.uid() = id) with check (auth.uid() = id);

-- Achats : lecture de ses achats uniquement, aucune écriture côté client
drop policy if exists "mes achats" on public.purchases;
create policy "mes achats" on public.purchases for select to authenticated using (auth.uid() = user_id);

-- Progression : chacun gère la sienne
drop policy if exists "ma progression" on public.progress;
create policy "ma progression" on public.progress for all to authenticated
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ════════════════════════ VUE ADMIN : VENTES ═════════════════════════
create or replace view public.ventes_par_palier
with (security_invoker = true) as
select level_id,
       count(*)                          as ventes,
       coalesce(sum(amount_total),0)/100 as chiffre_affaires_eur
from public.purchases
group by level_id;
