"use client";

import { useTransition } from "react";
import { ArrowRight } from "lucide-react";
import { enroll } from "@/app/app/actions";
import { Button } from "@/components/ui/Button";

export function EnrollButton({ courseSlug }: { courseSlug: string }) {
  const [pending, start] = useTransition();
  return (
    <Button size="lg" disabled={pending} onClick={() => start(async () => { await enroll(courseSlug); })}>
      {pending ? "Even geduld…" : "Start deze cursus"}
      {!pending && <ArrowRight className="size-4" aria-hidden />}
    </Button>
  );
}
