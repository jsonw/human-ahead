import { flatLessons, courses } from "@/content/courses";
import { workMarkdown } from "@/content/work/export";
import { getEntitlements } from "@/lib/entitlements";
import { getSession } from "@/lib/session";

/** Download van het werkstuk van een les: alleen voor wie de les mag openen. */
export async function GET(_req: Request, ctx: { params: Promise<{ scene: string }> }) {
  const { scene } = await ctx.params;
  const session = await getSession();
  if (!session) return new Response("Niet ingelogd.", { status: 401 });
  const lesson = courses.flatMap((c) => flatLessons(c)).find((l) => l.scene === scene);
  if (!lesson) return new Response("Onbekend werkstuk.", { status: 404 });
  if (!getEntitlements(session.profile).canAccessCourse(lesson)) return new Response("Deze les is alleen voor leden.", { status: 403 });
  const file = workMarkdown(scene);
  if (!file) return new Response("Deze les heeft geen werkstuk.", { status: 404 });
  return new Response(file.body, {
    headers: {
      "content-type": "text/markdown; charset=utf-8",
      "content-disposition": `attachment; filename="${file.filename}"`,
      "cache-control": "private, no-store",
    },
  });
}
