-- ============================================================================
-- CONDESA AWARDS 2026 — Categorías y clips reales (generado desde el Excel)
-- Ejecutar completo en el SQL Editor de Supabase.
--
-- ATENCIÓN: reemplaza TODOS los nominados y BORRA TODOS LOS VOTOS existentes
-- (eran de los nominados de prueba). No lo ejecutes con la votación ya en marcha.
-- ============================================================================
begin;

-- Menciones honoríficas y clip del año: tabla aparte, así no se pueden votar.
create table if not exists public.highlights (
  id            uuid primary key default gen_random_uuid(),
  kind          text not null check (kind in ('mention', 'clip_of_year')),
  category_slug text,
  title         text not null,
  clip_url      text not null,
  created_at    timestamptz not null default now()
);

alter table public.highlights enable row level security;
drop policy if exists "Highlights are public" on public.highlights;
create policy "Highlights are public" on public.highlights for select using (true);

insert into public.categories (id, slug, name, description, sort_order, icon) values
  ('b8c9d0e1-f2a3-4567-1234-678901234567', 'momento-mas-pepega', 'Momento más pepega', 'El fallo más gracioso.', 1, '🐸'),
  ('f7a8b9c0-d1e2-4345-9678-901234567890', 'momento-mas-chistoso', 'Momento más chistoso', 'El momento que más risa dio.', 2, '😂'),
  ('a7b8c9d0-e1f2-3456-0123-567890123456', 'momento-mas-horny', 'Momento más horny', 'El momento más subido de tono.', 3, '🥵'),
  ('b2c3d4e5-f6a7-8901-bcde-f12345678901', 'mejor-fuera-de-contexto', 'Mejor Fuera de Contexto', 'El momento que sin contexto no tiene sentido.', 4, '🤔'),
  ('e1f2a3b4-c5d6-7890-4567-901234567890', 'momento-mas-toxico', 'Momento más tóxico', 'El momento más tóxico de la comunidad.', 5, '☠️'),
  ('d0e1f2a3-b4c5-6789-3456-890123456789', 'momento-mas-pront', 'Momento más pron''t', 'El fallo épico inesperado.', 6, '💀'),
  ('c9d0e1f2-a3b4-5678-2345-789012345678', 'momento-mas-pro', 'Momento más pro', 'El clutch más impresionante.', 7, '🎯'),
  ('c3d4e5f6-a7b8-9012-cdef-123456789012', 'mejor-grito', 'Mejor Grito', 'El grito más memorable del año.', 8, '😱'),
  ('d4e5f6a7-b8c9-0123-def0-234567890123', 'momento-mas-esquizo', 'Momento más esquizo', 'Conspiraciones, monólogos y teorías.', 9, '🌀'),
  ('f6a7b8c9-d0e1-2345-f012-456789012345', 'momento-mas-dislexico', 'Momento más disléxico', 'Leer es difícil.', 10, '🔤'),
  ('e5f6a7b8-c9d0-1234-ef01-345678901234', 'momento-mas-cringe', 'Momento más cringe', 'El momento que duele de ver.', 11, '😬'),
  ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'mejor-collab', 'Mejor Collab', 'La mejor colaboración de la temporada.', 12, '🤝')
on conflict (slug) do update set
  name = excluded.name,
  description = excluded.description,
  sort_order = excluded.sort_order,
  icon = excluded.icon;

delete from public.votes;
delete from public.nominees;

insert into public.nominees (id, category_id, name, clip_url, clip_platform, sort_order)
select v.id::uuid, c.id, v.name, v.clip_url, 'twitch', v.sort_order
from (values
  ('20260100-0000-4000-8000-000000000001', 'momento-mas-pepega', 'rickrolleadavr', 'https://clips.twitch.tv/embed?clip=AgreeableMuddyEggplantStinkyCheese-dOWVnt0ly-4GPknk&parent=localhost', 1),
  ('20260100-0000-4000-8000-000000000002', 'momento-mas-pepega', 'yoma morico', 'https://clips.twitch.tv/embed?clip=EnergeticAcceptablePoxCoolStoryBro-D3Tz5rKdtB4UKi_V&parent=localhost', 2),
  ('20260100-0000-4000-8000-000000000003', 'momento-mas-pepega', 'No me iba a pasar nada chat *le pasa algo*', 'https://clips.twitch.tv/embed?clip=AwkwardFilthyKleeRedCoat-DPbzWn9vFz2-J2Ow&parent=localhost', 3),
  ('20260100-0000-4000-8000-000000000004', 'momento-mas-pepega', '"Ordeñar mi vida"', 'https://clips.twitch.tv/embed?clip=ArtsyBitterUdonTBCheesePull-eiA1SjhYyWRfn4sT&parent=localhost', 4),
  ('20260200-0000-4000-8000-000000000001', 'momento-mas-chistoso', 'C burla de la ciega', 'https://clips.twitch.tv/embed?clip=EntertainingAthleticCheesePeoplesChamp-7z_GlZdhkZt8Ceyw&parent=localhost', 1),
  ('20260200-0000-4000-8000-000000000002', 'momento-mas-chistoso', 'GemidIA', 'https://clips.twitch.tv/embed?clip=OutstandingSplendidCheddarFreakinStinkin-MzzHxeTTcBntw61R&parent=localhost', 2),
  ('20260200-0000-4000-8000-000000000003', 'momento-mas-chistoso', 'Clasista o Racis...', 'https://clips.twitch.tv/embed?clip=ExcitedPricklyRavenBudStar-TtJ5VBdRPW2udRZU&parent=localhost', 3),
  ('20260200-0000-4000-8000-000000000004', 'momento-mas-chistoso', 'El Timing mas Gay del Año', 'https://clips.twitch.tv/embed?clip=ObedientMiniatureChimpanzeeMau5-waZr07M-17Klqg3t&parent=localhost', 4),
  ('20260300-0000-4000-8000-000000000001', 'momento-mas-horny', 'Por esto condesa no nació con pixula xD', 'https://clips.twitch.tv/embed?clip=InquisitiveAwkwardKittenSeemsGood-kmVoNEzNZ0-PnHXZ&parent=localhost', 1),
  ('20260300-0000-4000-8000-000000000002', 'momento-mas-horny', 'conde los prefiere con barba', 'https://clips.twitch.tv/embed?clip=EmpathicEagerWormMau5-P14NexAVfyJM0K2N&parent=localhost', 2),
  ('20260300-0000-4000-8000-000000000003', 'momento-mas-horny', 'Quiero sepso violentooooo', 'https://clips.twitch.tv/embed?clip=RacyViscousRabbitRitzMitz-5-kimcTBAatyr8AR&parent=localhost', 3),
  ('20260300-0000-4000-8000-000000000004', 'momento-mas-horny', 'la verdadera razon por la que condesa juega esto *gime*', 'https://clips.twitch.tv/embed?clip=SolidPlayfulKathyPanicBasket-Zo19kHr_qKvOFdKp&parent=localhost', 4),
  ('20260400-0000-4000-8000-000000000001', 'mejor-fuera-de-contexto', 'Dicen que condesa tiene una buena koncha', 'https://clips.twitch.tv/embed?clip=SourChillyDelicataOhMyDog-3VwgCfIc3zDAs8C7&parent=localhost', 1),
  ('20260400-0000-4000-8000-000000000002', 'mejor-fuera-de-contexto', 'con que toque un dedo me vengo', 'https://clips.twitch.tv/embed?clip=SoftDelightfulWhaleItsBoshyTime-OSN9pugXiiehqF56&parent=localhost', 2),
  ('20260400-0000-4000-8000-000000000003', 'mejor-fuera-de-contexto', 'se me paró y ni lo supe', 'https://clips.twitch.tv/embed?clip=InspiringDelightfulStingraySwiftRage-57l2b9E5xqyjSWqL&parent=localhost', 3),
  ('20260400-0000-4000-8000-000000000004', 'mejor-fuera-de-contexto', 'me vale madre si entra en mi boca', 'https://clips.twitch.tv/embed?clip=EphemeralFurryTapirAsianGlow-2sEQCnmkk0_4MEki&parent=localhost', 4),
  ('20260500-0000-4000-8000-000000000001', 'momento-mas-toxico', 'me vale v*rg4 los niños de africa xD', 'https://clips.twitch.tv/embed?clip=HonorableLivelyHorseArgieB8-4pmCPPie4TYVUP2N&parent=localhost', 1),
  ('20260500-0000-4000-8000-000000000002', 'momento-mas-toxico', 'condeclasista anti peru xD', 'https://clips.twitch.tv/embed?clip=SoftBillowingRaccoonGivePLZ-7hqso06Vyjj7PCSy&parent=localhost', 2),
  ('20260500-0000-4000-8000-000000000003', 'momento-mas-toxico', 'shishasosvr te castiga', 'https://clips.twitch.tv/embed?clip=DistinctNeighborlyDootPanicVis-KEOggtNjpMNzvhzN&parent=localhost', 3),
  ('20260500-0000-4000-8000-000000000004', 'momento-mas-toxico', 'TOOPITAAAAAAAAA!!!', 'https://clips.twitch.tv/embed?clip=AffluentFrigidMoonOneHand-5SbjKbU2o7NGcmBx&parent=localhost', 4),
  ('20260600-0000-4000-8000-000000000001', 'momento-mas-pront', 'el mejor aim del gaming', 'https://clips.twitch.tv/embed?clip=KindAnnoyingPuppyImGlitch-YSGLl8WHU1L-DNeW&parent=localhost', 1),
  ('20260600-0000-4000-8000-000000000002', 'momento-mas-pront', 'esta es la buena xD', 'https://clips.twitch.tv/embed?clip=MoistImpartialWheelDoggo-Wbs5eDEFPAGiz0pI&parent=localhost', 2),
  ('20260600-0000-4000-8000-000000000003', 'momento-mas-pront', 'si me hablan digan que no estoy *se muere*', 'https://clips.twitch.tv/embed?clip=ShakingDeadPlumTheRinger-ujchX9dmgriGKyVs&parent=localhost', 3),
  ('20260600-0000-4000-8000-000000000004', 'momento-mas-pront', 'Condesa es el peak del gaming, otra vez xD', 'https://clips.twitch.tv/embed?clip=FunCourageousCrabsRalpherZ-ay5BfMCm8DuVD34I&parent=localhost', 4),
  ('20260700-0000-4000-8000-000000000001', 'momento-mas-pro', 'Ni ella se lo CREE!', 'https://clips.twitch.tv/embed?clip=WildCuteJackalVoteNay-89kCJg7D5S0EWQHD&parent=localhost', 1),
  ('20260700-0000-4000-8000-000000000002', 'momento-mas-pro', 'A la Primera?!!!', 'https://clips.twitch.tv/embed?clip=StylishAmorphousDiamondAMPEnergy-HLkafNUdntL4W_6s&parent=localhost', 2),
  ('20260700-0000-4000-8000-000000000003', 'momento-mas-pro', 'Ella si la pone!', 'https://clips.twitch.tv/embed?clip=AmazingPolishedTriangleStinkyCheese-SVQ3gTW-W0imHI9u&parent=localhost', 3),
  ('20260700-0000-4000-8000-000000000004', 'momento-mas-pro', 'Penta Kill...contra Bots', 'https://clips.twitch.tv/embed?clip=NaiveCourageousEggPogChamp-dDna8R2up20KqXpY&parent=localhost', 4),
  ('20260800-0000-4000-8000-000000000001', 'mejor-grito', 'ven y sana mi doloooaaaaaah', 'https://clips.twitch.tv/embed?clip=RacyBitterThymeDAESuppy-gltVx0KOXUs8O9YV&parent=localhost', 1),
  ('20260800-0000-4000-8000-000000000002', 'mejor-grito', 'por jugarle al vrguitas xD', 'https://clips.twitch.tv/embed?clip=ProtectiveGlamorousJellyfishLitFam-vj8vmM0A3a3tX5qI&parent=localhost', 2),
  ('20260800-0000-4000-8000-000000000003', 'mejor-grito', 'Valiendo Ñonga el Sigilo', 'https://clips.twitch.tv/embed?clip=SarcasticAffluentTarsierRaccAttack-9H3EiMuRBcPn1h7n&parent=localhost', 3),
  ('20260800-0000-4000-8000-000000000004', 'mejor-grito', 'Te electrocutaste Condesa', 'https://clips.twitch.tv/embed?clip=PolishedBelovedOcelotMVGame-3kt0liZwaQLBrHpU&parent=localhost', 4),
  ('20260900-0000-4000-8000-000000000001', 'momento-mas-esquizo', 'Condesa se la dobla, osea hace doblaje', 'https://clips.twitch.tv/embed?clip=ImpartialAwkwardCroissantCharlietheUnicorn-lTD2LbdkEQ_aA1Tq&parent=localhost', 1),
  ('20260900-0000-4000-8000-000000000002', 'momento-mas-esquizo', 'cuando el demonio te hace gogogo', 'https://clips.twitch.tv/embed?clip=MushyAgileWitchBIRB-BbIg5mCWi8hba7eu&parent=localhost', 2),
  ('20260900-0000-4000-8000-000000000003', 'momento-mas-esquizo', 'MI INMERSIOOOOOON!!!', 'https://clips.twitch.tv/embed?clip=PatientBetterDadDatSheffy-wQsQXqFGU5mZiqJa&parent=localhost', 3),
  ('20260900-0000-4000-8000-000000000004', 'momento-mas-esquizo', 'yo cuando canto en la ducha', 'https://clips.twitch.tv/embed?clip=TubularRenownedFlyFrankerZ-Y6ZWFUrtLNy0qdWM&parent=localhost', 4),
  ('20261000-0000-4000-8000-000000000001', 'momento-mas-dislexico', 'me la peló!', 'https://clips.twitch.tv/embed?clip=ColdVastChimpanzeeAsianGlow-7HQj3lmNJnznBz9q&parent=localhost', 1),
  ('20261000-0000-4000-8000-000000000002', 'momento-mas-dislexico', 'm*m4das las que les vamos a dar', 'https://clips.twitch.tv/embed?clip=StupidInexpensiveHorseSaltBae-5RNOG89PYoMYWWvl&parent=localhost', 2),
  ('20261000-0000-4000-8000-000000000003', 'momento-mas-dislexico', 'y que tu miraba ya estaba llenandome aiñ', 'https://clips.twitch.tv/embed?clip=DistinctFurryButterflyPogChamp-6vvDM-pFLHebhy1r&parent=localhost', 3),
  ('20261000-0000-4000-8000-000000000004', 'momento-mas-dislexico', 'del frasco se prende - condesa 2026', 'https://clips.twitch.tv/embed?clip=NimbleFuriousBarracudaSMOrc-A_cORaAwBuGdVvno&parent=localhost', 4),
  ('20261100-0000-4000-8000-000000000001', 'momento-mas-cringe', 'Señora de 60 años se cree Perro', 'https://clips.twitch.tv/embed?clip=SassySuperHorseradishPRChase-OAu99OA73n17L404&parent=localhost', 1),
  ('20261100-0000-4000-8000-000000000002', 'momento-mas-cringe', 'Aaaah papuuu. Un gemi2 digno de LA GRASA', 'https://clips.twitch.tv/embed?clip=FamousColorfulWeaselNerfRedBlaster-kEcvA1dZXtbYX9mQ&parent=localhost', 2),
  ('20261100-0000-4000-8000-000000000003', 'momento-mas-cringe', 'Le gusta Morder Bolas dice', 'https://clips.twitch.tv/embed?clip=CooperativeShyHamburgerDxAbomb-ZnQsUYUrZhURj37m&parent=localhost', 3),
  ('20261100-0000-4000-8000-000000000004', 'momento-mas-cringe', 'Llamen a su Terapeuta...', 'https://clips.twitch.tv/embed?clip=CrispyRockyWitchLitFam-xVQThz_e9M8i2PME&parent=localhost', 4),
  ('20261200-0000-4000-8000-000000000001', 'mejor-collab', 'Attack on Chichis', 'https://clips.twitch.tv/embed?clip=BetterStrangeOysterVoHiYo-_W_Y_R2Fi-nlnPS8&parent=localhost', 1),
  ('20261200-0000-4000-8000-000000000002', 'mejor-collab', 'La Misma gota de Cu...digo Agua', 'https://clips.twitch.tv/embed?clip=ThirstyHeartlessOpossumFrankerZ-q_7Hov4ozl-wncwE&parent=localhost', 2),
  ('20261200-0000-4000-8000-000000000003', 'mejor-collab', 'Victoria y c0ito xD', 'https://clips.twitch.tv/embed?clip=PlacidTenuousRatCoolStoryBro-duswQzWwL5DbQ4eB&parent=localhost', 3),
  ('20261200-0000-4000-8000-000000000004', 'mejor-collab', 'un buen brrr en el bubarice', 'https://clips.twitch.tv/embed?clip=OddLachrymoseQuailNerfRedBlaster-2u4KH5EVq2Mi5RMG&parent=localhost', 4)
) as v(id, slug, name, clip_url, sort_order)
join public.categories c on c.slug = v.slug;

delete from public.highlights;
insert into public.highlights (kind, category_slug, title, clip_url) values
  ('mention', 'momento-mas-chistoso', 'Estoy ciega por ver tanto p0lno xD', 'https://clips.twitch.tv/embed?clip=JazzyHumbleCattleTTours-kbROy8JyX1NV8kca&parent=localhost'),
  ('mention', 'momento-mas-horny', 'Le Urge sepsoooo *se pone tite*', 'https://clips.twitch.tv/embed?clip=AbnegateRepleteMochaKlappa-hVQcv4XGBzd6kG9k&parent=localhost'),
  ('mention', 'mejor-fuera-de-contexto', 'me estan llenando de leche', 'https://clips.twitch.tv/embed?clip=BoringObliqueCaterpillarSMOrc-tbuWBV0WcEytwA7F&parent=localhost'),
  ('mention', 'momento-mas-toxico', 'Tu Vieja la Toxica', 'https://clips.twitch.tv/embed?clip=ThankfulSuaveSparrowDeIlluminati-p_Zi3QbIH8piYktN&parent=localhost'),
  ('mention', 'momento-mas-esquizo', 'DuckDesa Cocainómana', 'https://clips.twitch.tv/embed?clip=EnjoyableSmellyCourgetteHassanChop-SxVjQhnu1KNhkAMp&parent=localhost'),
  ('mention', 'momento-mas-dislexico', 'Estrategias Venideras', 'https://clips.twitch.tv/embed?clip=BenevolentColdbloodedClipzJonCarnage-Lm_BbVz5NjkhCOWz&parent=localhost'),
  ('mention', 'mejor-collab', 'ha llegado el verANO!', 'https://clips.twitch.tv/embed?clip=SlipperyBoredLatteM4xHeh-3ZuQhX8eQGR1GrBK&parent=localhost'),
  ('clip_of_year', null, 'el mejor aim del gaming', 'https://clips.twitch.tv/embed?clip=KindAnnoyingPuppyImGlitch-YSGLl8WHU1L-DNeW&parent=localhost');

commit;

-- Comprobación: debe mostrar 12 categorías con 4 nominados cada una.
select c.sort_order, c.name, count(n.id) as nominados
from public.categories c
left join public.nominees n on n.category_id = c.id
group by c.id
order by c.sort_order;
