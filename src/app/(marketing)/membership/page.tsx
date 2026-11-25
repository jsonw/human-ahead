import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BarChart3, BookOpen, Check, Clock, Globe, Hammer, Lightbulb, Minus, X } from "lucide-react";
import { AssetStack } from "@/components/marketing/AssetStack";
import { CtaBand } from "@/components/marketing/CtaBand";
import { FAQ } from "@/components/marketing/FAQ";
import { FIRST_LESSON } from "@/components/marketing/funnel";
import { HeroScene } from "@/components/marketing/HeroScene";
import { StickyCta } from "@/components/marketing/StickyCta";
import { VisibilityPreview } from "@/components/marketing/VisibilityPreview";
import { Eyebrow } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { getPlan, yearlyAsMonthly } from "@/config/pricing";
import { lessonCount, publishedCourses } from "@/content/courses";
import { playbooks } from "@/content/playbooks";
import { JsonLd, breadcrumbLd, faqLd } from "@/lib/seo";
import { formatEuro } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Membership: AI leren én toepassen in je bedrijf",
  description: "Praktische AI-cursussen voor ondernemers: korte lessen waarin je ziet hoe het werkt, eindprojecten voor je eigen bedrijf, templates, SEO en GEO, AI Visibility en tools om te meten wat werkt.",
  alternates: { canonical: "/membership" },
};

const ahead = getPlan("ahead");
const perMonth = yearlyAsMonthly(ahead)!;
const teams = getPlan("teams");
const lessons = publishedCourses.reduce((n, c) => n + lessonCount(c), 0);

const pains = [
  ["Ik gebruik ChatGPT, maar eigenlijk als betere Google.", "Systematisch werken: briefings, patronen, een assistent die je bedrijf kent."],
  ["Iedereen heeft het over GEO. Wat moet ik aan mijn site veranderen?", "Cursus + audit + actieplan. Je weet welke pagina eerst."],
  ["Ik wil automatiseren, maar waar begin ik?", "Van proces uittekenen tot werkende workflow met noodstop."],
  ["Mijn AI-content klinkt als iedereen.", "Stemprofiel en productiesysteem. Jouw stem, niet die van het model."],
  ["Komen er klanten via ChatGPT bij mij?", "AI-verkeer en -zichtbaarheid, apart gemeten. Eerlijk over wat niet meetbaar is."],
  ["Twintig tools gezien, nog geen keuze.", "Beslissen vóór tools, op criteria die blijven gelden."],
];

const comparison = [
  ["Gestructureerde leerlijn", "—", "✓", "—", "✓"],
  ["Hands-on implementatie", "wisselt", "soms", "—", "✓"],
  ["Eindprojecten voor je bedrijf", "—", "soms", "—", "✓"],
  ["Doorlopend bijgewerkt", "✓", "—", "✓", "✓"],
  ["AI visibility en traffic", "—", "—", "soms", "✓"],
  ["GEO-audit met actieplan", "—", "—", "soms", "✓"],
  ["Implementatievoortgang", "—", "—", "—", "✓"],
  ["Live sessies", "—", "soms", "—", "Pro, binnenkort"],
  ["Gratis", "✓", "—", "soms", "Explore"],
];

const faq = [
  { q: "Is Human Ahead geschikt als ik nog weinig van AI weet?", a: "Ja. Begin met 'AI voor ondernemers' en de route 'Start hier'. Je hebt een laptop en een gratis AI-assistent nodig, meer niet." },
  { q: "Is het ook nuttig als ik ChatGPT al dagelijks gebruik?", a: "Ja. De meeste dagelijkse gebruikers werken nog met losse prompts. Human Ahead gaat over het deel ná de prompt: implementatie, workflows, meting en strategie." },
  { q: "Welke AI-tools behandelen jullie?", a: "Eerst principes, dan tools. ChatGPT, Claude, Gemini, Copilot, Perplexity, n8n, Make, Lovable en Supabase zijn de voorbeelden; je leert kiezen op criteria die blijven gelden als de namen veranderen." },
  { q: "Hoe ziet een les eruit?", a: "Elke les begint met een diagram dat zich stap voor stap opbouwt, met een korte uitleg bij elke stap. Daaronder staat de verdieping om te lezen. Daarna volgen opdrachten voor je eigen bedrijf, templates, quizzen en per cursus een eindproject." },
  { q: "Kan ik maandelijks opzeggen?", a: "Maandabonnementen zijn maandelijks opzegbaar. Jaarabonnementen lopen een jaar. De voorwaarden staan in de algemene voorwaarden." },
  { q: "Blijf ik toegang houden?", a: "Zolang je lidmaatschap actief is. Certificaten en gedownloade projecten blijven van jou." },
  { q: "Kan Human Ahead garanderen dat ik in ChatGPT genoemd word?", a: "Nee. Niemand kan dat. We helpen je vindbaarheid verbeteren en meten waarneembare zichtbaarheid; opname in AI-antwoorden is niet te garanderen." },
  { q: "Kunnen jullie al mijn verkeer vanuit AI meten?", a: "Nee. Alleen verkeer dat technisch als verwijzing herkenbaar is. Daarom meten we AI-verkeer en AI-zichtbaarheid apart." },
  { q: "Is dit ook geschikt voor teams?", a: "Ja. Human Ahead Teams geeft alle content aan ieder teamlid, met routes per rol, voortgang en certificaten." },
  { q: "Kan ik eerst een les proberen?", a: "Ja. De eerste les van elke cursus is gratis en werkt zonder account." },
  { q: "Krijg ik een certificaat?", a: "Ja, voor elke afgeronde cursus, met een verificatielink die je zelf aan of uit zet." },
];

export default function MembershipPage() {
  return (
    <>
      <JsonLd data={[breadcrumbLd([{ name: "Home", path: "/" }, { name: "Membership", path: "/membership" }]), faqLd(faq)]} />
      <StickyCta label={`Word Ahead · ${formatEuro(ahead.yearly!)}/jaar`} href="/register?plan=ahead" />

      {/* Hero */}
      <section className="px-5 pb-16 pt-14 sm:px-8 sm:pt-20 lg:pb-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1fr]">
            <Reveal>
              <Eyebrow>Human Ahead Membership</Eyebrow>
              <h1 className="mt-5 font-display text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.03em] sm:text-6xl lg:text-[4.25rem]">
                Laat AI voor je bedrijf werken.{" "}
                <span className="mt-1 block text-ink-peach">Niet andersom.</span>
              </h1>
              <p className="mt-7 max-w-lg text-lead text-fg-muted">
                Korte lessen waarin je ziet hoe het werkt, een eindproject per cursus, templates en de tools om te zien wat het oplevert.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-start">
                <div className="flex flex-col">
                  <Button href={FIRST_LESSON.href} size="lg">
                    {FIRST_LESSON.label}
                    <ArrowRight className="size-4" aria-hidden />
                  </Button>
                  <span className="mt-2 text-ui text-fg-muted">{FIRST_LESSON.note}</span>
                </div>
                <Button href="/register?plan=ahead" variant="secondary" size="lg">
                  Word Ahead
                </Button>
              </div>
              <p className="mt-6 text-copy text-fg-muted">Ahead: {formatEuro(perMonth, 2)} per maand bij jaarlijkse betaling.</p>
              <p className="mt-2 font-mono text-label uppercase text-fg-muted">
                {publishedCourses.length} cursussen · {lessons} lessen · Eindproject per cursus · Templates · AI Visibility
              </p>
            </Reveal>
            <Reveal delay={200} distance={32}>
              <HeroScene />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Problem, short */}
      <Section className="pt-0 sm:pt-0">
        <SectionHeading title={<>Je hoeft niet nóg meer over AI te lezen.<br /><span className="text-fg-muted">Je moet weten wat je ermee gaat doen.</span></>} size="lg" align="center" />
        <div className="mt-12 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {pains.map(([q, a], i) => (
            <Reveal key={q} delay={i * 50}>
              <div className="surface h-full p-5">
                <p className="font-display text-base font-semibold leading-snug">&ldquo;{q}&rdquo;</p>
                <p className="mt-3 border-t border-line pt-3 text-copy text-fg-muted">{a}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Four stages: licht, de enige donkere band is de CtaBand onderaan. */}
      <Section className="pt-0 sm:pt-0">
        <SectionHeading eyebrow="Waarom een membership" title={<>Een cursus stopt na de laatste les.<br /><span className="text-fg-muted">Human Ahead begint daar pas.</span></>} size="lg" />
        <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[
            [BookOpen, "Leren", "Zie hoe het werkt, en wanneer je iets juist níet gebruikt."],
            [Hammer, "Bouwen", "Templates, bouwlessen en een eindproject per cursus."],
            [BarChart3, "Meten", "AI-verkeer, zichtbaarheid, citaties en je voortgang."],
            [Lightbulb, "Verbeteren", "Elke bevinding wijst naar de les die het oplost."],
          ].map(([Icon, t, d], i) => {
            const StageIcon = Icon as typeof BookOpen;
            return (
              <li key={String(t)} className="h-full">
                <Reveal delay={i * 70} className="h-full">
                  <div className="surface h-full p-5">
                    <div className="flex items-center justify-between">
                      <StageIcon className="size-5" aria-hidden />
                      <span className="font-mono text-label tabular-nums text-fg-muted">{String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <h3 className="mt-4 font-display text-h3 font-semibold">{String(t)}</h3>
                    <p className="mt-1 text-copy text-fg-muted">{String(d)}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </Section>

      {/* Wat je overhoudt: één keer, met de negen eindproducten. */}
      <Section id="includes" className="pt-0 sm:pt-0">
        <SectionHeading
          eyebrow="Wat je overhoudt"
          title="Negen dingen die in je bedrijf blijven staan."
          intro="Elke cursus eindigt met een eindproject: een assistent die klinkt als jij, een dienstenpagina die een echte vraag beantwoordt, een workflow die je inbox sorteert, een A4 met afspraken."
          action={
            <Button href="/courses" variant="secondary">
              Bekijk de cursussen
              <ArrowRight className="size-4" aria-hidden />
            </Button>
          }
        />
        <div className="mt-10"><AssetStack /></div>
      </Section>

      {/* Visibility */}
      <Section id="visibility" className="scroll-mt-20 pt-0 sm:pt-0">
        <div className="surface p-5 sm:p-8 lg:p-10">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
            <div>
              <SectionHeading eyebrow="AI Visibility" title="Zie of AI jouw bedrijf ziet." intro="Steeds meer klanten vragen het eerst aan een assistent. Verkeer en zichtbaarheid, apart gemeten." />
              <ul className="mt-6 grid gap-3">
                {[["Traffic", "Bezoek vanuit herkenbare AI-bronnen."], ["Mentions", "Hoe vaak je merk voorkomt in gemonitorde antwoorden."], ["Citations", "Welke pagina's als bron worden gebruikt."]].map(([t, d]) => (
                  <li key={t} className="flex gap-3 border-l-2 border-line pl-4"><span className="w-20 shrink-0 font-display text-copy font-semibold">{t}</span><span className="text-copy text-fg-muted">{d}</span></li>
                ))}
              </ul>
              <p className="mt-5 text-ui text-fg-muted">Niet iedere AI-interactie is als verwijzing meetbaar. Daarom twee metingen, en nooit een claim over het hele internet.</p>
            </div>
            <Reveal distance={28}><VisibilityPreview /></Reveal>
          </div>
          <ul className="mt-10 flex flex-wrap gap-2" aria-label="Waar AI over je bedrijf leert">
            {["Website", "Google Business Profile", "LinkedIn", "YouTube", "Reviews", "Directories", "Bronnen van derden"].map((c) => (
              <li key={c} className="flex items-center gap-2 rounded-full border border-line bg-bg px-3 py-1.5 text-ui"><Globe className="size-3.5 shrink-0 text-info-text" aria-hidden />{c}</li>
            ))}
          </ul>
          <p className="mt-3 text-ui text-fg-muted">AI leert niet alleen van je website. Het doel is een consistente aanwezigheid die mensen én systemen begrijpen.</p>
        </div>
      </Section>

      {/* Playbooks + toolkit */}
      <Section className="pt-0 sm:pt-0">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Playbooks" title="Geen idee waar te beginnen? Pak een playbook." />
            <ul className="mt-6 space-y-2">
              {playbooks.slice(0, 4).map((p) => (
                <li key={p.slug}>
                  <Link href={`/playbooks/${p.slug}`} className="surface flex items-center justify-between gap-3 p-4 transition-colors hover:border-line-strong">
                    <span><span className="block font-display text-copy font-semibold">{p.title}</span><span className="block text-ui text-fg-muted">{p.subtitle}</span></span>
                    <span className="inline-flex shrink-0 items-center gap-1 font-mono text-label text-fg-muted"><Clock className="size-3" aria-hidden />{p.minutes} min</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow="Toolkit" title="Alles binnen handbereik." />
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {[["Templates", "Kant-en-klare canvassen"], ["Prompt library", "Herbruikbare instructies"], ["Checklists", "Vóór publiceren of automatiseren"], ["Frameworks", "Betere beslissingen"], ["Tool directory", "Welke tool voor welk werk"], ["Begrippen", "AI zonder jargon"]].map(([t, d]) => (
                <li key={t} className="surface p-3.5"><p className="font-display text-copy font-semibold">{t}</p><p className="text-ui text-fg-muted">{d}</p></li>
              ))}
            </ul>
            <p className="surface mt-5 p-4 text-copy text-fg-muted"><span className="font-medium text-fg">Doorlopend bijgewerkt.</span> Elke cursus toont wanneer hij is gecontroleerd. Tijdgevoelige vergelijkingen zijn gedateerd.</p>
          </div>
        </div>
      </Section>

      {/* For whom + not for */}
      <Section className="pt-0 sm:pt-0">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Voor wie" title="Gebouwd voor mensen met een bedrijf." />
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {[["Starter", "Professioneel werken zonder groot team."], ["Zzp'er", "AI versnelt je werk, vervangt je expertise niet."], ["Klein bedrijf", "Slimmer automatiseren, kennis beter organiseren."], ["MKB", "AI-vaardigheid als onderdeel van hoe je werkt."]].map(([t, d]) => (
                <li key={t} className="surface p-4"><p className="font-display text-copy font-semibold">{t}</p><p className="mt-1 text-ui text-fg-muted">{d}</p></li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow="Eerlijk" title="Niet voor iedereen." />
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <ul className="surface space-y-2 border-edge p-4 text-copy" aria-label="Past bij je als">
                {["Je wilt AI praktisch inzetten", "Je verbetert zelf dingen", "Je wilt begrijpen wat je gebruikt"].map((t) => <li key={t} className="flex gap-2"><Check className="mt-1 size-4 shrink-0 text-ok-text" aria-hidden />{t}</li>)}
              </ul>
              <ul className="surface space-y-2 p-4 text-copy text-fg-muted" aria-label="Past niet als je zoekt naar">
                {["Alleen de nieuwste AI-nieuwtjes", "'Eén prompt waarmee je rijk wordt'", "Alles volledig uitbesteden"].map((t) => <li key={t} className="flex gap-2"><X className="mt-1 size-4 shrink-0 text-error-text" aria-hidden />{t}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* Comparison */}
      <Section className="pt-0 sm:pt-0">
        <SectionHeading eyebrow="Waarom Human Ahead" title="Eerlijk vergeleken." intro="Human Ahead wint niet elke rij. Dat hoeft ook niet." />
        <div className="mt-10 overflow-x-auto rounded-card border border-line bg-bg-elevated">
          <table className="w-full min-w-[36rem] border-collapse text-left text-ui">
            <thead><tr className="border-b border-line"><th className="px-4 py-3 font-medium text-fg-muted"><span className="sr-only">Onderdeel</span></th><th className="px-4 py-3 font-medium">YouTube</th><th className="px-4 py-3 font-medium">Cursus</th><th className="px-4 py-3 font-medium">AI-tool</th><th className="px-4 py-3 font-semibold">Human Ahead</th></tr></thead>
            <tbody>
              {comparison.map(([r, ...cells]) => (
                <tr key={r} className="border-t border-line"><th scope="row" className="px-4 py-3 font-medium">{r}</th>{cells.map((c, i) => <td key={i} className={i === 3 ? "px-4 py-3 font-medium" : "px-4 py-3 text-fg-muted"}>{c === "—" ? <Minus className="size-4 text-fg-muted" aria-label="nee" /> : c}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* De prijzen staan één keer op de site: op /pricing. Hier de samenvatting. */}
      <Section id="pricing" className="pt-0 sm:pt-0">
        <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
          <div className="surface p-6 sm:p-8">
            <Eyebrow>Prijzen</Eyebrow>
            <h2 className="mt-3 font-display text-h2 font-semibold">Explore is gratis. Ahead is {formatEuro(ahead.yearly!)} per jaar.</h2>
            <p className="mt-3 text-copy text-fg-muted">
              Dat is {formatEuro(perMonth, 2)} per maand bij jaarbetaling, of {formatEuro(ahead.monthly!)} per maand als je liever per maand betaalt. We garanderen geen besparingen, rankings of leads: wat het oplevert, hangt af van hoe je het toepast.
            </p>
            <div className="mt-6">
              <Button href="/pricing" variant="secondary">
                Vergelijk alle abonnementen
                <ArrowRight className="size-4" aria-hidden />
              </Button>
            </div>
          </div>
          <div className="surface p-6 sm:p-8">
            <Eyebrow>Niet alleen jij</Eyebrow>
            <h2 className="mt-3 font-display text-h3 font-semibold">Maak AI-vaardigheid onderdeel van je team.</h2>
            <p className="mt-3 text-copy text-fg-muted">Gedeelde academy, routes per rol, voortgang en certificaten. Vanaf {formatEuro(teams.monthly!)} per maand voor vijf gebruikers, excl. btw.</p>
            <div className="mt-6"><Button href="/teams" variant="secondary">Bekijk Teams</Button></div>
          </div>
        </div>
      </Section>

      <Section className="pt-0 sm:pt-0">
        <SectionHeading eyebrow="Veelgestelde vragen" title="Wat je wilt weten vóór je begint." />
        <div className="mt-10"><FAQ items={faq} /></div>
      </Section>

      <CtaBand
        title="AI verandert je markt toch wel."
        follow="De vraag is wat jij ermee doet."
        body="Kijk eerst hoe een les werkt. Word Ahead als je verder wilt."
        primary={{ label: FIRST_LESSON.label, href: FIRST_LESSON.href }}
        secondary={{ label: "Word Ahead", href: "/register?plan=ahead" }}
      />
    </>
  );
}
