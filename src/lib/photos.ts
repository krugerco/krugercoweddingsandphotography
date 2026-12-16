import type { ImageMetadata } from "astro";
import { getImage } from "astro:assets";

// Every photo under src/assets/photos/<group>/ — Astro optimizes them at build time.
const all = import.meta.glob<{ default: ImageMetadata }>("../assets/photos/**/*.{jpg,jpeg,webp,png}", { eager: true });

export type Photo = { src: ImageMetadata; alt: string; key: string };

const ALT: Record<string, string> = {
  wedding: "Bride and groom on their wedding day in Iowa",
  proposal: "Surprise proposal photographed in Iowa",
  couples: "Engaged couple during a fall session in North Iowa",
  family: "Family photo session in North Iowa",
  seniors: "Senior portrait session in Iowa",
  engagements: "Engaged couple during a North Iowa engagement session",
  ceremony: "Church wedding ceremony in Iowa",
  "indoor-engagement": "Engaged couple during an indoor winter engagement session in Iowa",
};

/** All photos in a group, in filename order. Optional `alts` overrides alt text per index (1-based). */
export function group(name: string, alts: Record<number, string> = {}): Photo[] {
  return Object.entries(all)
    .filter(([p]) => p.includes(`/photos/${name}/`))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([p, m], i) => ({ src: m.default, key: p.split("/").pop()!, alt: alts[i + 1] ?? ALT[name] ?? "" }));
}

export function photo(name: string, n: number, alt?: string): Photo {
  const p = group(name)[n - 1];
  if (!p) throw new Error(`No photo ${name} #${n}`);
  return alt ? { ...p, alt } : p;
}

/** A 1200px JPEG for link previews (Facebook, iMessage, Google, AI tools). */
export async function ogImage(p: Photo): Promise<string> {
  return (await getImage({ src: p.src, width: Math.min(1200, p.src.width), format: "jpg", quality: 80 })).src;
}
