-- ============================================================================
-- Proteger los resultados: que nadie pueda leer los votos ni calcular los
-- ganadores con la clave pública (anon) de Supabase.
--
-- ORDEN: ejecutar DESPUÉS de desplegar la versión que lee los resultados con
-- SUPABASE_SERVICE_ROLE_KEY (src/lib/supabase/admin.ts). Es idempotente: se
-- puede ejecutar más de una vez. NO borra votos.
-- ============================================================================

-- 1. Los votos dejan de ser legibles por todos: cada persona solo ve los suyos.
drop policy if exists "Votes are publicly readable (for counting)" on public.votes;
drop policy if exists "Users can read their own votes" on public.votes;

create policy "Users can read their own votes"
  on public.votes for select
  using (auth.uid() = user_id);

-- 2. category_results solo la puede ejecutar el servidor (service_role).
revoke execute on function public.category_results(uuid) from public, anon, authenticated;
grant execute on function public.category_results(uuid) to service_role;

-- ----------------------------------------------------------------------------
-- Para REVERTIR (volver a resultados públicos):
--   drop policy if exists "Users can read their own votes" on public.votes;
--   create policy "Votes are publicly readable (for counting)"
--     on public.votes for select using (true);
--   grant execute on function public.category_results(uuid) to anon, authenticated;
-- ----------------------------------------------------------------------------
