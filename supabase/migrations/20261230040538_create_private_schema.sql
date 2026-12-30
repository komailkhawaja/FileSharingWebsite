-- Private schema for sensitive tables and internal helpers.
-- It must never be added to the Data API's exposed schemas.
create schema private;

-- Browser roles get no access. Narrow grants will be added later where needed.
revoke all on schema private from public, anon, authenticated;