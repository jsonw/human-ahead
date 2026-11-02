/**
 * Legal and contact identity of the business behind Human Ahead.
 *
 * This is the ONLY place where legal identity lives. Legal pages, the footer,
 * invoices/e-mails and structured data all read from here. Values prefixed
 * with "[INVULLEN]" are deliberate launch blockers: they require the real
 * registered details of the owner and must never be invented.
 *
 * Launch checklist: docs/launch-checklist.md → "Bedrijfsgegevens".
 */

const env = (key: string, fallback: string) => process.env[key] ?? fallback;

export const company = {
  /** Registered legal name (as in the KVK register). */
  legalName: env("COMPANY_LEGAL_NAME", "[INVULLEN] Rechtsvorm en statutaire naam"),
  /** Trade name used publicly. */
  tradeName: "Human Ahead",
  address: {
    street: env("COMPANY_STREET", "[INVULLEN] Straat en huisnummer"),
    postalCode: env("COMPANY_POSTAL_CODE", "[INVULLEN] Postcode"),
    city: env("COMPANY_CITY", "[INVULLEN] Plaats"),
    country: "Nederland",
  },
  kvk: env("COMPANY_KVK", "[INVULLEN] KVK-nummer"),
  vat: env("COMPANY_VAT", "[INVULLEN] Btw-identificatienummer"),
  email: env("COMPANY_EMAIL", "hallo@humanahead.nl"),
  supportEmail: env("COMPANY_SUPPORT_EMAIL", "support@humanahead.nl"),
  privacyEmail: env("COMPANY_PRIVACY_EMAIL", "privacy@humanahead.nl"),
  /** Person or role handling legal/privacy requests. */
  legalContact: env("COMPANY_LEGAL_CONTACT", "Privacycoördinator Human Ahead"),
  /** Jurisdiction for the terms. */
  governingLaw: "Nederlands recht",
  competentCourt: env("COMPANY_COURT", "[INVULLEN] Bevoegde rechtbank (bijv. Rechtbank Midden-Nederland)"),
} as const;

/** True when any legal identity field is still a placeholder. */
export function companyIdentityIncomplete(): boolean {
  const values = [company.legalName, company.address.street, company.address.postalCode, company.address.city, company.kvk, company.vat, company.competentCourt];
  return values.some((v) => v.startsWith("[INVULLEN]"));
}

/** Fields still missing, for the admin dashboard and launch checklist. */
export function missingCompanyFields(): string[] {
  const entries: Array<[string, string]> = [
    ["COMPANY_LEGAL_NAME", company.legalName],
    ["COMPANY_STREET", company.address.street],
    ["COMPANY_POSTAL_CODE", company.address.postalCode],
    ["COMPANY_CITY", company.address.city],
    ["COMPANY_KVK", company.kvk],
    ["COMPANY_VAT", company.vat],
    ["COMPANY_COURT", company.competentCourt],
  ];
  return entries.filter(([, v]) => v.startsWith("[INVULLEN]")).map(([k]) => k);
}
