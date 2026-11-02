import { site } from "@/config/site";
import { company } from "@/config/company";

/**
 * Human Ahead e-mail templates: one layout, plain enough to render
 * everywhere, mobile-first, readable without images. Every template
 * returns html + text so nothing depends on remote assets.
 */

function layout(title: string, bodyHtml: string, footerNote?: string) {
  return `<!doctype html><html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${esc(title)}</title></head>
<body style="margin:0;background:#f5f5f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Inter,Roboto,sans-serif;color:#0a0a0a;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f5f5f5;padding:32px 16px;"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border:1px solid #e5e5e5;border-radius:16px;">
<tr><td style="padding:28px 32px 0 32px;font-weight:700;font-size:18px;">Human Ahead</td></tr>
<tr><td style="padding:20px 32px 8px 32px;font-size:16px;line-height:1.55;">${bodyHtml}</td></tr>
<tr><td style="padding:16px 32px 28px 32px;font-size:12px;line-height:1.5;color:#737373;border-top:1px solid #e5e5e5;">
${footerNote ? `<p style="margin:0 0 8px 0;">${footerNote}</p>` : ""}
<p style="margin:0;">${esc(company.tradeName)} · ${esc(site.url)} · <a href="mailto:${site.email}" style="color:#737373;">${site.email}</a></p>
</td></tr></table></td></tr></table></body></html>`;
}

const btn = (href: string, label: string) => `<p style="margin:20px 0;"><a href="${href}" style="display:inline-block;background:#0a0a0a;color:#ffffff;text-decoration:none;padding:12px 20px;border-radius:999px;font-weight:600;font-size:15px;">${esc(label)}</a></p>`;
const p = (s: string) => `<p style="margin:0 0 14px 0;">${s}</p>`;
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const url = (path: string) => `${site.url}${path}`;

export type Template = { subject: string; html: string; text: string };

export function welcome(name: string): Template {
  const first = name.split(" ")[0] || "daar";
  return {
    subject: "Welkom bij Human Ahead — je eerste stap staat klaar",
    html: layout("Welkom", p(`Hoi ${esc(first)},`) + p("Je account staat. De beste eerste stap is de AI Opportunity Scan: in vijf minuten zie je waar AI in jouw bedrijf het meeste verschil kan maken, en welke cursus daarbij past.") + btn(url("/app/scan"), "Doe de AI Opportunity Scan") + p("Daarna: één les per keer, elke les eindigt met iets dat je voor je eigen bedrijf hebt gemaakt."), "Je ontvangt dit bericht omdat je een account hebt aangemaakt. Dit is een servicebericht, geen nieuwsbrief."),
    text: `Hoi ${first},\n\nJe account staat. Begin met de AI Opportunity Scan: ${url("/app/scan")}\n\nHuman Ahead`,
  };
}

export function courseCompleted(name: string, courseTitle: string, certificateUrl: string | null): Template {
  const first = name.split(" ")[0] || "daar";
  return {
    subject: `Afgerond: ${courseTitle}`,
    html: layout("Cursus afgerond", p(`Hoi ${esc(first)},`) + p(`Je hebt <strong>${esc(courseTitle)}</strong> afgerond. Het eindproduct staat in je implementatieoverzicht; daar zet je het om in iets dat in je bedrijf blijft werken.`) + (certificateUrl ? btn(certificateUrl, "Bekijk je certificaat") : "") + btn(url("/app/execute"), "Naar je implementatieplan")),
    text: `Hoi ${first},\n\nJe hebt "${courseTitle}" afgerond.${certificateUrl ? `\nCertificaat: ${certificateUrl}` : ""}\nImplementatieplan: ${url("/app/execute")}\n\nHuman Ahead`,
  };
}

export function paymentConfirmed(name: string, planName: string, interval: "monthly" | "yearly", amount: string, periodEnd: string | null): Template {
  const first = name.split(" ")[0] || "daar";
  const period = interval === "yearly" ? "per jaar" : "per maand";
  return {
    subject: `Bevestiging: ${planName} is actief`,
    html: layout("Betaling ontvangen", p(`Hoi ${esc(first)},`) + p(`Je betaling van <strong>€ ${esc(amount)}</strong> (${period}, inclusief btw) is ontvangen. <strong>${esc(planName)}</strong> is actief${periodEnd ? ` tot ${esc(periodEnd)}` : ""}; daarna verlengt het lidmaatschap automatisch tenzij je het opzegt.`) + btn(url("/app"), "Naar je dashboard") + p(`Opzeggen of je factuurgeschiedenis bekijken kan altijd via <a href="${url("/app/billing")}">Lidmaatschap</a>.`), "Dit is een servicebericht over je lidmaatschap."),
    text: `Hoi ${first},\n\nJe betaling van € ${amount} (${period}) is ontvangen. ${planName} is actief${periodEnd ? ` tot ${periodEnd}` : ""}.\nBeheren: ${url("/app/billing")}\n\nHuman Ahead`,
  };
}

export function membershipChanged(name: string, planName: string, reason: "upgrade" | "downgrade" | "cancelled" | "admin" | "past_due"): Template {
  const first = name.split(" ")[0] || "daar";
  const lines: Record<typeof reason, string> = {
    upgrade: `Je lidmaatschap is nu <strong>${esc(planName)}</strong>. Alles wat daarbij hoort staat direct open.`,
    downgrade: `Je lidmaatschap is gewijzigd naar <strong>${esc(planName)}</strong>. Je voortgang, notities en certificaten blijven bewaard.`,
    cancelled: `Je opzegging is verwerkt. Je houdt toegang tot het einde van de betaalde periode; daarna gaat je account door als Explore. Niets wordt verwijderd.`,
    admin: `Je lidmaatschap is aangepast naar <strong>${esc(planName)}</strong>. Vragen? Antwoord op dit bericht.`,
    past_due: `De laatste betaling voor je lidmaatschap is niet gelukt. We proberen het opnieuw; controleer je betaalmethode via Lidmaatschap om onderbreking te voorkomen.`,
  };
  return {
    subject: reason === "past_due" ? "Betaling niet gelukt — actie nodig" : "Wijziging in je lidmaatschap",
    html: layout("Lidmaatschap", p(`Hoi ${esc(first)},`) + p(lines[reason]) + btn(url("/app/billing"), "Bekijk je lidmaatschap")),
    text: `Hoi ${first},\n\n${lines[reason].replace(/<[^>]+>/g, "")}\n${url("/app/billing")}\n\nHuman Ahead`,
  };
}

export function weeklyRecap(name: string, stats: { lessons: number; goal: number; streak: number; nextTitle: string | null; nextHref: string | null }, unsubscribeUrl: string): Template {
  const first = name.split(" ")[0] || "daar";
  const done = stats.lessons >= stats.goal;
  return {
    subject: done ? "Weekdoel gehaald — hier is je volgende stap" : `Deze week: ${stats.lessons} van ${stats.goal} lessen`,
    html: layout("Weekoverzicht", p(`Hoi ${esc(first)},`) + p(`Deze week: <strong>${stats.lessons} van ${stats.goal}</strong> lessen${stats.streak > 1 ? `, ${stats.streak} dagen op rij` : ""}.`) + (stats.nextTitle && stats.nextHref ? p(`Volgende les: <strong>${esc(stats.nextTitle)}</strong>.`) + btn(url(stats.nextHref), "Ga verder") : btn(url("/app"), "Naar je dashboard")), `Je krijgt dit overzicht omdat leerherinneringen aan staan. <a href="${unsubscribeUrl}" style="color:#737373;">Uitzetten</a>.`),
    text: `Hoi ${first},\n\nDeze week: ${stats.lessons} van ${stats.goal} lessen.${stats.nextTitle ? `\nVolgende les: ${stats.nextTitle} — ${url(stats.nextHref ?? "/app")}` : ""}\n\nUitzetten: ${unsubscribeUrl}`,
  };
}

export function accountDeleted(): Template {
  return {
    subject: "Je account is verwijderd",
    html: layout("Account verwijderd", p("Je Human Ahead-account en alle bijbehorende gegevens (voortgang, notities, metingen) zijn verwijderd. Betaalgegevens bij onze betaalprovider worden volgens de wettelijke bewaartermijn bewaard.") + p("Bedankt dat je erbij was. Je bent altijd welkom om opnieuw te beginnen.")),
    text: "Je Human Ahead-account en bijbehorende gegevens zijn verwijderd. Bedankt dat je erbij was.",
  };
}

export function supportReceipt(name: string, kind: string): Template {
  return {
    subject: "We hebben je bericht ontvangen",
    html: layout("Ontvangen", p(`Hoi ${esc(name.split(" ")[0] || "daar")},`) + p(`Je bericht (${esc(kind)}) is binnen. Een mens antwoordt doorgaans binnen één werkdag.`)),
    text: `Je bericht (${kind}) is binnen. We antwoorden doorgaans binnen één werkdag.\n\nHuman Ahead`,
  };
}
