import type { Resource } from "@/content/types";

/**
 * Welke formaten een materiaal krijgt, volgt uit zijn soort (brief §11):
 * invullen → DOCX, printen → PDF, prompts → kopiëren. De bestanden komen
 * uit `scripts/build-resources.ts` (bron: src/content/resources/*.md).
 */
export type ResourceFormat = "pdf" | "docx" | "copy" | "app";

export const FORMAT_LABEL: Record<ResourceFormat, string> = { pdf: "Download PDF", docx: "Download DOCX", copy: "Kopieer prompts", app: "Afvinken in de app" };
export const KIND_LABEL: Record<Resource["kind"], string> = { template: "Sjabloon", checklist: "Checklist", workbook: "Werkboek", canvas: "Canvas", "prompt-set": "Promptset" };
export const KIND_USE: Record<Resource["kind"], string> = {
  template: "Vul in en bewaar bij je project.",
  checklist: "Print of open, vink af vóór je iets verstuurt of publiceert.",
  workbook: "Werk stap voor stap door; dit is je eindproject.",
  canvas: "Vul op één pagina in, samen of alleen.",
  "prompt-set": "Kopieer en plak in je AI-assistent; vul de variabelen in.",
};

export function resourceFormats(kind: Resource["kind"]): ResourceFormat[] {
  switch (kind) {
    case "checklist":
      return ["app", "pdf", "docx"];
    case "prompt-set":
      return ["copy", "pdf"];
    default:
      return ["docx", "pdf"];
  }
}

/** Pagina in de app waar je het materiaal leest en afvinkt. */
export function resourceAppHref(file: string) {
  return `/app/templates/${file.replace(/\.md$/, "")}`;
}

/** Pad van een gebouwd bestand; `file` in de content is de .md-naam. */
export function resourceHref(file: string, format: "pdf" | "docx") {
  return `/templates/${file.replace(/\.md$/, "")}.${format}`;
}
export function resourceMarkdownHref(file: string) {
  return `/templates/${file}`;
}
