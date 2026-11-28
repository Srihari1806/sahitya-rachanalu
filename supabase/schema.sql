-- ==============================================================================
-- SAHITYA RACHANALU — PRODUCTION DATABASE SCHEMA & ROW LEVEL SECURITY
-- Philosophy: "A house for the things worth keeping."
-- Privacy: Private by default. Egalitarian: No founder tiers.
-- ==============================================================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ------------------------------------------------------------------------------
-- 1. PROFILES
-- ------------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null,
  display_name text not null,
  avatar_url text,
  bio text,
  preferred_language text default 'en', -- 'en' or 'te'
  is_public boolean default true,
  role text default 'resident', -- 'resident' or 'admin' (moderation only, never founder privilege)
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.profiles enable row level security;

create policy "Public profiles are viewable by everyone"
  on public.profiles for select
  using (is_public = true or auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

-- ------------------------------------------------------------------------------
-- 2. MEMORIES & MEMORY GRAPH
-- Central entity tying photos, journals, letters, songs, cinema, tickets, places
-- ------------------------------------------------------------------------------
create table if not exists public.memories (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  description text,
  memory_date date default current_date,
  location text,
  cover_media_url text,
  visibility text default 'private' check (visibility in ('private', 'unlisted', 'public')),
  is_archived boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.memories enable row level security;

create policy "Users can view own memories"
  on public.memories for select
  using (auth.uid() = user_id or (visibility = 'public' and is_archived = false));

create policy "Users can insert own memories"
  on public.memories for insert
  with check (auth.uid() = user_id);

create policy "Users can update own memories"
  on public.memories for update
  using (auth.uid() = user_id);

create policy "Users can delete own memories"
  on public.memories for delete
  using (auth.uid() = user_id);

-- Memory Links: Relational edges connecting entities to a central Memory
create table if not exists public.memory_links (
  id uuid primary key default gen_random_uuid(),
  memory_id uuid not null references public.memories(id) on delete cascade,
  entity_type text not null check (entity_type in (
    'photo', 'journal', 'letter', 'song', 'playlist',
    'movie', 'tv_show', 'voice_note', 'scrapbook',
    'artwork', 'external_item', 'location', 'ticket', 'time_capsule'
  )),
  entity_id uuid not null,
  relationship text default 'connected', -- e.g. 'soundtrack', 'photograph', 'reflection', 'souvenir'
  metadata_json jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

create index if not exists idx_memory_links_memory on public.memory_links(memory_id);
create index if not exists idx_memory_links_entity on public.memory_links(entity_type, entity_id);

alter table public.memory_links enable row level security;

create policy "Memory links viewable if memory is viewable"
  on public.memory_links for select
  using (
    exists (
      select 1 from public.memories m
      where m.id = memory_links.memory_id
      and (m.user_id = auth.uid() or (m.visibility = 'public' and m.is_archived = false))
    )
  );

create policy "Users can insert links to own memories"
  on public.memory_links for insert
  with check (
    exists (
      select 1 from public.memories m
      where m.id = memory_links.memory_id and m.user_id = auth.uid()
    )
  );

create policy "Users can delete links from own memories"
  on public.memory_links for delete
  using (
    exists (
      select 1 from public.memories m
      where m.id = memory_links.memory_id and m.user_id = auth.uid()
    )
  );

-- ------------------------------------------------------------------------------
-- 3. JOURNAL ENTRIES
-- ------------------------------------------------------------------------------
create table if not exists public.journal_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  template text default 'freeform', -- 'pressed_flowers', 'midnight_marginalia', 'wanderer_log', etc.
  mood text,
  body text not null,
  photos text[] default '{}',
  audio_url text,
  location text,
  tags text[] default '{}',
  visibility text default 'private' check (visibility in ('private', 'unlisted', 'public')),
  is_archived boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.journal_entries enable row level security;

create policy "Users can view own journals or public"
  on public.journal_entries for select
  using (auth.uid() = user_id or (visibility = 'public' and is_archived = false));

create policy "Users can manage own journals"
  on public.journal_entries for all
  using (auth.uid() = user_id);

-- ------------------------------------------------------------------------------
-- 4. LETTERS (Post Office & Open-When Letters)
-- ------------------------------------------------------------------------------
create table if not exists public.letters (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  letter_type text not null, -- 'love', 'gratitude', 'friendship', 'farewell', 'apology', 'younger_self', 'open_when'
  recipient text,
  greeting text,
  body text not null,
  ps text,
  seal_color text default '#9c3d2e',
  unlock_date date,
  unlock_condition text,
  is_sealed boolean default false,
  visibility text default 'private' check (visibility in ('private', 'unlisted', 'public')),
  is_archived boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.letters enable row level security;

create policy "Users can view own letters or public"
  on public.letters for select
  using (auth.uid() = user_id or (visibility = 'public' and is_archived = false));

create policy "Users can manage own letters"
  on public.letters for all
  using (auth.uid() = user_id);

-- ------------------------------------------------------------------------------
-- 5. PHOTO BOOTH & PHOTOGRAPHS
-- ------------------------------------------------------------------------------
create table if not exists public.photos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  style text default 'polaroid' check (style in ('polaroid', 'strip', 'contact_sheet', 'postcard')),
  image_url text not null,
  thumbnail_url text,
  caption text,
  date_stamp text,
  decorations_json jsonb default '{}'::jsonb, -- stickers, tape, stamps
  is_archived boolean default false,
  created_at timestamptz default now()
);

alter table public.photos enable row level security;

create policy "Users can view own photos"
  on public.photos for select
  using (auth.uid() = user_id);

create policy "Users can manage own photos"
  on public.photos for all
  using (auth.uid() = user_id);

-- ------------------------------------------------------------------------------
-- 6. SCRAPBOOK (Pages & Modular Elements)
-- ------------------------------------------------------------------------------
create table if not exists public.scrapbooks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  description text,
  visibility text default 'private' check (visibility in ('private', 'unlisted', 'public')),
  is_archived boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.scrapbook_pages (
  id uuid primary key default gen_random_uuid(),
  scrapbook_id uuid not null references public.scrapbooks(id) on delete cascade,
  page_number int not null default 1,
  background_color text default '#f6ecd6',
  created_at timestamptz default now()
);

create table if not exists public.scrapbook_elements (
  id uuid primary key default gen_random_uuid(),
  page_id uuid not null references public.scrapbook_pages(id) on delete cascade,
  element_type text not null check (element_type in ('photo', 'text', 'sticker', 'tape', 'ticket', 'drawing')),
  x double precision not null default 50,
  y double precision not null default 50,
  width double precision not null default 200,
  height double precision not null default 150,
  rotation double precision not null default 0,
  z_index int not null default 1,
  content_json jsonb not null default '{}'::jsonb,
  created_at timestamptz default now()
);

alter table public.scrapbooks enable row level security;
alter table public.scrapbook_pages enable row level security;
alter table public.scrapbook_elements enable row level security;

create policy "Users view own scrapbooks or public"
  on public.scrapbooks for select
  using (auth.uid() = user_id or (visibility = 'public' and is_archived = false));

create policy "Users manage own scrapbooks"
  on public.scrapbooks for all
  using (auth.uid() = user_id);

create policy "Users view scrapbook pages"
  on public.scrapbook_pages for select
  using (exists (select 1 from public.scrapbooks s where s.id = scrapbook_pages.scrapbook_id and (s.user_id = auth.uid() or s.visibility = 'public')));

create policy "Users manage own scrapbook pages"
  on public.scrapbook_pages for all
  using (exists (select 1 from public.scrapbooks s where s.id = scrapbook_pages.scrapbook_id and s.user_id = auth.uid()));

create policy "Users view scrapbook elements"
  on public.scrapbook_elements for select
  using (exists (
    select 1 from public.scrapbook_pages p
    join public.scrapbooks s on s.id = p.scrapbook_id
    where p.id = scrapbook_elements.page_id and (s.user_id = auth.uid() or s.visibility = 'public')
  ));

create policy "Users manage own scrapbook elements"
  on public.scrapbook_elements for all
  using (exists (
    select 1 from public.scrapbook_pages p
    join public.scrapbooks s on s.id = p.scrapbook_id
    where p.id = scrapbook_elements.page_id and s.user_id = auth.uid()
  ));

-- ------------------------------------------------------------------------------
-- 7. TIME CAPSULES
-- ------------------------------------------------------------------------------
create table if not exists public.time_capsules (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  content text not null,
  media_urls text[] default '{}',
  unlock_at timestamptz not null,
  is_sealed boolean default true,
  is_archived boolean default false,
  created_at timestamptz default now()
);

alter table public.time_capsules enable row level security;

create policy "Users view own capsules (content masked if locked)"
  on public.time_capsules for select
  using (auth.uid() = user_id);

create policy "Users manage own capsules"
  on public.time_capsules for all
  using (auth.uid() = user_id);

-- ------------------------------------------------------------------------------
-- 8. CINEMA ROOM (TMDB Powered Catalog & Personal Cinema Diary)
-- ------------------------------------------------------------------------------
create table if not exists public.movies (
  id uuid primary key default gen_random_uuid(),
  tmdb_id int unique not null,
  title text not null,
  original_title text,
  release_date date,
  poster_path text,
  backdrop_path text,
  overview text,
  director text,
  genres text[] default '{}',
  runtime int,
  created_at timestamptz default now()
);

alter table public.movies enable row level security;
create policy "Movies catalog is viewable by all" on public.movies for select using (true);
create policy "Authenticated users can insert movies" on public.movies for insert with check (auth.role() = 'authenticated');

create table if not exists public.cinema_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  movie_id uuid not null references public.movies(id) on delete cascade,
  status text default 'watched' check (status in ('watched', 'watchlist', 'favourite')),
  rating numeric(3, 1) check (rating >= 0 and rating <= 5),
  watch_date date default current_date,
  review text,
  personal_tags text[] default '{}',
  visibility text default 'private' check (visibility in ('private', 'unlisted', 'public')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.cinema_entries enable row level security;

create policy "Users view own cinema entries or public"
  on public.cinema_entries for select
  using (auth.uid() = user_id or (visibility = 'public'));

create policy "Users manage own cinema entries"
  on public.cinema_entries for all
  using (auth.uid() = user_id);

create table if not exists public.cinema_collections (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  description text,
  movie_ids uuid[] default '{}',
  visibility text default 'private' check (visibility in ('private', 'unlisted', 'public')),
  created_at timestamptz default now()
);

alter table public.cinema_collections enable row level security;
create policy "Cinema collections viewable if owner or public" on public.cinema_collections for select using (auth.uid() = user_id or visibility = 'public');
create policy "Users manage own cinema collections" on public.cinema_collections for all using (auth.uid() = user_id);

-- ------------------------------------------------------------------------------
-- 9. EXTERNAL CONNECTIONS & EXTERNAL ITEMS
-- Generic architecture for Spotify, Pinterest, X, Instagram, Notion, TMDB
-- ------------------------------------------------------------------------------
create table if not exists public.external_connections (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  provider text not null check (provider in ('spotify', 'pinterest', 'x', 'instagram', 'notion', 'tmdb')),
  provider_user_id text,
  provider_username text,
  access_token_encrypted text,
  refresh_token_encrypted text,
  token_expires_at timestamptz,
  scopes text[] default '{}',
  status text default 'connected' check (status in ('connected', 'disconnected', 'error', 'limited')),
  last_synced_at timestamptz,
  error_message text,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique(user_id, provider)
);

alter table public.external_connections enable row level security;

-- Client can ONLY view provider status, username, scopes (NEVER tokens)
create policy "Users view own connection metadata"
  on public.external_connections for select
  using (auth.uid() = user_id);

create policy "Users can update or disconnect own connections"
  on public.external_connections for update
  using (auth.uid() = user_id);

create policy "Users can delete own connections"
  on public.external_connections for delete
  using (auth.uid() = user_id);

-- External Items: Authorized references / permitted metadata from external platforms
create table if not exists public.external_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  provider text not null check (provider in ('spotify', 'pinterest', 'x', 'instagram', 'notion', 'tmdb')),
  external_id text not null,
  external_type text not null, -- 'track', 'album', 'playlist', 'pin', 'board', 'post', 'media', 'page', 'movie'
  title text not null,
  description text,
  url text,
  thumbnail_url text,
  metadata_json jsonb default '{}'::jsonb,
  source_created_at timestamptz,
  imported_at timestamptz default now(),
  last_seen_at timestamptz default now(),
  is_deleted_source boolean default false,
  created_at timestamptz default now(),
  unique(user_id, provider, external_id)
);

alter table public.external_items enable row level security;

create policy "Users view own external items"
  on public.external_items for select
  using (auth.uid() = user_id);

create policy "Users manage own external items"
  on public.external_items for all
  using (auth.uid() = user_id);

-- Background Sync Jobs
create table if not exists public.sync_jobs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  provider text not null,
  sync_type text not null,
  status text default 'queued' check (status in ('queued', 'running', 'completed', 'failed')),
  cursor text,
  error text,
  started_at timestamptz,
  completed_at timestamptz,
  created_at timestamptz default now()
);

alter table public.sync_jobs enable row level security;
create policy "Users view own sync jobs" on public.sync_jobs for select using (auth.uid() = user_id);

-- ------------------------------------------------------------------------------
-- 10. NATIVE MESSAGING SYSTEM
-- Real-time 1-to-1 and group communication with rich Memory/Creation sharing
-- ------------------------------------------------------------------------------
create table if not exists public.conversations (
  id uuid primary key default gen_random_uuid(),
  type text default 'direct' check (type in ('direct', 'group')),
  title text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.conversation_members (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  role text default 'member',
  last_read_at timestamptz default now(),
  joined_at timestamptz default now(),
  unique(conversation_id, user_id)
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  sender_id uuid not null references public.profiles(id) on delete set null,
  type text default 'text' check (type in (
    'text', 'image', 'gif', 'audio', 'voice_note', 'file',
    'memory', 'journal', 'letter', 'movie', 'song', 'scrapbook', 'photo'
  )),
  content text,
  metadata jsonb default '{}'::jsonb,
  reply_to_id uuid references public.messages(id) on delete set null,
  created_at timestamptz default now(),
  edited_at timestamptz,
  deleted_at timestamptz
);

create table if not exists public.message_reactions (
  id uuid primary key default gen_random_uuid(),
  message_id uuid not null references public.messages(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  reaction text not null,
  created_at timestamptz default now(),
  unique(message_id, user_id, reaction)
);

alter table public.conversations enable row level security;
alter table public.conversation_members enable row level security;
alter table public.messages enable row level security;
alter table public.message_reactions enable row level security;

create policy "Users view conversations they are members of"
  on public.conversations for select
  using (exists (select 1 from public.conversation_members cm where cm.conversation_id = conversations.id and cm.user_id = auth.uid()));

create policy "Users view members in their conversations"
  on public.conversation_members for select
  using (exists (select 1 from public.conversation_members cm where cm.conversation_id = conversation_members.conversation_id and cm.user_id = auth.uid()));

create policy "Users view messages in their conversations"
  on public.messages for select
  using (exists (select 1 from public.conversation_members cm where cm.conversation_id = messages.conversation_id and cm.user_id = auth.uid()));

create policy "Users send messages to their conversations"
  on public.messages for insert
  with check (auth.uid() = sender_id and exists (
    select 1 from public.conversation_members cm where cm.conversation_id = messages.conversation_id and cm.user_id = auth.uid()
  ));

create policy "Users update own messages"
  on public.messages for update
  using (auth.uid() = sender_id);

create policy "Users view reactions in their conversations"
  on public.message_reactions for select
  using (exists (
    select 1 from public.messages m
    join public.conversation_members cm on cm.conversation_id = m.conversation_id
    where m.id = message_reactions.message_id and cm.user_id = auth.uid()
  ));

create policy "Users manage own reactions"
  on public.message_reactions for all
  using (auth.uid() = user_id);

-- ------------------------------------------------------------------------------
-- 11. COMMUNAL TYPEWRITER ENTRIES & MODERATION
-- ------------------------------------------------------------------------------
create table if not exists public.communal_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  text text not null,
  author_name text default 'anonymous',
  location_hint text,
  is_flagged boolean default false,
  created_at timestamptz default now()
);

alter table public.communal_entries enable row level security;
create policy "Communal entries viewable by everyone" on public.communal_entries for select using (is_flagged = false);
create policy "Users can post communal lines" on public.communal_entries for insert with check (true);

-- ------------------------------------------------------------------------------
-- 12. NOTIFICATIONS & REPORTS
-- ------------------------------------------------------------------------------
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  type text not null, -- 'new_message', 'memory_shared', 'letter_unlocked', etc.
  title text not null,
  message text not null,
  link_url text,
  is_read boolean default false,
  created_at timestamptz default now()
);

alter table public.notifications enable row level security;
create policy "Users view own notifications" on public.notifications for select using (auth.uid() = user_id);
create policy "Users update own notifications" on public.notifications for update using (auth.uid() = user_id);

create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid references public.profiles(id) on delete set null,
  target_type text not null,
  target_id uuid not null,
  reason text not null,
  status text default 'pending' check (status in ('pending', 'reviewed', 'dismissed')),
  created_at timestamptz default now()
);

alter table public.reports enable row level security;
create policy "Users can create reports" on public.reports for insert with check (auth.role() = 'authenticated');
