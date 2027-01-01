
-- ShareHere Revision 5.1, step 1 part 8: room password storage.

-- 1. Ensure pgcrypto is installed in the expected schema.
create extension if not exists pgcrypto with schema extensions;

do $$
begin
  if not exists (
    select 1
    from pg_extension e
    join pg_namespace n on n.oid = e.extnamespace
    where e.extname = 'pgcrypto'
      and n.nspname = 'extensions'
  ) then
    raise exception 'pgcrypto is not in the extensions schema; stop and review';
  end if;
end;
$$;

-- 2. Store password hashes in a private table.
create table private.room_secrets (
  room_id       uuid primary key
                references public.rooms (id) on delete cascade,
  password_hash text not null,
  updated_at    timestamptz not null default now(),

  constraint room_secrets_bcrypt_check
    check (password_hash ~ '^\$2[abxy]\$[0-9]{2}\$[./A-Za-z0-9]{53}$')
);

alter table private.room_secrets enable row level security;

revoke all on table private.room_secrets
  from public, anon, authenticated, service_role;

-- 3. Ensure rooms.has_password matches the existence of a hash.
create function private.check_room_password_consistency()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  ids uuid[];
begin
  if tg_table_name = 'rooms' then
    ids := array[new.id];
  elsif tg_op = 'INSERT' then
    ids := array[new.room_id];
  elsif tg_op = 'DELETE' then
    ids := array[old.room_id];
  else
    ids := array[old.room_id, new.room_id];
  end if;

  if exists (
    select 1
    from public.rooms r
    where r.id = any (ids)
      and r.has_password <> exists (
        select 1
        from private.room_secrets s
        where s.room_id = r.id
      )
  ) then
    raise exception 'has_password does not match password configuration'
      using errcode = '23514';
  end if;

  return null;
end;
$$;

create constraint trigger rooms_password_consistency
  after insert or update of has_password on public.rooms
  deferrable initially deferred
  for each row
  execute function private.check_room_password_consistency();

create constraint trigger room_secrets_password_consistency
  after insert or update or delete on private.room_secrets
  deferrable initially deferred
  for each row
  execute function private.check_room_password_consistency();

-- 4. Internal function to set, change or remove a room password.
create function private.apply_room_password(
  p_room_id uuid,
  p_password text
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if p_password is null then
    delete from private.room_secrets
    where room_id = p_room_id;
  else
    if char_length(p_password) < 6
       or octet_length(p_password) > 72 then
      raise exception
        'Password must be at least 6 characters and at most 72 bytes'
        using errcode = '22023';
    end if;

    insert into private.room_secrets (room_id, password_hash)
    values (
      p_room_id,
      extensions.crypt(p_password, extensions.gen_salt('bf', 10))
    )
    on conflict (room_id) do update
      set password_hash = excluded.password_hash,
          updated_at = now();
  end if;

  update public.rooms
  set has_password = (p_password is not null)
  where id = p_room_id;
end;
$$;

-- 5. Internal password verification for the future join_room function.
-- Fails closed if the flag and stored hash are inconsistent.
create function private.verify_room_password(
  p_room_id uuid,
  p_password text
)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce((
    select case
      when r.has_password and s.room_id is not null then
        case
          when p_password is null or octet_length(p_password) > 72
            then false
          else extensions.crypt(p_password, s.password_hash) = s.password_hash
        end
      when not r.has_password and s.room_id is null then true
      else false
    end
    from public.rooms r
    left join private.room_secrets s on s.room_id = r.id
    where r.id = p_room_id
  ), false);
$$;

-- 6. Public RPC: only the active room owner may change its password.
create function public.set_room_password(
  p_room_id uuid,
  p_password text
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  perform 1
  from public.rooms r
  where r.id = p_room_id
    and r.owner_id = (select auth.uid())
    and r.closed_at is null
    and r.expires_at > now()
  for update;

  if not found or not private.is_active_member(p_room_id) then
    raise exception 'Not allowed'
      using errcode = '42501';
  end if;

  perform private.apply_room_password(p_room_id, p_password);
end;
$$;

-- 7. Explicit function ownership.
alter function private.check_room_password_consistency() owner to postgres;
alter function private.apply_room_password(uuid, text) owner to postgres;
alter function private.verify_room_password(uuid, text) owner to postgres;
alter function public.set_room_password(uuid, text) owner to postgres;

-- 8. Restrict execution permissions.
revoke all on function private.check_room_password_consistency()
  from public, anon, authenticated, service_role;

revoke all on function private.apply_room_password(uuid, text)
  from public, anon, authenticated, service_role;

revoke all on function private.verify_room_password(uuid, text)
  from public, anon, authenticated, service_role;

revoke all on function public.set_room_password(uuid, text)
  from public, anon, authenticated, service_role;

grant execute on function public.set_room_password(uuid, text)
  to authenticated;
