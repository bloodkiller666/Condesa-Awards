import { createClient } from "@/lib/supabase/server";
import {
  getCategoriesWithNominees,
  getCategoryResults,
  getVotingOpen,
  getWinnersPublic,
  getUserVotes,
  getHighlights
} from "@/lib/queries";
import { isPresenter } from "@/lib/presenter";
import MainApp from "@/components/MainApp";

export const dynamic = "force-dynamic";

export default async function Home() {
  const supabase = await createClient();

  // Todo en paralelo; los votos del usuario esperan solo a conocer su id.
  const userPromise = supabase.auth.getUser();
  const [{ data: { user } }, categories, votingOpen, userVotes, highlights, presenter, winnersPublic] =
    await Promise.all([
      userPromise,
      getCategoriesWithNominees(),
      getVotingOpen(),
      userPromise.then(({ data }) => getUserVotes(data.user?.id)),
      getHighlights(),
      isPresenter(),
      getWinnersPublic()
    ]);

  const userHasVoted = Object.keys(userVotes).length > 0;

  // Los resultados solo existen cuando la votación está cerrada Y quien mira
  // es el presentador (o ya se liberaron al público). En cualquier otro caso
  // ni se calculan ni viajan al navegador: sin spoilers y carga más rápida.
  const winnersVisible = !votingOpen && (presenter || winnersPublic);
  const results = winnersVisible ? await getCategoryResults() : [];

  return (
    <MainApp
      categories={categories}
      results={results}
      userVotes={userVotes}
      votingOpen={votingOpen}
      winnersVisible={winnersVisible}
      presenter={presenter}
      user={user}
      userHasVoted={userHasVoted}
      // El clip del año es la sorpresa final: solo llega con los ganadores.
      highlights={winnersVisible ? highlights : highlights.filter((h) => h.kind !== "clip_of_year")}
    />
  );
}
