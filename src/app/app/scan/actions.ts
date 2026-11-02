"use server";

import { track } from "@/lib/analytics";
import { getSession } from "@/lib/session";

/** Logs a completed scan (no answers stored — only which courses came out on top). */
export async function recordScan(courses: string[]) {
  const session = await getSession();
  if (!session || session.isDemo) return;
  await track("scan_completed", { top: courses.slice(0, 3).join(",") }, session.user.id);
}
