-- Harden default privileges for objects that postgres creates from now on.
-- Existing objects and supabase_admin defaults are not changed.
-- Note: statement 1 also affects future extension functions owned by
-- postgres. Check them after installing or updating extensions.

-- 1. GLOBAL: remove the built-in PUBLIC execute on new functions.
alter default privileges for role postgres
  revoke execute on functions from public;

-- 2. SCHEMA public: no automatic table or view privileges for API roles.
alter default privileges for role postgres in schema public
  revoke all on tables from anon, authenticated, service_role;

-- 3. SCHEMA public: no automatic sequence privileges.
alter default privileges for role postgres in schema public
  revoke all on sequences from anon, authenticated, service_role;

-- 4. SCHEMA public: no automatic function execution.
alter default privileges for role postgres in schema public
  revoke execute on functions from anon, authenticated, service_role;