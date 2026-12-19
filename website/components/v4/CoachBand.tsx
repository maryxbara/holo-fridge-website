import Reveal from "../Reveal";
import { type Locale } from "@/lib/i18n";

/**
 * "With your coach" (16 Dec 2026): the client side of LEGRAM Coach on holofridge.com.
 * A client sent here from a trainer's page sees the same promise, not a general fridge page.
 * Copy lives here, not in home-v4.ts, so it does not touch the copy being edited there.
 */
type Copy = { eyebrow: string; t1: string; t2: string; body: string; steps: string[]; code: string; notYet: string };

const COPY: Record<Locale, Copy> = {
  en: {"eyebrow": "Holo × LEGRAM Coach", "t1": "Your coach writes the plan.", "t2": "Holo puts it in your kitchen.", "body": "Connect with your trainer's code. Meals become recipes from what you already have, the shopping list fills itself, and your coach sees only what you choose.", "steps": ["The plan arrives", "Recipes from your fridge", "You choose what is shared"], "code": "Have a code? Open Holo, then Trainer.", "notYet": "Coach not on LEGRAM yet?"},
  uk: {"eyebrow": "Holo × LEGRAM Coach", "t1": "Тренер складає план.", "t2": "Holo приносить його на вашу кухню.", "body": "Під'єднайтеся кодом тренера. Страви стають рецептами з того, що вже є, список покупок складається сам, а тренер бачить лише те, що ви обираєте.", "steps": ["План надходить", "Рецепти з вашого холодильника", "Ви обираєте, чим ділитися"], "code": "Маєте код? Відкрийте Holo, далі «Тренер».", "notYet": "Вашого тренера ще немає в LEGRAM?"},
  ro: {"eyebrow": "Holo × LEGRAM Coach", "t1": "Antrenorul scrie planul.", "t2": "Holo îl aduce în bucătăria ta.", "body": "Conectează-te cu codul antrenorului. Mesele devin rețete din ce ai deja, lista de cumpărături se completează singură, iar antrenorul vede doar ce alegi tu.", "steps": ["Planul sosește", "Rețete din frigiderul tău", "Tu alegi ce împarți"], "code": "Ai un cod? Deschide Holo, apoi Antrenor.", "notYet": "Antrenorul tău nu e încă pe LEGRAM?"},
  pl: {"eyebrow": "Holo × LEGRAM Coach", "t1": "Trener pisze plan.", "t2": "Holo przenosi go do twojej kuchni.", "body": "Połącz się kodem trenera. Posiłki stają się przepisami z tego, co już masz, lista zakupów uzupełnia się sama, a trener widzi tylko to, co wybierzesz.", "steps": ["Plan przychodzi", "Przepisy z twojej lodówki", "Ty decydujesz, co udostępniasz"], "code": "Masz kod? Otwórz Holo, potem Trener.", "notYet": "Twojego trenera nie ma jeszcze w LEGRAM?"},
  de: {"eyebrow": "Holo × LEGRAM Coach", "t1": "Dein Coach schreibt den Plan.", "t2": "Holo bringt ihn in deine Küche.", "body": "Verbinde dich mit dem Code deines Trainers. Mahlzeiten werden zu Rezepten aus dem, was du schon hast, die Einkaufsliste füllt sich selbst, und dein Coach sieht nur, was du freigibst.", "steps": ["Der Plan kommt an", "Rezepte aus deinem Kühlschrank", "Du entscheidest, was geteilt wird"], "code": "Du hast einen Code? Öffne Holo, dann Trainer.", "notYet": "Dein Coach ist noch nicht bei LEGRAM?"},
  es: {"eyebrow": "Holo × LEGRAM Coach", "t1": "Tu entrenador escribe el plan.", "t2": "Holo lo lleva a tu cocina.", "body": "Conéctate con el código de tu entrenador. Las comidas se convierten en recetas con lo que ya tienes, la lista de la compra se llena sola y tu entrenador solo ve lo que eliges.", "steps": ["Llega el plan", "Recetas de tu nevera", "Tú eliges qué compartir"], "code": "¿Tienes un código? Abre Holo y luego Entrenador.", "notYet": "¿Tu entrenador aún no está en LEGRAM?"},
  it: {"eyebrow": "Holo × LEGRAM Coach", "t1": "Il tuo coach scrive il piano.", "t2": "Holo lo porta nella tua cucina.", "body": "Collegati con il codice del tuo trainer. I pasti diventano ricette con ciò che hai già, la lista della spesa si compila da sola e il coach vede solo ciò che scegli.", "steps": ["Arriva il piano", "Ricette dal tuo frigo", "Scegli tu cosa condividere"], "code": "Hai un codice? Apri Holo, poi Trainer.", "notYet": "Il tuo coach non è ancora su LEGRAM?"},
  fr: {"eyebrow": "Holo × LEGRAM Coach", "t1": "Votre coach écrit le plan.", "t2": "Holo l'apporte dans votre cuisine.", "body": "Connectez-vous avec le code de votre coach. Les repas deviennent des recettes avec ce que vous avez déjà, la liste de courses se remplit seule et votre coach ne voit que ce que vous choisissez.", "steps": ["Le plan arrive", "Des recettes de votre frigo", "Vous choisissez ce qui est partagé"], "code": "Vous avez un code ? Ouvrez Holo, puis Coach.", "notYet": "Votre coach n'est pas encore sur LEGRAM ?"},
  ru: {"eyebrow": "Holo × LEGRAM Coach", "t1": "Тренер составляет план.", "t2": "Holo приносит его на вашу кухню.", "body": "Подключитесь кодом тренера. Блюда становятся рецептами из того, что уже есть, список покупок собирается сам, а тренер видит только то, что вы выбираете.", "steps": ["План приходит", "Рецепты из вашего холодильника", "Вы решаете, чем делиться"], "code": "Есть код? Откройте Holo, затем «Тренер».", "notYet": "Вашего тренера ещё нет в LEGRAM?"},
  lt: {"eyebrow": "Holo × LEGRAM Coach", "t1": "Treneris sudaro planą.", "t2": "Holo atneša jį į jūsų virtuvę.", "body": "Prisijunkite su trenerio kodu. Patiekalai virsta receptais iš to, ką jau turite, pirkinių sąrašas pildosi pats, o treneris mato tik tai, ką pasirenkate.", "steps": ["Planas atkeliauja", "Receptai iš jūsų šaldytuvo", "Jūs renkatės, kuo dalytis"], "code": "Turite kodą? Atidarykite Holo, tada „Treneris“.", "notYet": "Jūsų trenerio dar nėra LEGRAM?"},
  nl: {"eyebrow": "Holo × LEGRAM Coach", "t1": "Je coach schrijft het plan.", "t2": "Holo brengt het naar je keuken.", "body": "Koppel met de code van je trainer. Maaltijden worden recepten met wat je al hebt, de boodschappenlijst vult zichzelf en je coach ziet alleen wat jij kiest.", "steps": ["Het plan komt binnen", "Recepten uit je koelkast", "Jij kiest wat je deelt"], "code": "Heb je een code? Open Holo, dan Trainer.", "notYet": "Je coach zit nog niet op LEGRAM?"},
  sv: {"eyebrow": "Holo × LEGRAM Coach", "t1": "Din coach skriver planen.", "t2": "Holo tar den till ditt kök.", "body": "Koppla med din tränares kod. Måltider blir recept av det du redan har, inköpslistan fyller sig själv och din coach ser bara det du väljer.", "steps": ["Planen kommer", "Recept från ditt kylskåp", "Du väljer vad som delas"], "code": "Har du en kod? Öppna Holo, sedan Tränare.", "notYet": "Är din coach inte på LEGRAM än?"},
  da: {"eyebrow": "Holo × LEGRAM Coach", "t1": "Din coach skriver planen.", "t2": "Holo bringer den ud i dit køkken.", "body": "Forbind med din træners kode. Måltider bliver til opskrifter med det, du allerede har, indkøbslisten fylder sig selv, og din coach ser kun det, du vælger.", "steps": ["Planen kommer", "Opskrifter fra dit køleskab", "Du vælger, hvad der deles"], "code": "Har du en kode? Åbn Holo og derefter Træner.", "notYet": "Er din coach ikke på LEGRAM endnu?"},
  fi: {"eyebrow": "Holo × LEGRAM Coach", "t1": "Valmentajasi kirjoittaa suunnitelman.", "t2": "Holo tuo sen keittiöösi.", "body": "Yhdistä valmentajasi koodilla. Ateriat muuttuvat resepteiksi siitä, mitä sinulla jo on, ostoslista täyttyy itsestään ja valmentaja näkee vain sen, minkä valitset.", "steps": ["Suunnitelma saapuu", "Reseptit jääkaapistasi", "Sinä valitset, mitä jaetaan"], "code": "Onko sinulla koodi? Avaa Holo ja sitten Valmentaja.", "notYet": "Eikö valmentajasi ole vielä LEGRAMissa?"},
  pt: {"eyebrow": "Holo × LEGRAM Coach", "t1": "O teu treinador escreve o plano.", "t2": "O Holo leva-o para a tua cozinha.", "body": "Liga-te com o código do teu treinador. As refeições tornam-se receitas com o que já tens, a lista de compras enche-se sozinha e o treinador só vê o que escolheres.", "steps": ["O plano chega", "Receitas do teu frigorífico", "Tu escolhes o que partilhas"], "code": "Tens um código? Abre o Holo e depois Treinador.", "notYet": "O teu treinador ainda não está no LEGRAM?"},
};

export default function CoachBand({ locale }: { locale: Locale }) {
  const c = COPY[locale] ?? COPY.en;
  return (
    <section id="coach" className="v4 relative px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <Reveal y={18}>
          <p className="text-center text-xs font-medium uppercase tracking-[0.22em] opacity-60">{c.eyebrow}</p>
        </Reveal>
        <Reveal delay={0.06} y={18}>
          <h2 className="v4-h2 mt-4 text-center">{c.t1} <span className="v4-grad">{c.t2}</span></h2>
        </Reveal>
        <Reveal delay={0.12} y={18}>
          <p className="v4-lead mx-auto mt-5 max-w-2xl text-center">{c.body}</p>
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {c.steps.map((s, i) => (
            <Reveal key={s} delay={0.16 + i * 0.06} y={18}>
              <div className="v4-card h-full">
                <p className="v4-grad text-sm font-semibold">0{i + 1}</p>
                <p className="mt-3 text-lg font-medium leading-snug">{s}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.34} y={18}>
          <p className="v4-lead mt-10 text-center text-base">
            {c.code}
            <span className="mx-3 opacity-40">·</span>
            {c.notYet}{" "}
            <a href="https://legramcoach.com/?from=holofridge" className="v4-grad font-medium" rel="noopener">legramcoach.com</a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
