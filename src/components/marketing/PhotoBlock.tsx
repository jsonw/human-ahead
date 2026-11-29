import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Photography with a job. Two layouts:
 * - "split": image beside a short statement (recognition / aspiration)
 * - "band": full-width image with a one-line caption (humanity / story)
 * Images live in /public/photos (see docs/image-licenses.md); always
 * served through next/image with explicit sizes.
 */
export type Photo = { src: string; alt: string; width?: number; height?: number };

export function PhotoSplit({ photo, eyebrow, title, children, overlay, reverse = false, priority = false, className }: { photo: Photo; eyebrow?: string; title: ReactNode; children?: ReactNode; overlay?: ReactNode; reverse?: boolean; priority?: boolean; className?: string }) {
  return (
    <div className={cn("grid items-center gap-8 lg:grid-cols-2 lg:gap-16", className)}>
      <figure className={cn("relative overflow-hidden rounded-2xl", reverse && "lg:order-2")}>
        <Image src={photo.src} alt={photo.alt} width={photo.width ?? 1800} height={photo.height ?? 1200} sizes="(min-width: 1024px) 50vw, 100vw" priority={priority} className="aspect-[4/3] h-auto w-full object-cover" />
        <span aria-hidden className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-line" />
        {overlay}
      </figure>
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className="mt-3 font-display text-h2 font-semibold sm:text-h1">{title}</h2>
        {children && <div className="mt-5 space-y-4 text-lead leading-relaxed text-fg-muted">{children}</div>}
      </div>
    </div>
  );
}

export function PhotoBand({ photo, caption, height = "md", className }: { photo: Photo; caption?: ReactNode; height?: "sm" | "md" | "lg"; className?: string }) {
  const h = { sm: "h-[16rem] sm:h-[20rem]", md: "h-[20rem] sm:h-[28rem]", lg: "h-[24rem] sm:h-[36rem]" }[height];
  return (
    <figure className={cn("relative overflow-hidden", className)}>
      <div className={cn("relative w-full", h)}>
        <Image src={photo.src} alt={photo.alt} fill sizes="100vw" className="object-cover" />
      </div>
      {/* Onderschrift onder het beeld op een wit vlak: geen verloop over de foto, altijd leesbaar. */}
      {caption && (
        <figcaption className="border-b border-line bg-bg-elevated px-5 py-4 sm:px-8">
          <div className="mx-auto max-w-6xl text-copy text-fg-muted">{caption}</div>
        </figcaption>
      )}
    </figure>
  );
}

/** Three small portraits of the example businesses, used wherever they are introduced. */
export const examplePhotos = {
  "studio-noord": { src: "/photos/studio-samples.jpg", alt: "Interieurontwerpers vergelijken stalen en kleuren aan een werktafel" },
  "van-dijk": { src: "/photos/installer.jpg", alt: "Installateur werkt aan een verwarmingsinstallatie" },
  mira: { src: "/photos/coach-conversation.jpg", alt: "Twee mensen in gesprek bij een raam, één maakt aantekeningen" },
} as const;

export const photos = {
  desk: { src: "/photos/desk-entrepreneur.jpg", alt: "Ondernemer werkt met laptop en notitieboek aan een bureau" },
  team: { src: "/photos/team-laptop.jpg", alt: "Klein team overlegt rond één laptop" },
  workshop: { src: "/photos/workshop-learning.jpg", alt: "Groep volwassenen in een training met laptops" },
  mature: { src: "/photos/mature-entrepreneur.jpg", alt: "Ondernemer werkt geconcentreerd op een laptop met een kop koffie" },
  shop: { src: "/photos/shop-owner.jpg", alt: "Winkelier achter schappen met eigen producten" },
  ...examplePhotos,
} as const;
