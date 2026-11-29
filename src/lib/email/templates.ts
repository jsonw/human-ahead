import { site } from "@/config/site";
import { company } from "@/config/company";

/**
 * Human Ahead e-mail templates: one layout, plain enough to render
 * everywhere, mobile-first, readable without images. Every template
 * returns html + text so nothing depends on remote assets.
 */

function layout(title: string, bodyHtml: string, footerNote?: string) {
  return `<!doctype html><html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${esc(title)}</title></head>
<body style="margin:0;background:#f5f5f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#0a0a0a;">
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
    subject: "Welkom bij Human Ahead",
    html: layout("Welkom", p(`Hoi ${esc(first)},`) + p("Je account is klaar. Begin met de AI-kansenscan. In vijf minuten zie je waar AI in je bedrijf het meest helpt, en welke cursus daarbij past.") + btn(url("/app/scan"), "Doe de AI-kansenscan") + p("Bij Human Ahead leer je AI door te zien hoe het werkt. Daarna pas je het toe in je eigen bedrijf."), "Je ontvangt dit bericht omdat je een account hebt aangemaakt. Dit is een servicebericht, geen nieuwsbrief."),
    text: `Hoi ${first},\n\nJe account is klaar. Begin met de AI-kansenscan: ${url("/app/scan")}\n\nHuman Ahead`,
  };
}

export function courseCompleted(name: string, courseTitle: string, certificateUrl: string | null): Template {
  const first = name.split(" ")[0] || "daar";
  return {
    subject: `Afgerond: ${courseTitle}`,
    html: layout("Cursus afgerond", p(`Hoi ${esc(first)},`) + p(`Je hebt <strong>${esc(courseTitle)}</strong> afgerond. Je eindproject staat bij Uitvoeren. Daar werk je het uit voor je eigen bedrijf.`) + (certificateUrl ? btn(certificateUrl, "Bekijk je certificaat") : "") + btn(url("/app/execute"), "Naar Uitvoeren")),
    text: `Hoi ${first},\n\nJe hebt "${courseTitle}" afgerond.${certificateUrl ? `\nCertificaat: ${certificateUrl}` : ""}\nUitvoeren: ${url("/app/execute")}\n\nHuman Ahead`,
  };
}

export function paymentConfirmed(name: string, planName: string, interval: "monthly" | "yearly", amount: string, periodEnd: string | null): Template {
  const first = name.split(" ")[0] || "daar";
  const period = interval === "yearly" ? "per jaar" : "per maand";
  return {
    subject: "Je betaling is ontvangen",
    html: layout("Betaling ontvangen", p(`Hoi ${esc(first)},`) + p(`Je betaling van <strong>€ ${esc(amount)}</strong> (${period}, inclusief btw) is ontvangen. Je plan: <strong>${esc(planName)}</strong>.${periodEnd ? ` Het loopt tot ${esc(periodEnd)}.` : ""} Daarna wordt het automatisch verlengd, tenzij je opzegt.`) + btn(url("/app"), "Naar je dashboard") + p(`Opzeggen of je betalingen bekijken kan altijd bij <a href="${url("/app/billing")}">Lidmaatschap</a>.`), "Dit is een servicebericht over je lidmaatschap."),
    text: `Hoi ${first},\n\nJe betaling van € ${amount} (${period}) is ontvangen. Je plan: ${planName}.${periodEnd ? ` Het loopt tot ${periodEnd}.` : ""}\nBeheren: ${url("/app/billing")}\n\nHuman Ahead`,
  };
}

export function membershipChanged(name: string, planName: string, reason: "upgrade" | "downgrade" | "cancelled" | "admin" | "past_due"): Template {
  const first = name.split(" ")[0] || "daar";
  const lines: Record<typeof reason, string> = {
    upgrade: `Je plan is nu <strong>${esc(planName)}</strong>. Alles wat erbij hoort, staat meteen voor je open.`,
    downgrade: `Je plan is gewijzigd naar <strong>${esc(planName)}</strong>. Je voortgang, notities en certificaten blijven bewaard.`,
    cancelled: `Je opzegging is verwerkt. Je houdt toegang tot het einde van de betaalde periode. Daarna gaat je account gratis verder. Er wordt niets verwijderd.`,
    admin: `Je plan is aangepast naar <strong>${esc(planName)}</strong>. Vragen? Beantwoord dit bericht.`,
    past_due: `De laatste betaling voor je lidmaatschap is niet gelukt. We proberen het opnieuw. Controleer je betaalmethode bij Lidmaatschap, zodat je toegang niet stopt.`,
  };
  return {
    subject: reason === "past_due" ? "Je betaling is niet gelukt" : "Wijziging in je lidmaatschap",
    html: layout("Lidmaatschap", p(`Hoi ${esc(first)},`) + p(lines[reason]) + btn(url("/app/billing"), "Bekijk je lidmaatschap")),
    text: `Hoi ${first},\n\n${lines[reason].replace(/<[^>]+>/g, "")}\n${url("/app/billing")}\n\nHuman Ahead`,
  };
}

export function weeklyRecap(name: string, stats: { lessons: number; goal: number; streak: number; nextTitle: string | null; nextHref: string | null }, unsubscribeUrl: string): Template {
  const first = name.split(" ")[0] || "daar";
  const done = stats.lessons >= stats.goal;
  return {
    subject: done ? "Weekdoel gehaald. Dit is je volgende stap" : `Deze week: ${stats.lessons} van ${stats.goal} lessen`,
    html: layout("Weekoverzicht", p(`Hoi ${esc(first)},`) + p(`Deze week: <strong>${stats.lessons} van ${stats.goal}</strong> lessen${stats.streak > 1 ? `, ${stats.streak} dagen op rij` : ""}.`) + (stats.nextTitle && stats.nextHref ? p(`Volgende les: <strong>${esc(stats.nextTitle)}</strong>.`) + btn(url(stats.nextHref), "Ga verder") : btn(url("/app"), "Naar je dashboard")), `Je krijgt dit overzicht omdat leerherinneringen aan staan. <a href="${unsubscribeUrl}" style="color:#737373;">Uitzetten</a>.`),
    text: `Hoi ${first},\n\nDeze week: ${stats.lessons} van ${stats.goal} lessen.${stats.nextTitle ? `\nVolgende les: ${stats.nextTitle} — ${url(stats.nextHref ?? "/app")}` : ""}\n\nUitzetten: ${unsubscribeUrl}`,
  };
}

export function accountDeleted(): Template {
  return {
    subject: "Je account is verwijderd",
    html: layout("Account verwijderd", p("Je Human Ahead-account en alle bijbehorende gegevens (voortgang, notities, metingen) zijn verwijderd. Je betaalgegevens bij onze betaalprovider blijven bewaard zolang de wet dat verplicht.") + p("Bedankt dat je erbij was. Je bent altijd welkom om opnieuw te beginnen.")),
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
