"use client";

import { useEffect, useState } from "react";
import { Copy } from "lucide-react";
import { cn } from "@/lib/utils";
import { SimLabel } from "@/lab/geo/parts";

/**
 * Podiumkaarten voor "Positionering en kanaal" (Van Dijk Installatie, Amersfoort). De les is een
 * werkplaats: je bouwt de positioneringszin zelf op, toetst hem aan concurrenten en aan wat klanten
 * schrijven, controleert of het bedrijf hem kan waarmaken, en kiest het kanaal met de routes ernaartoe.
 * De slotkaart bewaart jouw keuzes. Namen, citaten en concurrenten zijn verzonnen voorbeelden.
 */

type Tone = "ok" | "warn" | "weak";
type Option = { id: string; text: string; tone: Tone; why: string };
type PartId = "wie" | "wat" | "waarom";

const PARTS: Array<{ id: PartId; label: string; options: Option[] }> = [
  {
    id: "wie",
    label: "Voor wie?",
    options: [
      { id: "overwegen", text: "huiseigenaren die een warmtepomp overwegen", tone: "ok", why: "Een groep met een concreet moment: ze twijfelen en zoeken zekerheid." },
      { id: "iedereen", text: "iedereen die verwarming nodig heeft", tone: "weak", why: "Iedereen is niemand: je kunt dan geen keuze maken in toon, aanbod of kanaal." },
      { id: "jaren70", text: "eigenaren van een woning uit de jaren 70 of 80 rond Amersfoort", tone: "ok", why: "Nog scherper. Het sluit nieuwbouw uit, en dat mag: daar heb je weinig te winnen." },
    ],
  },
  {
    id: "wat",
    label: "Wat doe je anders?",
    options: [
      { id: "vast", text: "een vaste prijs en een vaste einddatum op papier", tone: "ok", why: "Toetsbaar, en geen van de drie concurrenten belooft het. Het is wel een belofte: verderop kijk je of Van Dijk hem kan waarmaken." },
      { id: "vakmanschap", text: "vakmanschap en persoonlijke aandacht", tone: "weak", why: "Dit zegt elke concurrent. Het haalt de concurrententest niet." },
      { id: "goedkoop", text: "de laagste prijs van de regio", tone: "warn", why: "Onderscheidend tot een concurrent een actie draait, en het kost marge. Alleen als je kosten echt lager zijn." },
    ],
  },
  {
    id: "waarom",
    label: "Waarom is dat waardevol?",
    options: [
      { id: "zeker", text: "je vooraf weet wat het kost en wanneer het klaar is", tone: "ok", why: "In de woorden van klanten: dit kwam steeds terug in mails en reviews." },
      { id: "ervaring", text: "wij al 25 jaar ervaring hebben", tone: "weak", why: "Dit gaat over jou, niet over wat de klant ermee wint." },
      { id: "duurzaam", text: "je duurzaam en toekomstbestendig verwarmt", tone: "weak", why: "Dat doet elke warmtepomp. Het verklaart niet waarom jij." },
    ],
  },
];

const DEFAULTS: Record<PartId, string> = { wie: "overwegen", wat: "vast", waarom: "zeker" };
const KEY = "ha-pos-kaart-v1";
const EVENT = "ha-pos-kaart";

type Picks = Partial<Record<PartId, string>>;

function readPicks(): Picks {
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Picks) : {};
  } catch {
    return {};
  }
}

/** Keuzes van de leerling, gedeeld tussen de bouwer en de slotkaart (alleen in deze browser). */
function usePicks() {
  const [picks, setPicks] = useState<Picks>({});
  useEffect(() => {
    const load = () => setPicks(readPicks());
    const t = window.setTimeout(load, 0);
    window.addEventListener(EVENT, load);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener(EVENT, load);
    };
  }, []);
  const pick = (part: PartId, id: string) => {
    const next = { ...readPicks(), [part]: id };
    try {
      window.localStorage.setItem(KEY, JSON.stringify(next));
    } catch {}
    setPicks(next);
    window.dispatchEvent(new Event(EVENT));
  };
  return { picks, pick };
}

const option = (part: PartId, id: string | undefined) => PARTS.find((p) => p.id === part)!.options.find((o) => o.id === id) ?? null;


function Sentence({ picks, placeholder = "…" }: { picks: Picks; placeholder?: string }) {
  const part = (id: PartId) => {
    const o = option(id, picks[id]);
    return <span className={cn("rounded-[6px] px-1 py-0.5", o ? (o.tone === "ok" ? "bg-ok-soft" : "bg-warn-soft") : "bg-bg-muted text-fg-subtle")}>{o?.text ?? placeholder}</span>;
  };
  return (
    <p className="text-[15px] leading-[1.7] text-fg">
      Voor {part("wie")} zijn wij het installatiebedrijf met {part("wat")}, zodat {part("waarom")}.
    </p>
  );
}

/* ------------------------------------------------------------------ 6. de kaart om te bewaren */
export function PosKaart() {
  const { picks } = usePicks();
  const [copied, setCopied] = useState(false);
  const own = PARTS.every((p) => picks[p.id]);
  const use: Picks = own ? picks : DEFAULTS;
  const text = (id: PartId) => option(id, use[id])?.text ?? "";
  const plain = [
    "Positionerings- en kanaalkaart",
    `Positionering: Voor ${text("wie")} zijn wij het installatiebedrijf met ${text("wat")}, zodat ${text("waarom")}.`,
    "Bewijs: wat klanten zelf schrijven in mails en reviews.",
    "Waarmaken: opname op locatie, voorraad, meerwerk op akkoord, planning met reserve.",
    "Hoofdkanaal: zoeken, met pagina's die de vragen van klanten beantwoorden.",
    "Ondersteunend: de referentiekaart van de monteurs.",
    "Laten liggen: kanalen waar de klant niet is als het probleem speelt.",
    "AI: opties en tegenspraak, toetsen aan eigen klantwoorden. Jij kiest.",
  ].join("\n");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(plain);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };
  const rows: Array<[string, string]> = [
    ["Bewijs", "Wat klanten zelf schrijven in mails en reviews"],
    ["Waarmaken", "Opname op locatie, voorraad, meerwerk op akkoord, planning met reserve"],
    ["Hoofdkanaal", "Zoeken, met pagina's die de vragen van klanten beantwoorden"],
    ["Ondersteunend", "De referentiekaart van de monteurs"],
    ["Laten liggen", "Kanalen waar de klant niet is als het probleem speelt"],
    ["AI", "Opties en tegenspraak, getoetst aan eigen klantwoorden"],
  ];
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-display text-[15px] font-semibold text-fg">Jouw positionerings- en kanaalkaart</p>
        <SimLabel>{own ? "Jouw keuzes" : "Voorbeeld van Van Dijk"}</SimLabel>
      </div>
      <div className="rounded-[12px] bg-bg-elevated p-3.5 ring-1 ring-inset ring-line">
        <p className="mb-1 font-sans font-semibold text-[10.5px] uppercase tracking-[0.04em] text-fg-muted">Positionering</p>
        <Sentence picks={use} />
      </div>
      <dl className="grid gap-1.5">
        {rows.map(([k, v]) => (
          <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-2 rounded-[10px] bg-bg-elevated px-3 py-2 ring-1 ring-inset ring-line">
            <dt className="font-sans font-semibold text-[10.5px] uppercase tracking-[0.04em] text-fg-muted">{k}</dt>
            <dd className="text-[13.5px] leading-snug text-fg">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={copy} className="inline-flex min-h-11 items-center gap-1.5 rounded-[10px] bg-bg-inverse px-4 text-[14px] font-medium text-fg-inverse hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-edge">
          <Copy className="size-4" aria-hidden />
          {copied ? "Gekopieerd" : "Kopieer als tekst"}
        </button>
        <span className="text-[12.5px] text-fg-muted" aria-live="polite">
          {copied ? "Plak hem in je notities; je gebruikt hem in de volgende les." : own ? "Bewaard in deze browser." : "Bouw je eigen zin in stap 3."}
        </span>
      </div>
    </div>
  );
}
