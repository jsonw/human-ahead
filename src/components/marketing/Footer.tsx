import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { footerColumns } from "@/config/navigation";
import { site } from "@/config/site";
import { company } from "@/config/company";
import { CookieSettingsButton } from "@/components/consent/CookieSettingsButton";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-line bg-bg-elevated/40">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_repeat(4,1fr)]">
          <div className="max-w-xs">
            <Logo />
            <p className="mt-5 font-display text-xl font-semibold leading-snug text-fg">{site.campaignLine}</p>
            <p className="mt-3 text-sm leading-relaxed text-fg-subtle">{site.entityDescription}</p>
          </div>

          {footerColumns.map((column) => (
            <div key={column.label}>
              <h2 className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-fg-subtle">{column.label}</h2>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-fg-muted transition-colors hover:text-fg">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-7 text-xs text-fg-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {company.tradeName}. {site.taglineInternational}
            {!company.kvk.startsWith("[") && <span className="block sm:inline sm:before:content-['_·_']">KVK {company.kvk}</span>}
          </p>
          <div className="flex items-center gap-5">
            <a href={`mailto:${site.email}`} className="hover:text-fg">
              {site.email}
            </a>
            <a href={site.social.linkedin} className="hover:text-fg" rel="noopener">
              LinkedIn
            </a>
            <CookieSettingsButton />
          </div>
        </div>
      </div>
    </footer>
  );
}
