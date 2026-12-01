import type { LessonQuiz } from "./types";
import { quizzes as q0 } from "./ai-assistent";
import { quizzes as q1 } from "./ai-assistenten";
import { quizzes as q2 } from "./ai-automatiseren";
import { quizzes as q3 } from "./ai-content";
import { quizzes as q4 } from "./ai-klantcontact";
import { quizzes as q5 } from "./ai-marketing";
import { quizzes as q6 } from "./ai-operating-system";
import { quizzes as q7 } from "./ai-voor-ondernemers";
import { quizzes as q8 } from "./bouwen-met-ai";
import { quizzes as q9 } from "./kcc-agent-assist";
import { quizzes as q10 } from "./klantcontact-zes-toepassingen";
import { quizzes as q11 } from "./lessons-ai-assistenten";
import { quizzes as q12 } from "./lessons-ai-automatiseren";
import { quizzes as q13 } from "./lessons-ai-content";
import { quizzes as q14 } from "./lessons-ai-klantcontact";
import { quizzes as q15 } from "./lessons-ai-marketing";
import { quizzes as q16 } from "./lessons-ai-operating-system";
import { quizzes as q17 } from "./lessons-ai-voor-ondernemers";
import { quizzes as q18 } from "./lessons-bouwen-met-ai";
import { quizzes as q19 } from "./lessons-seo-geo-a";
import { quizzes as q20 } from "./lessons-seo-geo-b";
import { quizzes as q21 } from "./prompt-naar-app";
import { quizzes as q22 } from "./rag-ophalen-context-antwoorden";
import { quizzes as q23 } from "./seo-geo";
import { quizzes as q24 } from "./stemprofiel-bouwen";
import { quizzes as q25 } from "./trucje-of-briefing";
import { quizzes as q26 } from "./vijf-lagen-webapp";
import { quizzes as q27 } from "./visual-first-standard";
import { quizzes as q28 } from "./workflow-zes-blokken";

/**
 * Alle afrondingsquizzen, per scène-id (de `scene` van een les). Alleen in servercode importeren: hier
 * staan de antwoorden in. Elk scènebestand heeft een quizbestand met dezelfde naam in deze map.
 */
const parts: Array<Record<string, LessonQuiz>> = [q0, q1, q2, q3, q4, q5, q6, q7, q8, q9, q10, q11, q12, q13, q14, q15, q16, q17, q18, q19, q20, q21, q22, q23, q24, q25, q26, q27, q28];

export function quizForScene(sceneId: string | undefined | null): LessonQuiz | null {
  if (!sceneId) return null;
  for (const p of parts) if (p[sceneId]) return p[sceneId];
  return null;
}

/** Alle scène-ids met een quiz (voor de controle in de tests). */
export function quizSceneIds(): string[] {
  return parts.flatMap((p) => Object.keys(p));
}
