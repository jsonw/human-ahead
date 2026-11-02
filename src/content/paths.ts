import type { LearningPath } from "@/content/types";

export const learningPaths: LearningPath[] = [
  {
    slug: "start-hier",
    title: "Start hier",
    description: "Begrijp AI, bouw een assistent die je bedrijf kent, en maak er een manier van werken van.",
    courses: ["ai-voor-ondernemers", "ai-assistenten", "ai-operating-system"],
    forWho: "Iedereen die begint",
  },
  {
    slug: "groei-en-marketing",
    title: "Groei & marketing",
    description: "Gevonden worden in Google én AI, een campagne bouwen en een contentsysteem dat blijft draaien.",
    courses: ["ai-voor-ondernemers", "seo-geo-ai-search", "ai-marketing", "ai-content"],
    forWho: "Ondernemers die meer klanten willen",
  },
  {
    slug: "automatiseren",
    title: "Automatiseren",
    description: "Van losse gesprekken naar workflows die vanzelf lopen — en begrijpen hoe de techniek eronder werkt.",
    courses: ["ai-voor-ondernemers", "ai-assistenten", "ai-automatiseren", "bouwen-met-ai"],
    forWho: "Operations en procesmensen",
  },
  {
    slug: "klantcontact",
    title: "Klantcontact",
    description: "Sneller helpen zonder de mens kwijt te raken, en het inbedden in hoe je bedrijf werkt.",
    courses: ["ai-voor-ondernemers", "ai-assistenten", "ai-klantcontact", "ai-operating-system"],
    forWho: "Bedrijven met veel klantvragen",
  },
  {
    slug: "ai-builder",
    title: "AI Builder",
    description: "Voor wie zelf wil bouwen: assistenten, automatiseringen en je eerste AI-enabled app.",
    courses: ["ai-voor-ondernemers", "ai-assistenten", "ai-automatiseren", "bouwen-met-ai"],
    forWho: "Technisch nieuwsgierige ondernemers",
  },
];

export function getPath(slug: string) {
  return learningPaths.find((p) => p.slug === slug);
}
