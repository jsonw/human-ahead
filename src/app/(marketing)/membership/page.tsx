import type { Metadata } from "next";
import { sharedFaq } from "@/content/faq";
import Link from "next/link";
import { ArrowRight, BarChart3, BookOpen, Check, Clock, Globe, Hammer, Lightbulb, Minus, X } from "lucide-react";
import { AssetStack } from "@/components/marketing/AssetStack";
import { CtaBand } from "@/components/marketing/CtaBand";
import { FAQ } from "@/components/marketing/FAQ";
import { FIRST_LESSON } from "@/components/marketing/funnel";
import { StickyCta } from "@/components/marketing/StickyCta";
import { VisibilityPreview } from "@/components/marketing/VisibilityPreview";
import { Eyebrow } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { getPlan, aheadOffer } from "@/config/pricing";
import { lessonCount, publishedCourses } from "@/content/courses";
import { playbooks } from "@/content/playbooks";
import { JsonLd, breadcrumbLd, faqLd } from "@/lib/seo";
import { formatEuro, countWord } from "@/lib/utils";
import { HeroPortrait } from "@/components/marketing/Vignettes";

export const metadata: Metadata = {
  title: "Lidmaatschap: alle cursussen, toegepast op je bedrijf",
  description: "Alle AI-cursussen voor ondernemers die met AI willen beginnen: korte lessen waarin je ziet hoe het werkt, een eindproject per cursus, templates en AI-zichtbaarheid. Begin gratis met de eerste les.",
  alternates: { canonical: "/membership" },
};

const offer = aheadOffer();
const ahead = getPlan("ahead");
const free = getPlan("explore");
const lessons = publishedCourses.reduce((n, c) => n + lessonCount(c), 0);

const pains = [
  ["Ik gebruik ChatGPT, maar eigenlijk als een betere Google.", "Je leert vaste werkwijzen: een goede opdracht, herbruikbare patronen en een assistent die je bedrijf kent."],
  ["Hoe vinden klanten mij als ze het aan ChatGPT vragen?", "Een cursus en een vindbaarheidscheck: je ziet of je website goed te vinden is in Google en AI-assistenten, en welke pagina je eerst aanpakt."],
  ["Ik wil automatiseren, maar waar begin ik?", "Je tekent eerst je proces uit. Daarna bouw je een werkende workflow, met een noodstop."],
  ["Mijn AI-teksten klinken als die van iedereen.", "Je legt vast hoe jij klinkt en maakt daar een vaste werkwijze van. Jouw stem, niet die van het model."],
  ["Komen er klanten via ChatGPT bij mij?", "Je meet AI-verkeer en AI-zichtbaarheid apart. En je ziet eerlijk wat niet te meten is."],
  ["Twintig tools gezien, nog steeds geen keuze.", "Je bepaalt eerst wat je nodig hebt en kiest dan pas een tool, op criteria die blijven gelden."],
];

const comparison = [
  ["Vaste leerlijn", "—", "✓", "—", "✓"],
  ["Zelf toepassen in je bedrijf", "wisselt", "soms", "—", "✓"],
  ["Eindprojecten voor je bedrijf", "—", "soms", "—", "✓"],
  ["Doorlopend bijgewerkt", "✓", "—", "✓", "✓"],
  ["AI-zichtbaarheid en AI-verkeer", "—", "—", "soms", "✓"],
  ["Vindbaarheidscheck met actieplan", "—", "—", "soms", "✓"],
  ["Bijhouden wat je hebt toegepast", "—", "—", "—", "✓"],
  ["Live sessies", "—", "soms", "—", "—"],
  ["Gratis", "✓", "—", "soms", "eerste les"],
];

const faq = [
  { q: "Is Human Ahead geschikt als ik nog weinig van AI weet?", a: "Ja. Begin met 'AI voor ondernemers' en de route 'Start hier'. Je hebt een laptop en een gratis AI-assistent nodig, meer niet." },
  { q: "Is het ook nuttig als ik ChatGPT al dagelijks gebruik?", a: "Ja. De meeste dagelijkse gebruikers werken nog met losse prompts. Bij Human Ahead gaat het om wat daarna komt: toepassen in je bedrijf, workflows, meten en een plan." },
  { q: "Welke AI-tools behandelen jullie?", a: "Eerst principes, dan tools. ChatGPT, Claude, Gemini, Copilot, Perplexity, n8n, Make, Lovable en Supabase zijn de voorbeelden; je leert kiezen op criteria die blijven gelden als de namen veranderen." },
  { q: "Hoe ziet een les eruit?", a: "Elke les begint met een diagram dat zich stap voor stap opbouwt, met een korte uitleg bij elke stap. Daaronder staat de verdieping om te lezen. Daarna volgen opdrachten voor je eigen bedrijf, templates, toetsvragen en per cursus een eindproject." },
  sharedFaq.cancel,
  sharedFaq.access,
  sharedFaq.guarantee,
  { q: "Kunnen jullie al mijn verkeer vanuit AI meten?", a: "Nee. Alleen verkeer dat technisch als verwijzing herkenbaar is. Daarom meten we AI-verkeer en AI-zichtbaarheid apart." },
  sharedFaq.tryFirst,
  { q: "Krijg ik een certificaat?", a: "Ja, voor elke afgeronde cursus, met een verificatielink die je zelf aan of uit zet." },
];

export default function MembershipPage() {
  return (
    <>
      <JsonLd data={[breadcrumbLd([{ name: "Home", path: "/" }, { name: "Lidmaatschap", path: "/membership" }]), faqLd(faq)]} />
      <StickyCta label={`Lidmaatschap · ${formatEuro(offer.yearly)} per jaar`} href={offer.href} />

      {/* Hero */}
      <section className="px-5 pb-16 pt-14 sm:px-8 sm:pt-20 lg:pb-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1fr]">
            <Reveal>
              <Eyebrow>Het lidmaatschap</Eyebrow>
              <h1 className="mt-5 font-display text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.03em] sm:text-6xl lg:text-[4.25rem]">
                Alle cursussen,{" "}
                <span className="mt-1 block text-ink-peach">toegepast op je eigen bedrijf.</span>
              </h1>
              <p className="mt-7 max-w-lg text-lead text-fg-muted">
                Je leert AI door te zien hoe het werkt. Daarna pas je het toe in je eigen bedrijf, met een eindproject per cursus en templates die je meteen kunt gebruiken.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-start">
                <div className="flex flex-col">
                  <Button href={FIRST_LESSON.href} size="lg">
                    {FIRST_LESSON.label}
                    <ArrowRight className="size-4" aria-hidden />
                  </Button>
                  <span className="mt-2 text-ui text-fg-muted">{FIRST_LESSON.note}</span>
                </div>
                <Button href={offer.href} variant="secondary" size="lg">
                  {ahead.cta}
                </Button>
              </div>
              <p className="mt-6 text-copy text-fg-muted">{ahead.name}: {offer.label}.</p>
              <p className="mt-2 text-label text-fg-muted font-medium">
                {publishedCourses.length} cursussen · {lessons} lessen · Eindproject per cursus · Templates · AI-zichtbaarheid
              </p>
            </Reveal>
            <Reveal delay={200} distance={32}>
              <HeroPortrait
                src="/photos/hero/webshop.jpg"
                alt="Webshopeigenaar tussen verzenddozen kijkt op zijn laptop"
                a="lemon"
                b="peach"
                priority
                className="mx-auto h-[30rem] max-w-[26rem] sm:h-[34rem]"
                cards={[
                  { icon: "mail", title: "Klantvraag beantwoord", sub: "in opzet, jij keurt goed", hue: "mint" },
                  { icon: "check", title: "Certificaat behaald", sub: "na je eerste cursus", hue: "peach" },
                ]}
              />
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
        <SectionHeading eyebrow="Waarom een lidmaatschap" title={<>Een cursus stopt na de laatste les.<br /><span className="text-fg-muted">Als lid ga je daarna verder.</span></>} size="lg" />
        <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[
            [BookOpen, "Leren", "Zie hoe het werkt, en wanneer je iets juist níet gebruikt."],
            [Hammer, "Bouwen", "Templates, bouwlessen en een eindproject per cursus."],
            [BarChart3, "Meten", "AI-verkeer, AI-zichtbaarheid, bronvermeldingen en je voortgang."],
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
          title={`${countWord(publishedCourses.length, true)} eindprojecten die je blijft gebruiken.`}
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
              <SectionHeading eyebrow="AI-zichtbaarheid" title="Zie of AI-assistenten je bedrijf noemen." intro="Een deel van je klanten vraagt het eerst aan een AI-assistent. Daarom meten we het verkeer en de zichtbaarheid apart." />
              <ul className="mt-6 grid gap-3">
                {[["Verkeer", "Bezoek vanuit herkenbare AI-bronnen."], ["Genoemd", "Hoe vaak je bedrijf voorkomt in de antwoorden die we volgen."], ["Als bron", "Welke pagina's AI-assistenten als bron gebruiken."]].map(([t, d]) => (
                  <li key={t} className="flex gap-3 border-l-2 border-line pl-4"><span className="w-20 shrink-0 font-display text-copy font-semibold">{t}</span><span className="text-copy text-fg-muted">{d}</span></li>
                ))}
              </ul>
              <p className="mt-5 text-ui text-fg-muted">Niet elk bezoek via een AI-assistent is als verwijzing te herkennen. Daarom twee metingen, en nooit een claim over het hele internet.</p>
            </div>
            <Reveal distance={28}><VisibilityPreview /></Reveal>
          </div>
          <ul className="mt-10 flex flex-wrap gap-2" aria-label="Waar AI over je bedrijf leert">
            {["Website", "Google Bedrijfsprofiel", "LinkedIn", "YouTube", "Reviews", "Bedrijvengidsen", "Bronnen van derden"].map((c) => (
              <li key={c} className="flex items-center gap-2 rounded-full bg-bg px-3 py-1.5 text-ui"><Globe className="size-3.5 shrink-0 text-info-text" aria-hidden />{c}</li>
            ))}
          </ul>
          <p className="mt-3 text-ui text-fg-muted">AI-assistenten halen hun informatie niet alleen van je website. Vertel daarom overal hetzelfde verhaal, zodat mensen én AI je begrijpen.</p>
        </div>
      </Section>

      {/* Playbooks + materiaal */}
      <Section className="pt-0 sm:pt-0">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Playbooks" title="Liever meteen aan de slag? Kies een stappenplan." />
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
            <SectionHeading eyebrow="Materiaal" title="Alles binnen handbereik." />
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {[["Templates", "Kant-en-klare werkbladen"], ["Promptbibliotheek", "Herbruikbare instructies"], ["Checklists", "Vóór publiceren of automatiseren"], ["Denkkaders", "Kiezen op criteria die blijven gelden"], ["Toolgids", "Welke tool voor welk werk"], ["Begrippen", "AI zonder jargon"]].map(([t, d]) => (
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
            <SectionHeading eyebrow="Voor wie" title="Voor ondernemers die met AI willen beginnen." />
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {[["Je begint bij nul", "Je hoeft niets te weten van AI of programmeren."], ["Je gebruikt ChatGPT al", "Je wilt van losse vragen naar een vaste werkwijze."], ["Je hebt weinig tijd", "Korte lessen die je tussen het werk door doet."], ["Je wilt zelf beslissen", "AI doet het voorwerk, jij houdt de regie."]].map(([t, d]) => (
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
        <SectionHeading eyebrow="Waarom Human Ahead" title="Eerlijk vergeleken." intro="Niet elke rij gaat naar ons. Live sessies hebben we niet, en gratis zijn bij ons de eerste les van elke cursus, de gidsen en de artikelen." />
        <div className="mt-10 overflow-x-auto rounded-card bg-bg-elevated">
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

      {/* De prijzen staan één keer op de site: op /pricing. Hier de twee keuzes in het kort. */}
      <Section id="pricing" className="pt-0 sm:pt-0">
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="surface p-6 sm:p-8">
            <Eyebrow>{free.name}</Eyebrow>
            <h2 className="mt-3 font-display text-h2 font-semibold">{free.headline}</h2>
            <p className="mt-3 text-copy text-fg-muted">
              De eerste les van elke cursus, alle gidsen, artikelen en de begrippenlijst. {free.note}
            </p>
            <div className="mt-6">
              <Button href={FIRST_LESSON.href} variant="secondary">
                {FIRST_LESSON.label}
                <ArrowRight className="size-4" aria-hidden />
              </Button>
            </div>
          </div>
          <div className="surface border-edge p-6 sm:p-8">
            <Eyebrow>{ahead.name}</Eyebrow>
            <h2 className="mt-3 font-display text-h2 font-semibold">{offer.label}</h2>
            <p className="mt-3 text-copy text-fg-muted">
              {ahead.headline} {offer.terms} We garanderen geen besparingen, rankings of klanten. Wat het oplevert, hangt af van hoe je het toepast.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
              <Button href={offer.href}>{ahead.cta}</Button>
              <Link href="/pricing" className="inline-flex min-h-11 items-center gap-1.5 text-copy font-medium text-fg underline underline-offset-4 hover:no-underline">
                Bekijk wat erin zit
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
        <p className="mt-5 text-copy text-fg-muted">
          Met je team leren?{" "}
          <Link href="/teams" className="font-medium text-fg underline underline-offset-4 hover:no-underline">
            Vraag een voorstel aan
          </Link>
          .
        </p>
      </Section>

      <Section className="pt-0 sm:pt-0">
        <SectionHeading eyebrow="Veelgestelde vragen" title="Wat je wilt weten vóór je begint." />
        <div className="mt-10"><FAQ items={faq} /></div>
      </Section>

      <CtaBand
        title="Kijk eerst hoe een les werkt."
        follow="Word lid als je verder wilt."
        primary={{ label: FIRST_LESSON.label, href: FIRST_LESSON.href }}
        secondary={{ label: ahead.cta, href: offer.href }}
      />
    </>
  );
}
