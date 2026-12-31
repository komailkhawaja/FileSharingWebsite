
-- ShareHere Revision 5.1, step 1 part 7: member read access.

-- 1. Internal membership check used by the RLS policies.
create function private.is_active_member(p_room_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.room_members m
    join public.rooms r on r.id = m.room_id
    where m.room_id = p_room_id
      and m.user_id = (select auth.uid())
      and m.left_at is null
      and r.closed_at is null
      and r.expires_at > now()
  );
$$;

-- 2. Lets a signed-in user find their own membership without exposing user_id.
create function public.get_my_membership(p_room_id uuid)
returns table (member_id uuid, role text)
language sql
stable
security definer
set search_path = ''
as $$
  select m.id, m.role
  from public.room_members m
  where m.room_id = p_room_id
    and m.user_id = (select auth.uid())
    and private.is_active_member(p_room_id);
$$;

-- Make ownership explicit.
alter function private.is_active_member(uuid) owner to postgres;
alter function public.get_my_membership(uuid) owner to postgres;

-- 3. Function permissions: signed-in users only.
revoke all on function private.is_active_member(uuid)
  from public, anon, authenticated, service_role;

revoke all on function public.get_my_membership(uuid)
  from public, anon, authenticated, service_role;

grant execute on function private.is_active_member(uuid)
  to authenticated;

grant execute on function public.get_my_membership(uuid)
  to authenticated;

-- Needed so the policies can call the helper. Grants no table access.
grant usage on schema private to authenticated;

-- 4. Column-level read access. No table-wide grants and no writes.
grant select (
  id, room_code, has_password, is_locked,
  created_at, expires_at, closed_at
)
on public.rooms to authenticated;

grant select (
  id, room_id, role, display_name,
  joined_at, last_seen_at, left_at
)
on public.room_members to authenticated;

-- 5. Row-level access: active members of the room only.
create policy rooms_select_active_member
  on public.rooms
  for select
  to authenticated
  using (private.is_active_member(id));

create policy room_members_select_active_member
  on public.room_members
  for select
  to authenticated
  using (private.is_active_member(room_id));
