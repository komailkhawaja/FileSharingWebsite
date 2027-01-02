
-- ShareHere Revision 5.1, part 9:
-- Join attempts and secure room joining.

create table private.join_attempts (
  id             uuid primary key default gen_random_uuid(),
  attempted_code text,
  room_id        uuid references public.rooms (id) on delete set null,
  user_id        uuid not null references auth.users (id) on delete cascade,
  ip_hash        text not null,
  succeeded      boolean not null,
  attempted_at   timestamptz not null default clock_timestamp(),

  constraint join_attempts_code_check
    check (attempted_code ~ '^[A-Z0-9]{6,16}$'),

  constraint join_attempts_ip_hash_check
    check (ip_hash ~ '^([0-9a-f]{64}|unknown)$')
);

create index join_attempts_user_idx
  on private.join_attempts (user_id, attempted_at)
  where not succeeded;

create index join_attempts_ip_idx
  on private.join_attempts (ip_hash, attempted_at)
  where not succeeded;

create index join_attempts_room_idx
  on private.join_attempts (room_id, attempted_at)
  where not succeeded;

create index join_attempts_time_idx
  on private.join_attempts (attempted_at);

alter table private.join_attempts enable row level security;

revoke all on table private.join_attempts
  from public, anon, authenticated, service_role;


-- Backend-only room joining function.
create function public.join_room(
  p_user_id uuid,
  p_room_code text,
  p_password text,
  p_display_name text,
  p_ip_hash text
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  max_user_failures constant int := 5;
  max_ip_failures   constant int := 100;
  max_room_failures constant int := 50;
  failure_window    constant interval := interval '10 minutes';

  v_code   text := upper(p_room_code);
  v_name   text := btrim(p_display_name);
  v_since  timestamptz;
  v_room   public.rooms%rowtype;
  v_member public.room_members%rowtype;

begin
  -- Validate trusted backend inputs.
  if p_user_id is null or p_ip_hash is null
     or p_ip_hash !~ '^([0-9a-f]{64}|unknown)$' then
    raise exception 'Invalid backend input'
      using errcode = '22023';
  end if;

  if v_name is null or char_length(v_name) not between 1 and 40 then
    return jsonb_build_object('status', 'invalid_name');
  end if;

  if v_code !~ '^[A-Z0-9]{6,16}$' then
    v_code := null;
  end if;

  -- Serialize attempts. Lock order: user, IP, then room row.
  perform pg_advisory_xact_lock(
    hashtextextended('join:user:' || p_user_id::text, 0)
  );

  perform pg_advisory_xact_lock(
    hashtextextended('join:ip:' || p_ip_hash, 0)
  );

  v_since := clock_timestamp() - failure_window;

  -- User and IP limits.
  -- Exempt only the owner of their own active room.
  if (
    (select count(*)
     from private.join_attempts a
     where a.user_id = p_user_id
       and not a.succeeded
       and a.attempted_at > v_since) >= max_user_failures

    or

    (select count(*)
     from private.join_attempts a
     where a.ip_hash = p_ip_hash
       and not a.succeeded
       and a.attempted_at > v_since) >= max_ip_failures
  )
  and not exists (
    select 1
    from public.rooms r
    where r.room_code = v_code
      and r.owner_id = p_user_id
      and r.closed_at is null
      and r.expires_at > clock_timestamp()
  )
  then
    return jsonb_build_object('status', 'rate_limited');
  end if;

  -- Find and lock the requested room.
  select *
  into v_room
  from public.rooms r
  where r.room_code = v_code
  for update;

  if v_room.id is null
     or v_room.closed_at is not null
     or v_room.expires_at <= clock_timestamp() then

    insert into private.join_attempts
      (attempted_code, user_id, ip_hash, succeeded)
    values
      (v_code, p_user_id, p_ip_hash, false);

    return jsonb_build_object('status', 'join_failed');
  end if;

  -- Find existing membership.
  select *
  into v_member
  from public.room_members m
  where m.room_id = v_room.id
    and m.user_id = p_user_id;

  -- Already inside: no password or lock check required.
  -- Refresh last_seen_at at most once every five minutes.
  if v_member.id is not null and v_member.left_at is null then

    update public.room_members m
    set last_seen_at = clock_timestamp()
    where m.id = v_member.id
      and m.last_seen_at <
          clock_timestamp() - interval '5 minutes';

    return jsonb_build_object(
      'status', 'ok',
      'room_id', v_room.id,
      'member_id', v_member.id,
      'role', v_member.role
    );
  end if;

  -- Owner can return without password, even when locked.
  -- Other participants must pass lock and password checks.
  if v_room.owner_id <> p_user_id then

    if v_room.is_locked then

      insert into private.join_attempts
        (attempted_code, user_id, ip_hash, succeeded)
      values
        (v_code, p_user_id, p_ip_hash, false);

      return jsonb_build_object('status', 'join_failed');
    end if;

    -- Room failure limit checked before bcrypt.
    if (
      select count(*)
      from private.join_attempts a
      where a.room_id = v_room.id
        and not a.succeeded
        and a.attempted_at > v_since
    ) >= max_room_failures then

      return jsonb_build_object('status', 'join_failed');
    end if;

    -- Verify password.
    if not private.verify_room_password(v_room.id, p_password) then

      insert into private.join_attempts
        (attempted_code, room_id, user_id, ip_hash, succeeded)
      values
        (v_code, v_room.id, p_user_id, p_ip_hash, false);

      return jsonb_build_object('status', 'join_failed');
    end if;
  end if;

  -- Create membership or restore an existing one.
  if v_member.id is null then

    insert into public.room_members
      (room_id, user_id, display_name)
    values
      (v_room.id, p_user_id, v_name)
    returning * into v_member;

  else

    update public.room_members m
    set left_at = null,
        display_name = v_name,
        last_seen_at = clock_timestamp()
    where m.id = v_member.id
    returning * into v_member;

  end if;

  -- Record successful join.
  insert into private.join_attempts
    (attempted_code, room_id, user_id, ip_hash, succeeded)
  values
    (v_code, v_room.id, p_user_id, p_ip_hash, true);

  return jsonb_build_object(
    'status', 'ok',
    'room_id', v_room.id,
    'member_id', v_member.id,
    'role', v_member.role
  );

end;
$$;


-- Explicit function ownership and permissions.
alter function public.join_room(uuid, text, text, text, text)
  owner to postgres;

revoke all on function public.join_room(uuid, text, text, text, text)
  from public, anon, authenticated, service_role;

grant execute on function public.join_room(uuid, text, text, text, text)
  to service_role;
