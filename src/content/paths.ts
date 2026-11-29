import type { LearningPath } from "@/content/types";

export const learningPaths: LearningPath[] = [
  {
    slug: "start-hier",
    title: "Start hier",
    description: "Begrijp AI, bouw een assistent die je bedrijf kent, en maak er een manier van werken van.",
    courses: ["ai-voor-ondernemers", "ai-assistenten", "ai-operating-system"],
    forWho: "Je begint net met AI",
  },
  {
    slug: "groei-en-marketing",
    title: "Groei & marketing",
    description: "Gevonden worden in Google én AI, een campagne bouwen en een contentsysteem dat blijft draaien.",
    courses: ["ai-voor-ondernemers", "seo-geo-ai-search", "ai-marketing", "ai-content"],
    forWho: "Je wilt meer klanten bereiken",
  },
  {
    slug: "automatiseren",
    title: "Automatiseren",
    description: "Van losse gesprekken naar workflows die vanzelf lopen — en begrijpen hoe de techniek eronder werkt.",
    courses: ["ai-voor-ondernemers", "ai-assistenten", "ai-automatiseren", "bouwen-met-ai"],
    forWho: "Je doet elke week hetzelfde werk met de hand",
  },
  {
    slug: "klantcontact",
    title: "Klantcontact",
    description: "Sneller helpen zonder de mens kwijt te raken, en het inbedden in hoe je bedrijf werkt.",
    courses: ["ai-voor-ondernemers", "ai-assistenten", "ai-klantcontact", "ai-operating-system"],
    forWho: "Je krijgt veel klantvragen",
  },
  {
    slug: "ai-builder",
    title: "Zelf bouwen",
    description: "Een eigen assistent, een automatisering en je eerste app met AI.",
    courses: ["ai-voor-ondernemers", "ai-assistenten", "ai-automatiseren", "bouwen-met-ai"],
    forWho: "Je bent nieuwsgierig naar de techniek achter AI",
  },
];

export function getPath(slug: string) {
  return learningPaths.find((p) => p.slug === slug);
}
