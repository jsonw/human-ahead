import type { Metadata } from "next";
import { BusinessForm } from "@/components/learn/BusinessForm";
import { ProfileForm } from "@/components/learn/ProfileForm";
import { requireSession } from "@/lib/session";

export const metadata: Metadata = { title: "Profiel", robots: { index: false } };

export default async function ProfilePage() {
  const { repo, user, profile } = await requireSession("/app/profile");
  const business = await repo.getBusiness();

  return (
    <div className="mx-auto max-w-3xl space-y-10">
      <header>
        <h1 className="font-display text-h1 font-bold leading-[1.1] tracking-[-0.02em]">Profiel</h1>
        <p className="mt-2 max-w-2xl text-lead text-fg-muted">Wie je bent en wat je bedrijf doet. Daarmee passen we oefeningen en aanbevelingen aan op jouw bedrijf. Je bepaalt zelf wat je opslaat.</p>
      </header>
      <section className="surface p-6">
        <h2 className="font-display text-lg font-bold">Jij</h2>
        <div className="mt-4"><ProfileForm fullName={profile?.fullName ?? ""} company={profile?.company ?? ""} email={user.email} /></div>
      </section>
      <section className="surface p-6">
        <h2 className="font-display text-lg font-bold">Mijn bedrijf</h2>
        <p className="mt-1 text-sm text-fg-subtle">Alleen wat je zelf invult. Geen gevoelige bedrijfsinformatie nodig.</p>
        <div className="mt-4">
          <BusinessForm
            initial={{
              name: business?.name ?? "",
              website: business?.website ?? "",
              sector: business?.sector ?? "",
              audience: business?.audience ?? "",
              services: business?.services ?? "",
              objectives: business?.objectives ?? "",
              competitors: (business?.competitors ?? []).join(", "),
              brandDescription: business?.brandDescription ?? "",
            }}
          />
        </div>
      </section>
    </div>
  );
}
