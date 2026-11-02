import type { Metadata } from "next";
import Link from "next/link";
import { company } from "@/config/company";
import { logout } from "@/app/(auth)/actions";

export const metadata: Metadata = { title: "Account geblokkeerd", robots: { index: false } };

export default function SuspendedPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6 py-16">
      <h1 className="text-2xl font-bold">Dit account is tijdelijk geblokkeerd</h1>
      <p className="mt-3 text-sm text-fg-muted">Je kunt op dit moment niet inloggen in de leeromgeving. Als je denkt dat dit een vergissing is, mail dan naar <a href={`mailto:${company.supportEmail}`} className="underline underline-offset-4">{company.supportEmail}</a>; een mens kijkt ernaar binnen één werkdag.</p>
      <form action={logout} className="mt-6"><button type="submit" className="text-sm underline underline-offset-4">Uitloggen</button></form>
      <p className="mt-8 text-xs text-fg-subtle"><Link href="/" className="underline underline-offset-4">Terug naar de website</Link></p>
    </main>
  );
}
