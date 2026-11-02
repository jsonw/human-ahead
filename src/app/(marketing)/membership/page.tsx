import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BarChart3, BookOpen, Check, Clock, Globe, Hammer, Lightbulb, Minus, PlayCircle, X } from "lucide-react";
import { HumanIcon } from "@/components/brand/HumanIcon";
import { AssetStack } from "@/components/marketing/AssetStack";
import { CourseCard } from "@/components/marketing/CourseCard";
import { CtaBand } from "@/components/marketing/CtaBand";
import { FAQ } from "@/components/marketing/FAQ";
import { HandsOnPreview } from "@/components/marketing/HandsOnPreview";
import { PricingSection } from "@/components/marketing/PricingSection";
import { PhotoSplit, photos } from "@/components/marketing/PhotoBlock";
import { ProductShowcase } from "@/components/marketing/ProductShowcase";
import { StickyCta } from "@/components/marketing/StickyCta";
import { VisibilityPreview } from "@/components/marketing/VisibilityPreview";
import { Badge, Eyebrow } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import BlurText from "@/components/vendor/BlurText";
import { foundingOffer, getPlan, yearlyAsMonthly } from "@/config/pricing";
import { publishedCourses } from "@/content/courses";
import { playbooks } from "@/content/playbooks";
import { demoEnabled } from "@/lib/demo";
import { JsonLd, breadcrumbLd, faqLd } from "@/lib/seo";
import { formatEuro } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Human Ahead Membership — AI leren én toepassen in je bedrijf",
  description: "Praktische AI-cursussen voor ondernemers met hands-on video's, templates, automatiseringen, SEO & GEO, AI Visibility en tools om te meten wat werkt.",
  alternates: { canonical: "/membership" },
};

const ahead = getPlan("ahead");
const perMonth = yearlyAsMonthly(ahead)!;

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
  ["Live sessies", "—", "soms", "—", "Pro"],
  ["Gratis", "✓", "—", "soms", "Explore"],
];

const faq = [
  { q: "Is Human Ahead geschikt als ik nog weinig van AI weet?", a: "Ja. Begin met 'AI voor ondernemers' en de route 'Start hier'. Je hebt een laptop en een gratis AI-assistent nodig, meer niet." },
  { q: "Is het ook nuttig als ik ChatGPT al dagelijks gebruik?", a: "Ja. De meeste dagelijkse gebruikers werken nog met losse prompts. Human Ahead gaat over het deel ná de prompt: implementatie, workflows, meting en strategie." },
  { q: "Welke AI-tools behandelen jullie?", a: "Eerst principes, dan tools. ChatGPT, Claude, Gemini, Copilot, Perplexity, n8n, Make, Lovable en Supabase zijn de voorbeelden; je leert kiezen op criteria die blijven gelden als de namen veranderen." },
  { q: "Zijn de cursussen alleen video's?", a: "Nee. Geschreven lessen, uitlegvideo's, Watch me build en Build with me-screencasts, teardowns, quick wins, templates, projecten, quizzen en playbooks." },
  { q: "Kan ik maandelijks opzeggen?", a: "Maandabonnementen zijn maandelijks opzegbaar. Jaarabonnementen lopen een jaar. De voorwaarden staan in de algemene voorwaarden." },
  { q: "Blijf ik toegang houden?", a: "Zolang je lidmaatschap actief is. Certificaten en gedownloade projecten blijven van jou." },
  { q: "Kan Human Ahead garanderen dat ik in ChatGPT genoemd word?", a: "Nee. Niemand kan dat. We helpen je vindbaarheid verbeteren en meten waarneembare zichtbaarheid; opname in AI-antwoorden is niet te garanderen." },
  { q: "Kunnen jullie al mijn verkeer vanuit AI meten?", a: "Nee. Alleen verkeer dat technisch als verwijzing herkenbaar is. Daarom meten we AI-verkeer en AI-zichtbaarheid apart." },
  { q: "Is dit ook geschikt voor teams?", a: "Ja. Human Ahead Teams geeft alle content aan ieder teamlid, met routes per rol, voortgang en certificaten." },
  { q: "Krijg ik een certificaat?", a: "Ja, voor elke afgeronde cursus, met een verificatielink die je zelf aan of uit zet." },
];

export default function MembershipPage() {
  const flagship = publishedCourses.find((c) => c.flagship)!;

  return (
    <>
      <JsonLd data={[breadcrumbLd([{ name: "Home", path: "/" }, { name: "Membership", path: "/membership" }]), faqLd(faq)]} />
      <StickyCta label={`Word Ahead · ${formatEuro(ahead.yearly!)}/jaar`} href="/register?plan=ahead" />

      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <div aria-hidden className="absolute inset-0 -z-10 grid-paper opacity-40" />
        <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-full bg-gradient-to-b from-bg/0 via-bg/70 to-bg" />
        <div className="mx-auto max-w-7xl px-5 pb-16 pt-14 sm:px-8 sm:pt-20 lg:pb-24">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1fr]">
            <div>
              <Reveal><Eyebrow>Human Ahead Membership</Eyebrow></Reveal>
              <h1 className="sr-only">Laat AI voor je bedrijf werken. Niet andersom.</h1>
              <div aria-hidden className="mt-5 font-display text-[2.75rem] font-bold leading-[1.02] tracking-[-0.03em] sm:text-6xl lg:text-[4.25rem]">
                <BlurText text="Laat AI voor je bedrijf werken." delay={50} className="text-fg" />
                <BlurText text="Niet andersom." delay={50} className="mt-1 text-accent-text" />
              </div>
              <Reveal delay={200}>
                <p className="mt-7 max-w-lg text-lg leading-relaxed text-fg-muted">Cursussen, hands-on video&apos;s, templates én de tools om te zien wat het oplevert.</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button href="/register?plan=ahead" size="lg">Start met Human Ahead<ArrowRight className="size-4" aria-hidden /></Button>
                  <Button href={demoEnabled ? "/demo" : "#includes"} variant="secondary" size="lg">{demoEnabled ? "Bekijk de demo" : "Bekijk wat je krijgt"}</Button>
                </div>
                <p className="mt-4 text-sm text-fg-subtle">Vanaf {formatEuro(perMonth, 2)} per maand bij jaarlijkse betaling.</p>
                <p className="mt-5 text-xs text-fg-subtle">9 cursussen · Hands-on video&apos;s · Playbooks · Templates · AI Visibility · Continu bijgewerkt</p>
              </Reveal>
            </div>
            <Reveal delay={300} distance={32}><ProductShowcase /></Reveal>
          </div>
        </div>
      </section>

      {/* Problem, short */}
      <Section>
        <SectionHeading title={<>Je hoeft niet nóg meer over AI te lezen.<br /><span className="text-fg-subtle">Je moet weten wat je ermee gaat doen.</span></>} size="lg" align="center" />
        <div className="mt-12 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {pains.map(([q, a], i) => (
            <Reveal key={q} delay={i * 50}>
              <div className="h-full rounded-lg border border-line bg-bg-elevated p-5 shadow-card">
                <p className="font-display text-base font-semibold leading-snug">&ldquo;{q}&rdquo;</p>
                <p className="mt-3 border-t border-line pt-3 text-sm text-fg-muted">{a}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="pt-0">
        <PhotoSplit photo={photos.mature} eyebrow="Wat je overhoudt" title="Na elke module staat er iets in je bedrijf dat er eerst niet was." reverse>
          <p>Een assistent die klinkt als jij. Een dienstenpagina die een echte vraag beantwoordt. Een workflow die elke ochtend je inbox sorteert. Een A4 met afspraken.</p>
          <p>Daarom heet het geen cursus maar een membership: je komt terug om te meten en te verbeteren, niet om nog een video te kijken.</p>
        </PhotoSplit>
      </Section>

      {/* Four stages */}
      <Section tone="inverse">
        <SectionHeading eyebrow="Waarom een membership" inverse title={<>Een cursus stopt na de laatste les.<br /><span className="text-accent-bright">Human Ahead begint daar pas.</span></>} size="lg" />
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[
            [BookOpen, "Learn", "Begrijp wat er verandert — en wanneer je iets níet gebruikt."],
            [Hammer, "Build", "Templates, hands-on video's en een eindproject per cursus."],
            [BarChart3, "Measure", "AI-verkeer, zichtbaarheid, citaties, implementatievoortgang."],
            [Lightbulb, "Improve", "Elke bevinding wijst naar de les die het oplost."],
          ].map(([Icon, t, d], i) => (
            <Reveal key={String(t)} delay={i * 70}>
              <div className="h-full rounded-xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
                <HumanIcon icon={Icon as typeof BookOpen} tone={i === 1 ? "accent" : "inverse"} className={i !== 1 ? "bg-white/10 text-accent-bright" : ""} />
                <p className="mt-4 font-display text-xl font-bold">{String(t)}</p>
                <p className="mt-1 text-sm opacity-75">{String(d)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Courses */}
      <Section id="includes">
        <SectionHeading eyebrow="Negen cursussen" title="Geen cursussen om af te vinken. Negen systemen die je bouwt." />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Reveal className="sm:col-span-2"><CourseCard course={flagship} size="lg" /></Reveal>
          {publishedCourses.filter((c) => !c.flagship).map((c, i) => (
            <Reveal key={c.slug} delay={((i + 1) % 3) * 60}><CourseCard course={c} /></Reveal>
          ))}
        </div>
      </Section>

      {/* Hands-on */}
      <Section tone="muted">
        <SectionHeading eyebrow="Hands-on video's" title="Kijk niet alleen hoe het moet. Bouw mee." align="center" />
        <div className="mt-12"><Reveal distance={28}><HandsOnPreview /></Reveal></div>
        <ul className="mt-6 grid gap-3 sm:grid-cols-4">
          {[["Build with me", "Een dienstenpagina optimaliseren voor AI Search", "24:18"], ["Watch me build", "Van formulier naar leadflow in n8n", "31:42"], ["Teardown", "Waarom deze pagina bronwaardig is", "14:06"], ["Quick win", "Meet vandaag je eerste AI-verkeer", "05:48"]].map(([k, t, d]) => (
            <li key={t} className="flex items-center gap-3 rounded-lg border border-line bg-bg-elevated p-3.5">
              <PlayCircle className="size-5 shrink-0 text-accent-text" aria-hidden />
              <span className="min-w-0"><span className="block font-mono text-[0.625rem] uppercase tracking-[0.12em] text-fg-subtle">{k} · {d}</span><span className="block truncate text-sm font-medium">{t}</span></span>
            </li>
          ))}
        </ul>
      </Section>

      {/* Assets */}
      <Section>
        <SectionHeading eyebrow="Wat je overhoudt" title="Negen dingen die in je bedrijf blijven staan." align="center" />
        <div className="mt-12"><AssetStack /></div>
      </Section>

      {/* Visibility */}
      <Section id="visibility" tone="muted">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div>
            <SectionHeading eyebrow="Human Ahead Visibility" title="Zie of AI jouw bedrijf ziet." intro="Steeds meer klanten vragen het eerst aan een assistent. Verkeer en zichtbaarheid, apart gemeten." />
            <ul className="mt-6 grid gap-3">
              {[["Traffic", "Bezoek vanuit herkenbare AI-bronnen."], ["Mentions", "Hoe vaak je merk voorkomt in gemonitorde antwoorden."], ["Citations", "Welke pagina's als bron worden gebruikt."]].map(([t, d]) => (
                <li key={t} className="flex gap-3 rounded-lg border border-line bg-bg-elevated p-3.5"><span className="w-20 shrink-0 font-display text-sm font-semibold">{t}</span><span className="text-sm text-fg-muted">{d}</span></li>
              ))}
            </ul>
            <p className="mt-5 text-xs text-fg-subtle">Niet iedere AI-interactie is als verwijzing meetbaar. Daarom twee metingen, en nooit een claim over het hele internet.</p>
          </div>
          <Reveal distance={28}><VisibilityPreview /></Reveal>
        </div>
        <div className="mt-10 grid gap-3 sm:grid-cols-7">
          {["Website", "Google Business Profile", "LinkedIn", "YouTube", "Reviews", "Directories", "Bronnen van derden"].map((c) => (
            <div key={c} className="flex items-center gap-2 rounded-md border border-line bg-bg-elevated px-3 py-2.5 text-xs"><Globe className="size-3.5 shrink-0 text-info-text" aria-hidden />{c}</div>
          ))}
        </div>
        <p className="mt-3 text-xs text-fg-subtle">AI leert niet alleen van je website. Het doel is een consistente aanwezigheid die mensen én systemen begrijpen.</p>
      </Section>

      {/* Playbooks + toolkit */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Playbooks" title="Geen idee waar te beginnen? Pak een playbook." />
            <ul className="mt-6 space-y-2">
              {playbooks.slice(0, 4).map((p) => (
                <li key={p.slug}>
                  <Link href={`/playbooks/${p.slug}`} className="flex items-center justify-between gap-3 rounded-lg border border-line bg-bg-elevated p-4 transition-colors hover:border-line-strong">
                    <span><span className="block font-display text-sm font-semibold">{p.title}</span><span className="block text-xs text-fg-subtle">{p.subtitle}</span></span>
                    <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs text-fg-subtle"><Clock className="size-3" aria-hidden />{p.minutes} min</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow="Toolkit" title="Alles binnen handbereik." />
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {[["Templates", "Kant-en-klare canvassen"], ["Prompt library", "Herbruikbare instructies"], ["Checklists", "Vóór publiceren of automatiseren"], ["Frameworks", "Betere beslissingen"], ["Tool directory", "Welke tool voor welk werk"], ["Begrippen", "AI zonder jargon"]].map(([t, d]) => (
                <li key={t} className="rounded-md border border-line bg-bg-elevated p-3.5"><p className="font-display text-sm font-semibold">{t}</p><p className="text-xs text-fg-subtle">{d}</p></li>
              ))}
            </ul>
            <p className="mt-5 rounded-lg border border-line bg-bg-muted/60 p-4 text-sm text-fg-muted"><span className="font-medium text-fg">Continu bijgewerkt.</span> Elke les toont wanneer hij is gecontroleerd. Tijdgevoelige vergelijkingen zijn gedateerd.</p>
          </div>
        </div>
      </Section>

      {/* For whom + not for */}
      <Section tone="muted">
        <div className="grid gap-5 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Voor wie" title="Gebouwd voor mensen met een bedrijf." />
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {[["Starter", "Professioneel werken zonder groot team."], ["Zzp'er", "AI versnelt je werk, vervangt je expertise niet."], ["Klein bedrijf", "Slimmer automatiseren, kennis beter organiseren."], ["MKB", "AI-vaardigheid als onderdeel van hoe je werkt."]].map(([t, d]) => (
                <li key={t} className="rounded-lg border border-line bg-bg-elevated p-4"><p className="font-display text-base font-bold">{t}</p><p className="mt-1 text-sm text-fg-muted">{d}</p></li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow="Eerlijk" title="Niet voor iedereen." />
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <ul className="space-y-2 rounded-lg border border-accent/50 bg-accent-soft/30 p-4 text-sm">
                {["Je wilt AI praktisch inzetten", "Je verbetert zelf dingen", "Je wilt begrijpen wat je gebruikt"].map((t) => <li key={t} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-accent-text" aria-hidden />{t}</li>)}
              </ul>
              <ul className="space-y-2 rounded-lg border border-line bg-bg-elevated p-4 text-sm text-fg-muted">
                {["Alleen de nieuwste AI-nieuwtjes", "'Eén prompt waarmee je rijk wordt'", "Alles volledig uitbesteden"].map((t) => <li key={t} className="flex gap-2"><X className="mt-0.5 size-4 shrink-0 text-coral-text" aria-hidden />{t}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* Comparison */}
      <Section>
        <SectionHeading eyebrow="Waarom Human Ahead" title="Eerlijk vergeleken." intro="Human Ahead wint niet elke rij. Dat hoeft ook niet." />
        <div className="mt-10 overflow-x-auto rounded-xl border border-line">
          <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
            <thead><tr className="bg-bg-muted/60"><th className="px-4 py-3 font-medium text-fg-subtle">&nbsp;</th><th className="px-4 py-3 font-medium">YouTube</th><th className="px-4 py-3 font-medium">Cursus</th><th className="px-4 py-3 font-medium">AI-tool</th><th className="px-4 py-3 font-semibold text-accent-text">Human Ahead</th></tr></thead>
            <tbody>
              {comparison.map(([r, ...cells]) => (
                <tr key={r} className="border-t border-line"><th scope="row" className="px-4 py-3 font-medium">{r}</th>{cells.map((c, i) => <td key={i} className={i === 3 ? "px-4 py-3 font-medium" : "px-4 py-3 text-fg-muted"}>{c === "—" ? <Minus className="size-4 text-fg-subtle" aria-label="nee" /> : c}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* Pricing */}
      <Section id="pricing" tone="muted">
        <PricingSection />
        {foundingOffer.active && (
          <div id="founding" className="mx-auto mt-10 max-w-3xl rounded-xl border border-accent ring-1 ring-accent bg-bg-elevated p-7 text-center">
            <Badge tone="accent" mono>Founding Members</Badge>
            <h2 className="mt-4 text-2xl font-bold sm:text-3xl">Bouw vanaf het begin mee.</h2>
            <p className="mt-2 font-display text-xl font-bold">{formatEuro(foundingOffer.yearly)} voor je eerste jaar <span className="text-sm font-medium text-fg-subtle">i.p.v. {formatEuro(getPlan(foundingOffer.regularPlan).yearly!)}</span></p>
            <p className="mt-2 text-sm text-fg-muted">Ahead, Founding-badge, eerste toegang tot nieuwe functies, tarief {foundingOffer.lockedRenewalYears} verlengingsjaren vast.{foundingOffer.maxMembers ? ` Voor de eerste ${foundingOffer.maxMembers} leden.` : ""}</p>
            <div className="mt-5"><Button href="/register?plan=founding">Word Founding Member<ArrowRight className="size-4" aria-hidden /></Button></div>
            <p className="mt-3 text-xs text-fg-subtle">Geen aftelklok, geen verzonnen schaarste.</p>
          </div>
        )}
      </Section>

      {/* Price honesty + teams */}
      <Section>
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-line bg-bg-elevated p-7">
            <Eyebrow>Eerlijk over de prijs</Eyebrow>
            <h2 className="mt-3 text-2xl font-bold">Is {formatEuro(ahead.yearly!)} per jaar veel?</h2>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-fg-muted">Eén uur per week besparen, één landingspagina verbeteren of één onnodig abonnement schrappen kan de kosten al overstijgen. We garanderen geen besparingen, rankings of leads. Wat het oplevert hangt af van hoe je het toepast.</p>
          </div>
          <div className="rounded-xl border border-line bg-bg-elevated p-7">
            <Eyebrow>Niet alleen jij</Eyebrow>
            <h2 className="mt-3 text-2xl font-bold">Maak AI-vaardigheid onderdeel van je team.</h2>
            <p className="mt-3 text-[0.9375rem] text-fg-muted">Gedeelde academy, routes per rol, voortgang en certificaten. Vanaf {formatEuro(getPlan("teams").monthly!)} per maand voor 5 gebruikers.</p>
            <div className="mt-4"><Button href="/teams" variant="secondary" size="sm">Bekijk Teams</Button></div>
          </div>
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeading eyebrow="Veelgestelde vragen" title="Wat je wilt weten vóór je begint." />
        <div className="mt-10"><FAQ items={faq} /></div>
      </Section>

      <CtaBand eyebrow="Stay human. Stay ahead." title="AI verandert je markt toch wel." follow="De vraag is wat jij ermee doet." body="Leer wat verandert. Bouw wat je nodig hebt. Meet wat werkt." primary={{ label: "Start met Human Ahead", href: "/register?plan=ahead" }} secondary={{ label: "Begin gratis", href: "/register" }} />
    </>
  );
}
