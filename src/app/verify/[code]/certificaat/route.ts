import { PDFDocument, StandardFonts, rgb, type RGB } from "pdf-lib";
import { site } from "@/config/site";
import { KIND_MEANING, type CredentialKind } from "@/content/credentials";
import { courseHue } from "@/content/hues";
import { INNER, OUTLINE, SYMBOL } from "@/components/credentials/badge-geometry";
import { LIGHT_TOKENS } from "@/engine/tokens";
import { describeCredential, lookupCredential } from "@/lib/verify";
import { formatDate } from "@/lib/utils";

/**
 * Certificaat als pdf (A4 liggend), gemaakt uit de server-side administratie. Het pdf-bestand is
 * zelf geen bewijs: de verificatie-URL erop is dat wel. Ingetrokken of onbekende bewijzen leveren
 * geen certificaat op. Kleuren komen uit de tokens (engine/tokens.ts), niet uit losse waarden.
 */
const TITLE: Record<CredentialKind, string> = {
  completion: "Certificaat van voltooiing",
  assessed: "Certificaat van getoetste kennis",
  path: "Certificaat leerroute",
  project: "Certificaat toegepast project",
};

function token(name: string): RGB {
  const hex = (LIGHT_TOKENS[name] ?? LIGHT_TOKENS["--fg"]).replace("#", "");
  return rgb(parseInt(hex.slice(0, 2), 16) / 255, parseInt(hex.slice(2, 4), 16) / 255, parseInt(hex.slice(4, 6), 16) / 255);
}

export async function GET(_req: Request, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const c = await lookupCredential(code);
  if (!c) return new Response("Bewijs niet gevonden.", { status: 404 });
  if (c.revokedAt) return new Response("Dit bewijs is ingetrokken; er is geen certificaat beschikbaar.", { status: 410 });
  const d = describeCredential(c);
  const url = `${site.url}/verify/${c.verificationCode}`;
  const hue = d.course ? courseHue(d.course.slug) : "lavender";

  const pdf = await PDFDocument.create();
  pdf.setTitle(`${TITLE[c.kind]} · ${d.subjectTitle}`);
  pdf.setAuthor(site.name);
  pdf.setSubject(`${d.name}, uitgereikt aan ${c.learnerName}`);
  pdf.setLanguage("nl-NL");
  pdf.setCreator(site.name);
  const page = pdf.addPage([842, 595]);
  const regular = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const mono = await pdf.embedFont(StandardFonts.Courier);
  const ink = token("--fg");
  const muted = token("--fg-muted");

  // Papier en rand.
  page.drawRectangle({ x: 0, y: 0, width: 842, height: 595, color: token("--bg") });
  page.drawRectangle({ x: 28, y: 28, width: 786, height: 539, color: token("--bg-elevated"), borderColor: token("--line-strong"), borderWidth: 1 });

  // Merk.
  page.drawRectangle({ x: 64, y: 512, width: 5, height: 18, color: ink });
  page.drawRectangle({ x: 77, y: 512, width: 5, height: 18, color: ink });
  page.drawRectangle({ x: 64, y: 519, width: 18, height: 4, color: ink });
  page.drawText(site.name, { x: 92, y: 515, size: 15, font: bold, color: ink });
  page.drawText(TITLE[c.kind].toUpperCase(), { x: 64, y: 470, size: 10, font: mono, color: muted });

  // Badge rechts, dezelfde vorm als op het scherm.
  const bx = 600;
  const by = 470;
  const s = 1.0;
  page.drawSvgPath(OUTLINE[c.kind], { x: bx, y: by - 5 * s, scale: s, color: token(`--mat-${hue}-left`), borderColor: ink, borderWidth: 2.5 });
  page.drawSvgPath(OUTLINE[c.kind], { x: bx, y: by, scale: s, color: token(`--mat-${hue}-top`), borderColor: ink, borderWidth: 2.5 });
  page.drawSvgPath(INNER[c.kind], { x: bx, y: by, scale: s, borderColor: token(`--ink-${hue}`), borderWidth: 1.4 });
  page.drawSvgPath(SYMBOL[c.kind], { x: bx, y: by, scale: s, borderColor: token(`--ink-${hue}`), borderWidth: 5 });

  // Tekst.
  page.drawText(`Hierbij verklaart ${site.name} dat`, { x: 64, y: 420, size: 13, font: regular, color: muted });
  page.drawText(c.learnerName, { x: 64, y: 380, size: 32, font: bold, color: ink, maxWidth: 500 });
  const what = c.kind === "path" ? "de leerroute heeft afgerond:" : c.kind === "assessed" ? "de cursus heeft afgerond en de kennistoetsen heeft gehaald:" : "alle lessen van de cursus heeft afgerond:";
  page.drawText(what, { x: 64, y: 345, size: 13, font: regular, color: muted });
  page.drawText(d.subjectTitle, { x: 64, y: 315, size: 20, font: bold, color: ink, maxWidth: 520 });
  page.drawText(KIND_MEANING[c.kind], { x: 64, y: 270, size: 10.5, font: regular, color: muted, maxWidth: 500, lineHeight: 14 });
  const skills = (d.def?.skills ?? []).slice(0, 3);
  if (skills.length) {
    page.drawText(c.kind === "path" ? "Cursussen" : c.kind === "project" ? "Getoetst in het eindproject" : "Behandeld in de cursus", { x: 64, y: 215, size: 9.5, font: bold, color: ink });
    skills.forEach((sk, i) => page.drawText(`• ${sk}`, { x: 64, y: 199 - i * 14, size: 9.5, font: regular, color: muted, maxWidth: 520 }));
  }

  // Voet: datum, id, controle-adres.
  page.drawLine({ start: { x: 64, y: 120 }, end: { x: 778, y: 120 }, thickness: 0.8, color: token("--line-strong") });
  page.drawText(`Uitgereikt ${formatDate(c.issuedAt)}`, { x: 64, y: 98, size: 10, font: regular, color: ink });
  page.drawText(`ID ${c.verificationCode}`, { x: 64, y: 82, size: 9, font: mono, color: muted });
  page.drawText(`Controleer dit bewijs: ${url}`, { x: 64, y: 62, size: 9.5, font: regular, color: ink });
  page.drawText("Geen formele accreditatie. De geldigheid staat op de verificatiepagina.", { x: 470, y: 98, size: 8.5, font: regular, color: muted });
  page.drawText(site.proposition, { x: 470, y: 82, size: 8.5, font: regular, color: muted });

  const bytes = await pdf.save();
  const file = `human-ahead-${d.course?.slug ?? c.courseSlug}-${c.kind}.pdf`;
  return new Response(new Uint8Array(bytes), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${file}"`,
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
