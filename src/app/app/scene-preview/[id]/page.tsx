import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ScenePlayer } from "@/components/learn/ScenePlayer";
import { getScene } from "@/content/scenes";

/**
 * Voorvertoning van één scène, los van een les: om een nieuwe scène te
 * bekijken voordat hij aan een les hangt. Bestaat alleen in ontwikkeling.
 */
export const metadata: Metadata = { title: "Scène-voorvertoning", robots: { index: false } };

export default async function ScenePreviewPage({ params }: { params: Promise<{ id: string }> }) {
  if (process.env.NODE_ENV === "production") notFound();
  const { id } = await params;
  const scene = getScene(id);
  if (!scene) notFound();
  return <ScenePlayer scene={scene} title={scene.title} courseTitle="Voorvertoning" courseHref="/app" finale={{ prev: null, next: null }} />;
}
