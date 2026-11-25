import { permanentRedirect } from "next/navigation";

/** "Voor bedrijven" en "Teams" waren voor 80% dezelfde pagina; /teams is de ene bestemming. */
export default function ForBusinessPage() {
  permanentRedirect("/teams");
}
