import { createClient } from "@/lib/supabase/server";
import { getCategoriesWithNominees, getCategoryResults, getVotingOpen, getUserVotes, getHighlights } from "@/lib/queries";
import MainApp from "@/components/MainApp";

export const dynamic = "force-dynamic";

export default async function Home() {
  const supabase = await createClient();

  // Todo en paralelo; los votos del usuario esperan solo a conocer su id.
  const userPromise = supabase.auth.getUser();
  const [{ data: { user } }, categories, votingOpen, userVotes, highlights] = await Promise.all([
    userPromise,
    getCategoriesWithNominees(),
    getVotingOpen(),
    userPromise.then(({ data }) => getUserVotes(data.user?.id)),
    getHighlights()
  ]);

  const userHasVoted = Object.keys(userVotes).length > 0;

  // Los resultados solo existen cuando la votación está cerrada: mientras se
  // vota ni se calculan ni viajan al navegador (evita spoilers y acelera la carga).
  const results = votingOpen ? [] : await getCategoryResults();

  return (
    <MainApp
      categories={categories}
      results={results}
      userVotes={userVotes}
      votingOpen={votingOpen}
      user={user}
      userHasVoted={userHasVoted}
      // El clip del año es la sorpresa final: no llega al navegador mientras se vota.
      highlights={votingOpen ? highlights.filter((h) => h.kind !== "clip_of_year") : highlights}
    />
  );
}
