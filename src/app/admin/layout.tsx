import type { ReactNode } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Logo } from "@/components/ui/Logo";
import { getProfile, getUser } from "@/lib/supabase/server";

const nav = [
  { label: "Overzicht", href: "/admin" },
  { label: "Gebruikers", href: "/admin/users" },
  { label: "Support", href: "/admin/support" },
  { label: "Review", href: "/admin/review" },
  { label: "Cursussen", href: "/admin/courses" },
  { label: "Content", href: "/admin/content" },
  { label: "Tools", href: "/admin/tools" },
  { label: "Auditlog", href: "/admin/audit" },
];

/** Admin area. Server-side guarded: only profiles with role = 'admin'. */
export default async function AdminLayout({ children }: { children: ReactNode }) {
  const user = await getUser();
  if (!user) redirect("/login?next=/admin");
  const profile = await getProfile();
  if (profile?.role !== "admin") redirect("/app");

  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-line bg-bg-elevated/60 px-5 sm:px-8">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <Logo compact />
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-fg-subtle">Admin</span>
            <nav className="hidden items-center gap-1 md:flex">
              {nav.map((n) => (
                <Link key={n.href} href={n.href} className="rounded-full px-3 py-1.5 text-sm text-fg-muted hover:bg-bg-muted hover:text-fg">{n.label}</Link>
              ))}
            </nav>
          </div>
          <Link href="/app" className="text-sm text-fg-subtle hover:text-fg">Naar de app</Link>
        </div>
      </header>
      <main className="flex-1 px-5 py-8 sm:px-8"><div className="mx-auto max-w-6xl">{children}</div></main>
    </div>
  );
}
