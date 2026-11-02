import type { ReactNode } from "react";
import { Footer } from "@/components/marketing/Footer";
import { Header } from "@/components/marketing/Header";
import { demoEnabled } from "@/lib/demo";
import { getUser } from "@/lib/supabase/server";

/** Public site shell. The authenticated app has its own, calmer shell. */
export default async function MarketingLayout({ children }: { children: ReactNode }) {
  const user = await getUser();

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-accent-fg"
      >
        Naar de inhoud
      </a>
      <Header signedIn={Boolean(user)} demo={demoEnabled} />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
    </>
  );
}
