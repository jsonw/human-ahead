"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

type Theme = "light" | "dark";

/** Subscribe to the data-theme attribute so the toggle always reflects reality. */
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}
const getSnapshot = (): Theme => (document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light");
const getServerSnapshot = (): Theme => "light";

export function ThemeToggle({ className }: { className?: string }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("ha-theme", next);
    } catch {
      // Storage can be unavailable (private mode). The attribute still applies.
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === "dark" ? "Schakel naar licht thema" : "Schakel naar donker thema"}
      className={cn("grid size-9 place-items-center rounded-[10px] text-fg-muted transition-colors hover:bg-bg-muted hover:text-fg", className)}
    >
      {theme === "dark" ? <Sun className="size-4" strokeWidth={1.6} aria-hidden /> : <Moon className="size-4" strokeWidth={1.6} aria-hidden />}
    </button>
  );
}
