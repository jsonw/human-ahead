"use client";

import { useTransition } from "react";
import { setCourseStatus } from "../actions";

export function CourseStatusForm({ slug, status }: { slug: string; status: string }) {
  const [pending, start] = useTransition();
  return (
    <select
      defaultValue={status}
      disabled={pending}
      onChange={(e) => start(async () => { await setCourseStatus(slug, e.target.value); })}
      className="rounded-md border border-line bg-bg px-2 py-1 text-xs"
      aria-label={`Status van ${slug}`}
    >
      {["draft", "review", "published", "archived"].map((s) => (
        <option key={s} value={s}>{s}</option>
      ))}
    </select>
  );
}
