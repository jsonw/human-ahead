/**
 * De lichte tokens als letterlijke waarden, op één plek.
 *
 * Alles in de site gebruikt `var(--…)` uit globals.css. Twee dingen kunnen
 * dat niet: een los SVG-bestand (catalogus, icoon, logo) en het OG-beeld,
 * dat buiten de browser wordt gerenderd. Die halen hun kleuren hier
 * vandaan, zodat er nergens anders een losse hexwaarde staat. Verandert
 * globals.css, dan verandert dit bestand mee.
 */
export const LIGHT_TOKENS: Record<string, string> = {
  "--bg": "#f3eadd",
  "--bg-elevated": "#fbf7f0",
  "--bg-muted": "#ecebe8",
  "--fg": "#1e1b17",
  "--fg-inverse": "#f3eadd",
  "--fg-muted": "#352f28",
  "--fg-subtle": "#4f473e",
  "--line": "#e2d7c5",
  "--line-strong": "#bfae95",
  "--edge": "#1e1b17",
  "--stage": "#fffdf9",
  "--groove": "#ece3d5",
  "--info": "#6b4dbe",
  "--ok": "#3d7d32",
  "--warn": "#b5761c",
  "--error": "#b23a2c",
  "--ink-lavender": "#4f37a8",
  "--ink-peach": "#7f4c10",
  "--ink-sky": "#1f4f8f",
  "--ink-mint": "#2e6126",
  "--ink-lemon": "#6e530a",
  "--ink-rose": "#94304f",
  "--ink-clay": "#844624",
  "--mat-lavender-top": "#eae2f6",
  "--mat-lavender-left": "#d0c2eb",
  "--mat-lavender-right": "#b5a3db",
  "--mat-peach-top": "#f7e3c1",
  "--mat-peach-left": "#edcb98",
  "--mat-peach-right": "#dab27b",
  "--mat-sky-top": "#e0ecf8",
  "--mat-sky-left": "#bed4ee",
  "--mat-sky-right": "#9ebbdf",
  "--mat-mint-top": "#e4f1d7",
  "--mat-mint-left": "#c4dfae",
  "--mat-mint-right": "#a4c78c",
  "--mat-lemon-top": "#f8edc6",
  "--mat-lemon-left": "#edd891",
  "--mat-lemon-right": "#d9be68",
  "--mat-rose-top": "#f6dde3",
  "--mat-rose-left": "#e9bcc8",
  "--mat-rose-right": "#d69cad",
  "--mat-clay-top": "#f4dfcf",
  "--mat-clay-left": "#e7c1a6",
  "--mat-clay-right": "#d3a384",
  "--mat-paper-top": "#fcf8f1",
  "--mat-paper-left": "#eadfcf",
  "--mat-paper-right": "#d7c8b3",
  "--mat-ink-top": "#3b362f",
  "--mat-ink-left": "#29251f",
  "--mat-ink-right": "#191612",
  "--mat-skin-top": "#fbeadb",
  "--mat-skin-left": "#f1d2b9",
  "--mat-skin-right": "#ddb496",
  "--mat-error-top": "#f4d2cc",
  "--mat-error-left": "#e7aca3",
  "--mat-error-right": "#d38a80",
  "--mark-ink-top": "#3b362f",
  "--mark-ink-left": "#29251f",
  "--mark-ink-right": "#191612",
  "--font-sans": '"Instrument Sans", system-ui, sans-serif',
  "--font-mono": '"JetBrains Mono", ui-monospace, monospace',
  "--font-display": '"Bricolage Grotesque", system-ui, sans-serif',
};

/** Kleur van de browserbalk per thema (`theme-color`); het donkere papier staat in globals.css als `--bg` onder `[data-theme="dark"]`. */
export const THEME_COLOR = { light: LIGHT_TOKENS["--bg"], dark: "#16140f" } as const;

/** `:root { … }` voor in een los SVG-bestand. */
export function tokensCss(tokens = LIGHT_TOKENS) {
  return `:root { ${Object.entries(tokens)
    .map(([k, v]) => `${k}: ${v};`)
    .join(" ")} }`;
}

/** Vervangt elke `var(--naam)` door de letterlijke waarde, voor omgevingen zonder CSS-variabelen. */
export function resolveVars(markup: string, tokens = LIGHT_TOKENS) {
  return markup.replace(/var\((--[a-z0-9-]+)\)/g, (m, name: string) => tokens[name] ?? m);
}
