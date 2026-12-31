
-- ShareHere Revision 5.1, step 1: rooms and room_members.
-- RLS is enabled with no policies or grants: API roles have no access yet.

create table public.rooms (
  id           uuid primary key default gen_random_uuid(),
  room_code    text,
  owner_id     uuid not null references auth.users (id) on delete restrict,
  owner_role   text not null default 'owner',
  has_password boolean not null default false,
  is_locked    boolean not null default false,
  created_at   timestamptz not null default now(),
  expires_at   timestamptz not null default (now() + interval '2 hours'),
  closed_at    timestamptz,

  constraint rooms_room_code_key unique (room_code),
  constraint rooms_room_code_format check (room_code ~ '^[A-Z0-9]{6,16}$'),
  constraint rooms_owner_role_check check (owner_role = 'owner'),
  constraint rooms_lifetime_check check (
    expires_at >= created_at
    and expires_at <= created_at + interval '24 hours')
);

create table public.room_members (
  id           uuid primary key default gen_random_uuid(),
  room_id      uuid not null references public.rooms (id) on delete cascade,
  user_id      uuid not null references auth.users (id) on delete restrict,
  role         text not null default 'member',
  display_name text not null,
  joined_at    timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  left_at      timestamptz,

  constraint room_members_role_check check (role in ('owner', 'member')),
  constraint room_members_display_name_check check (
    char_length(display_name) <= 40
    and char_length(btrim(display_name)) >= 1),
  constraint room_members_room_user_key unique (room_id, user_id),
  constraint room_members_room_id_key unique (room_id, id),
  constraint room_members_room_user_role_key unique (room_id, user_id, role)
);

create unique index room_members_one_owner_idx
  on public.room_members (room_id) where role = 'owner';

alter table public.rooms
  add constraint rooms_owner_membership_fkey
  foreign key (id, owner_id, owner_role)
  references public.room_members (room_id, user_id, role)
  deferrable initially deferred;

create index rooms_owner_id_idx on public.rooms (owner_id);
create index rooms_expires_at_idx on public.rooms (expires_at);
create index room_members_user_id_idx on public.room_members (user_id);

alter table public.rooms enable row level security;
alter table public.room_members enable row level security;
