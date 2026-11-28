"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { introSeenKey } from "@/components/learn/CourseIntroduction";

/**
 * "Begin de eerste les": de eerste keer via de cursusintroductie, daarna (of na overslaan) direct
 * naar de les. De introductie is geen voorwaarde; zonder opslag gaat de knop gewoon naar de les.
 */
export function StartCourseLink({ slug, lessonHref, children, className }: { slug: string; lessonHref: string; children: ReactNode; className?: string }) {
  const [href, setHref] = useState(lessonHref);
  useEffect(() => {
    const t = window.setTimeout(() => {
      try {
        if (window.localStorage.getItem(introSeenKey(slug)) !== "1") setHref(`/app/courses/${slug}/intro`);
      } catch {}
    }, 0);
    return () => window.clearTimeout(t);
  }, [slug]);
  return (
    <Button href={href} className={className} data-start-course>
      {children}
    </Button>
  );
}
