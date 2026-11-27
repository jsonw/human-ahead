import { permanentRedirect } from "next/navigation";

/**
 * Oude adressen van certificaten blijven werken: ze verwijzen permanent door naar de
 * verificatiepagina, die het bewijs opnieuw controleert (inclusief intrekking).
 */
export default async function CertificateRedirect({ params }: PageProps<"/certificate/[id]">) {
  const { id } = await params;
  permanentRedirect(`/verify/${encodeURIComponent(id)}`);
}
