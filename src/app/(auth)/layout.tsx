import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

/** Calm shell for login, register and password reset. */
export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="px-5 py-6 sm:px-8">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <Logo />
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-fg-subtle hover:text-fg">
              <ArrowLeft className="size-3.5" aria-hidden />
              Terug naar de site
            </Link>
          </div>
        </div>
      </header>
      <main className="flex flex-1 items-center justify-center px-5 py-10 sm:px-8">{children}</main>
    </div>
  );
}
