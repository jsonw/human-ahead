import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Quiz } from "@/components/learn/Quiz";
import { getCourse } from "@/content/courses";
import { getEntitlements } from "@/lib/entitlements";
import { requireSession } from "@/lib/session";

export const metadata: Metadata = { title: "Controleer jezelf", robots: { index: false } };

export default async function QuizPage({ params }: PageProps<"/app/courses/[courseSlug]/quiz/[moduleSlug]">) {
  const { courseSlug, moduleSlug } = await params;
  const course = getCourse(courseSlug);
  const courseModule = course?.modules.find((m) => m.slug === moduleSlug);
  if (!course || !courseModule || !courseModule.quiz) notFound();

  const { profile } = await requireSession(`/app/courses/${courseSlug}/quiz/${moduleSlug}`);
  if (!getEntitlements(profile).canTakeQuizzes) redirect("/membership");

  return (
    <div className="mx-auto max-w-2xl">
      <Link href={`/app/courses/${course.slug}`} className="inline-flex items-center gap-1.5 text-sm text-fg-subtle hover:text-fg"><ArrowLeft className="size-3.5" aria-hidden />{course.title}</Link>
      <header className="mt-6">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-fg-subtle">Controleer jezelf · {courseModule.title}</p>
        <h1 className="mt-2 text-3xl font-bold">Modulequiz</h1>
        <p className="mt-2 text-sm text-fg-muted">{courseModule.quiz.length} vragen. Na elk antwoord lees je waarom. Vanaf 70% is de quiz gehaald; je kunt hem altijd opnieuw doen.</p>
      </header>
      <div className="mt-8"><Quiz courseSlug={course.slug} moduleSlug={courseModule.slug} questions={courseModule.quiz} /></div>
    </div>
  );
}
