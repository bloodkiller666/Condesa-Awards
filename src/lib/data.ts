// Generado desde el Excel de clips. Es el respaldo que usa la web si la base de
// datos no responde; la fuente real son las tablas de Supabase
// (ver supabase/update-nominados-2026.sql, que comparte estos mismos IDs).
import type { CategoryWithNominees, Highlight, Nominee } from "@/types";

const clip = (slug: string) => `https://clips.twitch.tv/embed?clip=${slug}&parent=localhost`;

type Entry = [id: string, name: string, slug: string];

function category(
  sort_order: number,
  id: string,
  slug: string,
  name: string,
  description: string,
  icon: string,
  entries: Entry[]
): CategoryWithNominees {
  const nominees: Nominee[] = entries.map(([nomineeId, nomineeName, clipSlug], i) => ({
    id: nomineeId,
    category_id: id,
    name: nomineeName,
    description: null,
    image_url: null,
    clip_url: clip(clipSlug),
    clip_platform: "twitch",
    sort_order: i + 1
  }));
  return { id, slug, name, description, icon, sort_order, nominees };
}

export const CATEGORIES: CategoryWithNominees[] = [
  category(1, "b8c9d0e1-f2a3-4567-1234-678901234567", "momento-mas-pepega", "Momento más pepega", "El fallo más gracioso.", "🐸", [
    ["20260100-0000-4000-8000-000000000001", "rickrolleadavr", "AgreeableMuddyEggplantStinkyCheese-dOWVnt0ly-4GPknk"],
    ["20260100-0000-4000-8000-000000000002", "yoma morico", "EnergeticAcceptablePoxCoolStoryBro-D3Tz5rKdtB4UKi_V"],
    ["20260100-0000-4000-8000-000000000003", "No me iba a pasar nada chat *le pasa algo*", "AwkwardFilthyKleeRedCoat-DPbzWn9vFz2-J2Ow"],
    ["20260100-0000-4000-8000-000000000004", "\"Ordeñar mi vida\"", "ArtsyBitterUdonTBCheesePull-eiA1SjhYyWRfn4sT"]
  ]),
  category(2, "f7a8b9c0-d1e2-4345-9678-901234567890", "momento-mas-chistoso", "Momento más chistoso", "El momento que más risa dio.", "😂", [
    ["20260200-0000-4000-8000-000000000001", "C burla de la ciega", "EntertainingAthleticCheesePeoplesChamp-7z_GlZdhkZt8Ceyw"],
    ["20260200-0000-4000-8000-000000000002", "GemidIA", "OutstandingSplendidCheddarFreakinStinkin-MzzHxeTTcBntw61R"],
    ["20260200-0000-4000-8000-000000000003", "Clasista o Racis...", "ExcitedPricklyRavenBudStar-TtJ5VBdRPW2udRZU"],
    ["20260200-0000-4000-8000-000000000004", "El Timing mas Gay del Año", "ObedientMiniatureChimpanzeeMau5-waZr07M-17Klqg3t"]
  ]),
  category(3, "a7b8c9d0-e1f2-3456-0123-567890123456", "momento-mas-horny", "Momento más horny", "El momento más subido de tono.", "🥵", [
    ["20260300-0000-4000-8000-000000000001", "Por esto condesa no nació con pixula xD", "InquisitiveAwkwardKittenSeemsGood-kmVoNEzNZ0-PnHXZ"],
    ["20260300-0000-4000-8000-000000000002", "conde los prefiere con barba", "EmpathicEagerWormMau5-P14NexAVfyJM0K2N"],
    ["20260300-0000-4000-8000-000000000003", "Quiero sepso violentooooo", "RacyViscousRabbitRitzMitz-5-kimcTBAatyr8AR"],
    ["20260300-0000-4000-8000-000000000004", "la verdadera razon por la que condesa juega esto *gime*", "SolidPlayfulKathyPanicBasket-Zo19kHr_qKvOFdKp"]
  ]),
  category(4, "b2c3d4e5-f6a7-8901-bcde-f12345678901", "mejor-fuera-de-contexto", "Mejor Fuera de Contexto", "El momento que sin contexto no tiene sentido.", "🤔", [
    ["20260400-0000-4000-8000-000000000001", "Dicen que condesa tiene una buena koncha", "SourChillyDelicataOhMyDog-3VwgCfIc3zDAs8C7"],
    ["20260400-0000-4000-8000-000000000002", "con que toque un dedo me vengo", "SoftDelightfulWhaleItsBoshyTime-OSN9pugXiiehqF56"],
    ["20260400-0000-4000-8000-000000000003", "se me paró y ni lo supe", "InspiringDelightfulStingraySwiftRage-57l2b9E5xqyjSWqL"],
    ["20260400-0000-4000-8000-000000000004", "me vale madre si entra en mi boca", "EphemeralFurryTapirAsianGlow-2sEQCnmkk0_4MEki"]
  ]),
  category(5, "e1f2a3b4-c5d6-7890-4567-901234567890", "momento-mas-toxico", "Momento más tóxico", "El momento más tóxico de la comunidad.", "☠️", [
    ["20260500-0000-4000-8000-000000000001", "me vale v*rg4 los niños de africa xD", "HonorableLivelyHorseArgieB8-4pmCPPie4TYVUP2N"],
    ["20260500-0000-4000-8000-000000000002", "condeclasista anti peru xD", "SoftBillowingRaccoonGivePLZ-7hqso06Vyjj7PCSy"],
    ["20260500-0000-4000-8000-000000000003", "shishasosvr te castiga", "DistinctNeighborlyDootPanicVis-KEOggtNjpMNzvhzN"],
    ["20260500-0000-4000-8000-000000000004", "TOOPITAAAAAAAAA!!!", "AffluentFrigidMoonOneHand-5SbjKbU2o7NGcmBx"]
  ]),
  category(6, "d0e1f2a3-b4c5-6789-3456-890123456789", "momento-mas-pront", "Momento más pron't", "El fallo épico inesperado.", "💀", [
    ["20260600-0000-4000-8000-000000000001", "el mejor aim del gaming", "KindAnnoyingPuppyImGlitch-YSGLl8WHU1L-DNeW"],
    ["20260600-0000-4000-8000-000000000002", "esta es la buena xD", "MoistImpartialWheelDoggo-Wbs5eDEFPAGiz0pI"],
    ["20260600-0000-4000-8000-000000000003", "si me hablan digan que no estoy *se muere*", "ShakingDeadPlumTheRinger-ujchX9dmgriGKyVs"],
    ["20260600-0000-4000-8000-000000000004", "Condesa es el peak del gaming, otra vez xD", "FunCourageousCrabsRalpherZ-ay5BfMCm8DuVD34I"]
  ]),
  category(7, "c9d0e1f2-a3b4-5678-2345-789012345678", "momento-mas-pro", "Momento más pro", "El clutch más impresionante.", "🎯", [
    ["20260700-0000-4000-8000-000000000001", "Ni ella se lo CREE!", "WildCuteJackalVoteNay-89kCJg7D5S0EWQHD"],
    ["20260700-0000-4000-8000-000000000002", "A la Primera?!!!", "StylishAmorphousDiamondAMPEnergy-HLkafNUdntL4W_6s"],
    ["20260700-0000-4000-8000-000000000003", "Ella si la pone!", "AmazingPolishedTriangleStinkyCheese-SVQ3gTW-W0imHI9u"],
    ["20260700-0000-4000-8000-000000000004", "Penta Kill...contra Bots", "NaiveCourageousEggPogChamp-dDna8R2up20KqXpY"]
  ]),
  category(8, "c3d4e5f6-a7b8-9012-cdef-123456789012", "mejor-grito", "Mejor Grito", "El grito más memorable del año.", "😱", [
    ["20260800-0000-4000-8000-000000000001", "ven y sana mi doloooaaaaaah", "RacyBitterThymeDAESuppy-gltVx0KOXUs8O9YV"],
    ["20260800-0000-4000-8000-000000000002", "por jugarle al vrguitas xD", "ProtectiveGlamorousJellyfishLitFam-vj8vmM0A3a3tX5qI"],
    ["20260800-0000-4000-8000-000000000003", "Valiendo Ñonga el Sigilo", "SarcasticAffluentTarsierRaccAttack-9H3EiMuRBcPn1h7n"],
    ["20260800-0000-4000-8000-000000000004", "Te electrocutaste Condesa", "PolishedBelovedOcelotMVGame-3kt0liZwaQLBrHpU"]
  ]),
  category(9, "d4e5f6a7-b8c9-0123-def0-234567890123", "momento-mas-esquizo", "Momento más esquizo", "Conspiraciones, monólogos y teorías.", "🌀", [
    ["20260900-0000-4000-8000-000000000001", "Condesa se la dobla, osea hace doblaje", "ImpartialAwkwardCroissantCharlietheUnicorn-lTD2LbdkEQ_aA1Tq"],
    ["20260900-0000-4000-8000-000000000002", "cuando el demonio te hace gogogo", "MushyAgileWitchBIRB-BbIg5mCWi8hba7eu"],
    ["20260900-0000-4000-8000-000000000003", "MI INMERSIOOOOOON!!!", "PatientBetterDadDatSheffy-wQsQXqFGU5mZiqJa"],
    ["20260900-0000-4000-8000-000000000004", "yo cuando canto en la ducha", "TubularRenownedFlyFrankerZ-Y6ZWFUrtLNy0qdWM"]
  ]),
  category(10, "f6a7b8c9-d0e1-2345-f012-456789012345", "momento-mas-dislexico", "Momento más disléxico", "Leer es difícil.", "🔤", [
    ["20261000-0000-4000-8000-000000000001", "me la peló!", "ColdVastChimpanzeeAsianGlow-7HQj3lmNJnznBz9q"],
    ["20261000-0000-4000-8000-000000000002", "m*m4das las que les vamos a dar", "StupidInexpensiveHorseSaltBae-5RNOG89PYoMYWWvl"],
    ["20261000-0000-4000-8000-000000000003", "y que tu miraba ya estaba llenandome aiñ", "DistinctFurryButterflyPogChamp-6vvDM-pFLHebhy1r"],
    ["20261000-0000-4000-8000-000000000004", "del frasco se prende - condesa 2026", "NimbleFuriousBarracudaSMOrc-A_cORaAwBuGdVvno"]
  ]),
  category(11, "e5f6a7b8-c9d0-1234-ef01-345678901234", "momento-mas-cringe", "Momento más cringe", "El momento que duele de ver.", "😬", [
    ["20261100-0000-4000-8000-000000000001", "Señora de 60 años se cree Perro", "SassySuperHorseradishPRChase-OAu99OA73n17L404"],
    ["20261100-0000-4000-8000-000000000002", "Aaaah papuuu. Un gemi2 digno de LA GRASA", "FamousColorfulWeaselNerfRedBlaster-kEcvA1dZXtbYX9mQ"],
    ["20261100-0000-4000-8000-000000000003", "Le gusta Morder Bolas dice", "CooperativeShyHamburgerDxAbomb-ZnQsUYUrZhURj37m"],
    ["20261100-0000-4000-8000-000000000004", "Llamen a su Terapeuta...", "CrispyRockyWitchLitFam-xVQThz_e9M8i2PME"]
  ]),
  category(12, "a1b2c3d4-e5f6-7890-abcd-ef1234567890", "mejor-collab", "Mejor Collab", "La mejor colaboración de la temporada.", "🤝", [
    ["20261200-0000-4000-8000-000000000001", "Attack on Chichis", "BetterStrangeOysterVoHiYo-_W_Y_R2Fi-nlnPS8"],
    ["20261200-0000-4000-8000-000000000002", "La Misma gota de Cu...digo Agua", "ThirstyHeartlessOpossumFrankerZ-q_7Hov4ozl-wncwE"],
    ["20261200-0000-4000-8000-000000000003", "Victoria y c0ito xD", "PlacidTenuousRatCoolStoryBro-duswQzWwL5DbQ4eB"],
    ["20261200-0000-4000-8000-000000000004", "un buen brrr en el bubarice", "OddLachrymoseQuailNerfRedBlaster-2u4KH5EVq2Mi5RMG"]
  ])
];

/** Menciones honoríficas y clip del año: se ven, no se votan. */
export const HIGHLIGHTS: Highlight[] = [
  { kind: "mention", category_slug: "momento-mas-chistoso", title: "Estoy ciega por ver tanto p0lno xD", clip_url: clip("JazzyHumbleCattleTTours-kbROy8JyX1NV8kca") },
  { kind: "mention", category_slug: "momento-mas-horny", title: "Le Urge sepsoooo *se pone tite*", clip_url: clip("AbnegateRepleteMochaKlappa-hVQcv4XGBzd6kG9k") },
  { kind: "mention", category_slug: "mejor-fuera-de-contexto", title: "me estan llenando de leche", clip_url: clip("BoringObliqueCaterpillarSMOrc-tbuWBV0WcEytwA7F") },
  { kind: "mention", category_slug: "momento-mas-toxico", title: "Tu Vieja la Toxica", clip_url: clip("ThankfulSuaveSparrowDeIlluminati-p_Zi3QbIH8piYktN") },
  { kind: "mention", category_slug: "momento-mas-esquizo", title: "DuckDesa Cocainómana", clip_url: clip("EnjoyableSmellyCourgetteHassanChop-SxVjQhnu1KNhkAMp") },
  { kind: "mention", category_slug: "momento-mas-dislexico", title: "Estrategias Venideras", clip_url: clip("BenevolentColdbloodedClipzJonCarnage-Lm_BbVz5NjkhCOWz") },
  { kind: "mention", category_slug: "mejor-collab", title: "ha llegado el verANO!", clip_url: clip("SlipperyBoredLatteM4xHeh-3ZuQhX8eQGR1GrBK") },
  { kind: "clip_of_year", category_slug: null, title: "el mejor aim del gaming", clip_url: clip("KindAnnoyingPuppyImGlitch-YSGLl8WHU1L-DNeW") }
];
