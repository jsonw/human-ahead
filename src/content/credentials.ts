import { flatLessons, publishedCourses } from "@/content/courses";
import { learningPaths } from "@/content/paths";
import type { Course } from "@/content/types";

/**
 * Digitale bewijzen (credentials) van Human Ahead. Eén plek voor wat elk bewijs betekent, wat
 * ervoor nodig is en welke vaardigheden het laat zien. Zie docs/human-ahead/digital-credential-architecture.md.
 *
 * Vier soorten, bewust niet gelijkwaardig:
 *   completion  Cursus afgerond: alle lessen afgerond. Zegt dat je de stof hebt doorlopen.
 *   assessed    Kennis getoetst: cursus afgerond én alle modulequizzen gehaald (70% of meer).
 *   path        Leerroute afgerond: alle cursussen van een leerroute afgerond.
 *   project     Toegepast project: eindproject beoordeeld door een mens volgens een rubric.
 *               Nog niet beschikbaar: daar hoort een beoordelingsproces bij dat er nog niet is.
 *
 * Mijlpalen (eerste les, zeven dagen op rij, honderd lessen) zijn géén credentials; die staan in
 * gamification.ts en worden ook zo gepresenteerd.
 */

export type CredentialKind = "completion" | "assessed" | "path" | "project";

export type CredentialDef = {
  /** Stabiel id, ook geschikt voor een latere Open Badges-export: `${subject}:${kind}`. */
  id: string;
  kind: CredentialKind;
  /** Cursus- of leerroute-slug. */
  subject: string;
  title: string;
  /** Wat het bewijs betekent, in één zin. */
  meaning: string;
  /** Waaraan je moest voldoen. */
  requirements: string[];
  /** Wat iemand met dit bewijs heeft laten zien. */
  skills: string[];
  /** Kan een leerling dit nu verdienen? */
  available: boolean;
  /** Versie van de cursusinhoud waarvoor het geldt. */
  version: number;
};

export const KIND_LABEL: Record<CredentialKind, string> = {
  completion: "Cursus afgerond",
  assessed: "Kennis getoetst",
  path: "Leerroute afgerond",
  project: "Toegepast project",
};

/** Wat elk soort bewijs wel en niet zegt. Staat op de verificatiepagina en het certificaat. */
export const KIND_MEANING: Record<CredentialKind, string> = {
  completion: "De houder heeft alle lessen van de cursus afgerond. Dit is een bewijs van deelname, geen toets.",
  assessed: "De houder heeft de cursus afgerond en alle kennistoetsen per module gehaald (minimaal 70% goed). Dit toetst kennis, geen praktijkvaardigheid.",
  path: "De houder heeft alle cursussen van deze leerroute afgerond.",
  project: "Het eindproject van de houder is door een beoordelaar van Human Ahead getoetst aan een vast beoordelingsschema.",
};

function quizModules(course: Course) {
  return course.modules.filter((m) => m.quiz && m.quiz.some((q) => q.kind !== "reflection"));
}

function courseCredentials(course: Course): CredentialDef[] {
  const lessons = flatLessons(course).length;
  const quizzes = quizModules(course).length;
  const skills = course.youLearn.slice(0, 5);
  return [
    {
      id: `${course.slug}:completion`,
      kind: "completion",
      subject: course.slug,
      title: course.title,
      meaning: KIND_MEANING.completion,
      requirements: [`Alle ${lessons} lessen van de cursus afgerond.`],
      skills,
      available: true,
      version: course.contentVersion,
    },
    {
      id: `${course.slug}:assessed`,
      kind: "assessed",
      subject: course.slug,
      title: course.title,
      meaning: KIND_MEANING.assessed,
      requirements: [`Alle ${lessons} lessen van de cursus afgerond.`, `Alle ${quizzes} modulequizzen gehaald, elk met minimaal 70% goed.`],
      skills,
      available: quizzes > 0,
      version: course.contentVersion,
    },
    {
      id: `${course.slug}:project`,
      kind: "project",
      subject: course.slug,
      title: course.finalProject.title,
      meaning: KIND_MEANING.project,
      requirements: ["Cursus afgerond.", `Eindproject ingeleverd: ${course.finalProject.deliverables.slice(0, 2).join("; ")}.`, "Beoordeeld door een mens volgens het beoordelingsschema van de cursus."],
      skills,
      available: false,
      version: course.contentVersion,
    },
  ];
}

function pathCredentials(): CredentialDef[] {
  return learningPaths.map((p) => ({
    id: `${p.slug}:path`,
    kind: "path" as const,
    subject: p.slug,
    title: p.title,
    meaning: KIND_MEANING.path,
    requirements: [`Alle ${p.courses.length} cursussen van de leerroute afgerond.`],
    skills: p.courses.map((c) => publishedCourses.find((x) => x.slug === c)?.title ?? c),
    available: p.courses.every((c) => publishedCourses.some((x) => x.slug === c)),
    version: 1,
  }));
}

export const credentials: CredentialDef[] = [...publishedCourses.flatMap(courseCredentials), ...pathCredentials()];

export function getCredential(subject: string, kind: CredentialKind) {
  return credentials.find((c) => c.subject === subject && c.kind === kind) ?? null;
}

export type LearnerProgress = {
  /** Per cursus de afgeronde lessen. */
  done: Map<string, Set<string>>;
  /** Gehaalde quizzen als "cursus/module". */
  passedQuizzes: Set<string>;
};

/** Voortgang naar een bewijs, in stappen die iemand kan zetten. Geen percentages voor beoordelingen. */
export function progressToward(def: CredentialDef, p: LearnerProgress): { met: boolean; steps: Array<{ label: string; done: number; total: number }> } {
  if (def.kind === "path") {
    const path = learningPaths.find((x) => x.slug === def.subject)!;
    const finished = path.courses.filter((c) => {
      const course = publishedCourses.find((x) => x.slug === c);
      return course && flatLessons(course).every((l) => p.done.get(c)?.has(l.slug));
    }).length;
    return { met: finished === path.courses.length, steps: [{ label: "Cursussen afgerond", done: finished, total: path.courses.length }] };
  }
  const course = publishedCourses.find((x) => x.slug === def.subject);
  if (!course) return { met: false, steps: [] };
  const all = flatLessons(course);
  const lessons = all.filter((l) => p.done.get(course.slug)?.has(l.slug)).length;
  const steps = [{ label: "Lessen afgerond", done: lessons, total: all.length }];
  if (def.kind === "completion") return { met: lessons === all.length, steps };
  const qm = quizModules(course);
  const quizzes = qm.filter((m) => p.passedQuizzes.has(`${course.slug}/${m.slug}`)).length;
  steps.push({ label: "Modulequizzen gehaald", done: quizzes, total: qm.length });
  if (def.kind === "assessed") return { met: lessons === all.length && quizzes === qm.length && qm.length > 0, steps };
  // Project: vraagt een beoordeling; voortgang alleen tot en met de voorwaarden die de leerling zelf haalt.
  return { met: false, steps };
}

/** Welke bewijzen iemand nu verdient (server-side gebruikt bij afronden en quizzen). */
export function earnedCredentials(p: LearnerProgress): CredentialDef[] {
  return credentials.filter((c) => c.available && progressToward(c, p).met);
}

/**
 * LinkedIn "Toevoegen aan profiel". LinkedIn vult het formulier volgens de eigen hulppagina's niet
 * meer betrouwbaar vooraf in; de link opent het juiste formulier, de leerling vult de gegevens in
 * (we tonen ze met kopieerknoppen). Zie docs/human-ahead/linkedin-credential-integration.md.
 */
export function linkedInAddUrl(o: { name: string; organizationName: string; organizationId?: string; issued: Date; certUrl: string; certId: string }) {
  const q = new URLSearchParams({ startTask: "CERTIFICATION_NAME", name: o.name });
  if (o.organizationId) q.set("organizationId", o.organizationId);
  else q.set("organizationName", o.organizationName);
  q.set("issueYear", String(o.issued.getUTCFullYear()));
  q.set("issueMonth", String(o.issued.getUTCMonth() + 1));
  q.set("certUrl", o.certUrl);
  q.set("certId", o.certId);
  return `https://www.linkedin.com/profile/add?${q.toString()}`;
}
