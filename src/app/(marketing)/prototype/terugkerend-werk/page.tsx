import type { Metadata } from "next";
import { TerugkerendWerk } from "@/lab/terugkerend-werk/TerugkerendWerk";

/**
 * Referentiescène Visual Storytelling 2.0 (branch design/visual-storytelling-2). Niet in de navigatie en
 * niet in zoekmachines: eerst valideren met echte leerlingen, dan pas uitrollen.
 */
export const metadata: Metadata = {
  title: "Prototype: drie terugkerende taken",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <main className="mx-auto w-full max-w-[78rem] px-4 py-8 sm:px-6">
      <p className="text-[13px] font-medium text-fg-muted">Prototype · Visual Storytelling 2.0 · cursus 9, les 1</p>
      <h1 className="mt-1 font-display text-[30px] font-bold leading-tight">Drie terugkerende taken</h1>
      <p className="mt-2 max-w-[44rem] text-[16px] leading-[1.55] text-fg-muted">
        Een referentiescène voor de nieuwe visuele lesvorm: één vaste werkplek, echt werk dat je ziet gebeuren, één focuspunt tegelijk en een
        zichtbaar gevolg van je keuzes. Bedrijf, namen en cijfers zijn een verzonnen voorbeeld.
      </p>
      <div className="mt-6">
        <TerugkerendWerk />
      </div>
    </main>
  );
}
