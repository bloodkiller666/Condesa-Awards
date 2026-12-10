import { createClient } from "@/lib/supabase/server";
import { getCategoriesWithNominees, getCategoryResults, getVotingOpen, getUserVotes, hasUserVoted, getHighlights } from "@/lib/queries";
import MainApp from "@/components/MainApp";

export const dynamic = "force-dynamic";

export default async function Home() {
  const supabase = await createClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  const [categories, results, votingOpen, userVotes, userHasVoted, highlights] = await Promise.all([
    getCategoriesWithNominees(),
    getCategoryResults(),
    getVotingOpen(),
    getUserVotes(),
    hasUserVoted(),
    getHighlights()
  ]);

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