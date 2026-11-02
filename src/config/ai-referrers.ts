/**
 * AI assistants as traffic sources. The database table
 * `ai_referrer_sources` mirrors this list (seeded by the migration) so
 * operators can add hosts without a deploy; this file is the fallback and
 * the type source. Keep ids stable: measurements reference them.
 */
export type AiReferrerSource = { id: string; name: string; hosts: string[]; kind: "assistant" | "search" | "other" };

export const aiReferrerSources: AiReferrerSource[] = [
  { id: "chatgpt", name: "ChatGPT", hosts: ["chatgpt.com", "chat.openai.com", "openai.com"], kind: "assistant" },
  { id: "perplexity", name: "Perplexity", hosts: ["perplexity.ai"], kind: "assistant" },
  { id: "copilot", name: "Microsoft Copilot", hosts: ["copilot.microsoft.com", "bing.com/chat"], kind: "assistant" },
  { id: "gemini", name: "Google Gemini", hosts: ["gemini.google.com", "bard.google.com"], kind: "assistant" },
  { id: "claude", name: "Claude", hosts: ["claude.ai"], kind: "assistant" },
  { id: "mistral", name: "Le Chat (Mistral)", hosts: ["chat.mistral.ai"], kind: "assistant" },
  { id: "you", name: "You.com", hosts: ["you.com"], kind: "search" },
  { id: "meta", name: "Meta AI", hosts: ["meta.ai"], kind: "assistant" },
  { id: "duckduckgo-ai", name: "DuckDuckGo AI Chat", hosts: ["duck.ai"], kind: "assistant" },
];

/** What we cannot see: documented so the product never overclaims. */
export const aiReferrerLimitations = [
  "Veel AI-assistenten sturen geen referrer mee; die bezoeken tellen als direct verkeer.",
  "Een klant die je naam hoort en later je URL intypt, is nooit herleidbaar.",
  "Antwoorden zonder klik (alleen een vermelding) zijn per definitie onzichtbaar in verkeersdata.",
  "AI Overviews in Google gebruiken de gewone Google-referrer en zijn niet te onderscheiden van organisch verkeer.",
];
