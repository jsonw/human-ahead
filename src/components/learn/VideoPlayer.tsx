"use client";

import { useState } from "react";
import { ListVideo, PlayCircle } from "lucide-react";
import type { VideoRef } from "@/content/types";

/**
 * Provider-agnostic video surface. Renders an embed for YouTube/Vimeo ids;
 * Mux/Bunny ids render via their players once NEXT_PUBLIC_VIDEO_PROVIDER is
 * set. Lessons whose video is not produced yet (`provider: "placeholder"`)
 * show no player at all — never a fake one.
 */
export function VideoPlayer({ video, title }: { video: VideoRef; title: string }) {
  const [chapter, setChapter] = useState<number | null>(null);
  const minutes = Math.floor(video.durationSeconds / 60);
  const seconds = String(video.durationSeconds % 60).padStart(2, "0");

  // No recorded media yet: render nothing. The written lesson is the product;
  // the metadata stays for production (see src/content/video-production).
  // Nog niet opgenomen: zeg dat eerlijk in plaats van stilzwijgend niets te tonen (de stappen staan uitgeschreven onder de video).
  if (video.provider === "placeholder")
    return (
      <div className="stage flex aspect-video items-center justify-center rounded-[10px] border border-line p-6 text-center" role="note">
        <p className="max-w-sm text-[14px] leading-[1.5] text-fg-muted">
          <span className="eyebrow block">Schermopname volgt</span>
          <span className="mt-2 block">De opname voor deze les wordt nog gemaakt. Alle stappen staan hieronder uitgeschreven, zodat je nu al mee kunt bouwen.</span>
        </p>
      </div>
    );

  const src =
    video.provider === "youtube"
      ? `https://www.youtube-nocookie.com/embed/${video.id}`
      : video.provider === "vimeo"
        ? `https://player.vimeo.com/video/${video.id}?dnt=1`
        : null;

  return (
    <figure className="surface overflow-hidden">
      <div className="relative aspect-video bg-bg-inverse text-fg-inverse">
        {src ? (
          <iframe src={src} title={title} className="absolute inset-0 h-full w-full" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen loading="lazy" />
        ) : (
          <div className="absolute inset-0 grid place-items-center">
            <div className="text-center">
              <PlayCircle className="mx-auto size-14 opacity-80" aria-hidden />
              <p className="mt-3 text-sm opacity-80">Video volgt · {minutes}:{seconds}</p>
              <p className="mt-1 text-xs opacity-50">Provider nog niet gekoppeld (NEXT_PUBLIC_VIDEO_PROVIDER)</p>
            </div>
          </div>
        )}
      </div>
      {video.chapters && video.chapters.length > 0 && (
        <figcaption className="border-t border-line p-3">
          <p className="inline-flex items-center gap-1.5 text-label font-medium uppercase text-fg-subtle"><ListVideo className="size-3.5" aria-hidden />Hoofdstukken</p>
          <ol className="mt-2 grid gap-1 sm:grid-cols-2">
            {video.chapters.map((c, i) => (
              <li key={c.at}>
                <button type="button" onClick={() => setChapter(i)} className={chapter === i ? "w-full rounded-md bg-bg-muted px-2.5 py-1.5 text-left text-sm" : "w-full rounded-md px-2.5 py-1.5 text-left text-sm text-fg-muted hover:bg-bg-muted"}>
                  <span className="mr-2 text-xs text-fg-subtle font-medium">{Math.floor(c.at / 60)}:{String(c.at % 60).padStart(2, "0")}</span>
                  {c.title}
                </button>
              </li>
            ))}
          </ol>
        </figcaption>
      )}
    </figure>
  );
}
