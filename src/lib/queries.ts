import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import type {
  Category,
  CategoryResult,
  CategoryWithNominees,
  CategoryWithResult,
  Highlight,
  Nominee
} from "@/types";
import { CATEGORIES as STATIC_CATEGORIES, HIGHLIGHTS as STATIC_HIGHLIGHTS } from "@/lib/data";

/**
 * Devuelve las categorías con sus nominados (desde DB; fallback estático).
 */
export async function getCategoriesWithNominees(): Promise<CategoryWithNominees[]> {
  const supabase = await createClient();

  const [{ data: categories }, { data: nominees }] = await Promise.all([
    supabase.from("categories").select("*").order("sort_order"),
    supabase.from("nominees").select("*").order("sort_order")
  ]);

  if (!categories || categories.length === 0) {
    return STATIC_CATEGORIES;
  }

  const cats = categories as Category[];
  const noms = (nominees ?? []) as Nominee[];

  return cats.map((c) => ({
    ...c,
    nominees: noms
      .filter((n) => n.category_id === c.id)
      .sort((a, b) => a.sort_order - b.sort_order)
  }));
}

/** Menciones honoríficas y clip del año (desde DB; fallback estático). */
export async function getHighlights(): Promise<Highlight[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("highlights")
    .select("kind, category_slug, title, clip_url");

  return data && data.length > 0 ? (data as Highlight[]) : STATIC_HIGHLIGHTS;
}

export async function getVotingOpen(): Promise<boolean> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("settings")
    .select("value")
    .eq("key", "voting_open")
    .single();

  if (!data) return true;
  return data.value !== false;
}

/**
 * ¿Ya se pueden mostrar los ganadores al público? Por defecto NO: hasta que
 * exista la fila settings.winners_public = true solo los ve el presentador.
 */
export async function getWinnersPublic(): Promise<boolean> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("settings")
    .select("value")
    .eq("key", "winners_public")
    .maybeSingle();

  return data?.value === true;
}

/**
 * Devuelve los votos del usuario autenticado (para marcar qué ya votó).
 */
export async function getUserVotes(userId?: string): Promise<Record<string, string>> {
  if (!userId) return {};
  const supabase = await createClient();

  const { data: votes } = await supabase
    .from("votes")
    .select("category_id, nominee_id")
    .eq("user_id", userId);

  const map: Record<string, string> = {};
  (votes ?? []).forEach((v: { category_id: string; nominee_id: string }) => {
    map[v.category_id] = v.nominee_id;
  });
  return map;
}

/**
 * Devuelve los resultados (porcentajes) por categoría para la vista de ganadores.
 */
export async function getCategoryResults(): Promise<CategoryWithResult[]> {
  const supabase = await createClient();

  const { data: categories } = await supabase
    .from("categories")
    .select("*")
    .order("sort_order");

  if (!categories || categories.length === 0) {
    return STATIC_CATEGORIES.map((c) => ({
      ...c,
      results: c.nominees.map((n) => ({
        nominee_id: n.id,
        name: n.name,
        vote_count: 0,
        percentage: 0,
        clip_url: n.clip_url,
        clip_platform: n.clip_platform
      }))
    }));
  }

  // Carga los nominados una sola vez para resolver clip_url del ganador.
  const { data: nominees } = await supabase.from("nominees").select("*");
  const clipMap = new Map<string, Nominee>();
  ((nominees ?? []) as Nominee[]).forEach((n) => clipMap.set(n.id, n));

  // category_results ya no es público (ver supabase/proteger-resultados.sql):
  // solo el servidor, con service_role, puede calcular los resultados.
  const admin = createAdminClient();

  return Promise.all(
    (categories as Category[]).map(async (c): Promise<CategoryWithResult> => {
      const { data, error } = await admin.rpc("category_results", { cat_id: c.id });
      if (error) throw new Error(`category_results falló: ${error.message}`);
      const enriched = ((data ?? []) as CategoryResult[]).map((r) => ({
        ...r,
        clip_url: clipMap.get(r.nominee_id)?.clip_url ?? null,
        clip_platform: clipMap.get(r.nominee_id)?.clip_platform ?? null
      }));
      return { ...c, results: enriched };
    })
  );
}