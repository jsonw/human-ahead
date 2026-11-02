import type { Metadata } from "next";
import { Badge } from "@/components/ui/Badge";
import { courses, lessonCount, quizCount, videoCount } from "@/content/courses";
import { createClient } from "@/lib/supabase/server";
import { formatDate } from "@/lib/utils";
import { CourseStatusForm } from "./CourseStatusForm";

export const metadata: Metadata = { title: "Admin · Cursussen", robots: { index: false } };

export default async function AdminCoursesPage() {
  const supabase = await createClient();
  const overrides = supabase ? (await supabase.from("courses").select("slug, status, reviewed_at")).data ?? [] : [];
  const map = new Map(overrides.map((o) => [o.slug as string, o]));

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Cursussen</h1>
      <div className="overflow-x-auto rounded-xl border border-line bg-bg-elevated">
        <table className="w-full min-w-[56rem] text-sm">
          <thead className="border-b border-line text-left text-xs uppercase tracking-[0.12em] text-fg-subtle">
            <tr><th className="px-4 py-3">#</th><th className="px-4 py-3">Titel</th><th className="px-4 py-3">Lessen</th><th className="px-4 py-3">Video</th><th className="px-4 py-3">Quiz</th><th className="px-4 py-3">Repo-status</th><th className="px-4 py-3">DB-status</th><th className="px-4 py-3">Gecontroleerd</th></tr>
          </thead>
          <tbody className="divide-y divide-line">
            {courses.map((c) => {
              const o = map.get(c.slug);
              return (
                <tr key={c.slug}>
                  <td className="px-4 py-3 font-mono text-xs">{String(c.number).padStart(2, "0")}</td>
                  <td className="px-4 py-3 font-medium">{c.title}</td>
                  <td className="px-4 py-3">{lessonCount(c)}</td>
                  <td className="px-4 py-3">{videoCount(c)}</td>
                  <td className="px-4 py-3">{quizCount(c)}</td>
                  <td className="px-4 py-3"><Badge tone="neutral">{c.status}</Badge></td>
                  <td className="px-4 py-3">{o ? <CourseStatusForm slug={c.slug} status={o.status as string} /> : <span className="text-xs text-fg-subtle">niet geseed</span>}</td>
                  <td className="px-4 py-3 text-xs text-fg-subtle">{formatDate((o?.reviewed_at as string) ?? c.reviewedAt)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
