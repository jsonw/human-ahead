import type { Metadata } from "next";
import { BadgeIcon } from "@/components/learn/BadgeIcon";
import { ProgressBar } from "@/components/ui/Progress";
import { badges, levels } from "@/content/gamification";
import { levelInfo } from "@/lib/learning";
import { requireSession } from "@/lib/session";
import { cn, formatDate, formatNumber } from "@/lib/utils";

export const metadata: Metadata = { title: "Achievements", robots: { index: false } };

export default async function AchievementsPage() {
  const { repo } = await requireSession("/app/achievements");
  const [earned, xp] = await Promise.all([repo.getBadges(), repo.getTotalXp()]);
  const level = levelInfo(xp);
  const earnedMap = new Map(earned.map((b) => [b.slug, b.earnedAt]));

  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-3xl font-bold sm:text-4xl">Achievements</h1>
        <p className="mt-2 text-fg-muted">Wat je hebt bereikt. Geen kinderspel, wel een eerlijke stand van zaken.</p>
      </header>

      <section className="rounded-xl border border-line bg-bg-elevated p-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-fg-subtle">Niveau</p>
            <p className="mt-1 font-display text-3xl font-bold">{level.current.name}</p>
            <p className="text-sm text-fg-muted">{formatNumber(level.xp)} XP</p>
          </div>
          {level.next && <p className="text-sm text-fg-muted">Nog {formatNumber(level.next.minXp - level.xp)} XP tot {level.next.name}</p>}
        </div>
        <div className="mt-4"><ProgressBar value={level.progress} label="Voortgang naar volgend niveau" /></div>
        <ol className="mt-5 flex flex-wrap gap-2">
          {levels.map((l) => (
            <li key={l.slug} className={cn("rounded-full px-3 py-1.5 text-xs", level.xp >= l.minXp ? "bg-bg-inverse text-fg-inverse" : "bg-bg-muted text-fg-subtle")}>{l.name} · {formatNumber(l.minXp)}</li>
          ))}
        </ol>
      </section>

      <section>
        <h2 className="font-display text-lg font-bold">Badges</h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {badges.map((b) => {
            const at = earnedMap.get(b.slug);
            return (
              <li key={b.slug} className={cn("flex gap-4 rounded-xl border p-5", at ? "border-accent/50 bg-bg-elevated" : "border-line bg-bg-elevated opacity-60")}>
                <BadgeIcon slug={b.slug} earned={Boolean(at)} />
                <div>
                  <p className="font-display text-base font-semibold">{b.name}</p>
                  <p className="mt-0.5 text-sm text-fg-muted">{b.description}</p>
                  <p className="mt-1.5 text-xs text-fg-subtle">{at ? `Behaald ${formatDate(at)}` : "Nog niet behaald"}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
