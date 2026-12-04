import { readFile } from "node:fs/promises";
import { join } from "node:path";

/**
 * Fonts and brand images for OG/Twitter ImageResponse cards.
 * Satori does not support woff2, so Allo is a static TTF instance (weight 650).
 * Loaded once per process. Keep this module free of "server-only" data so the
 * ImageResponse paths stay lean.
 */
export const OG = {
  bg: "#0A1210",
  surface: "#0F1A17",
  surface2: "#14221E",
  border: "#24382F",
  ink: "#E6F0EB",
  muted: "#8AA398",
  teal: "#4FD1B5",
  amber: "#E6A957",
  rupture: "#FF5A4F",
} as const;

type Assets = {
  fonts: { name: string; data: ArrayBuffer; weight: 500 | 600; style: "normal" }[];
  logo: string;
  icon: string;
  ecg: string;
};

let cache: Assets | null = null;

const dataUrl = (buf: Buffer, type: string) => `data:${type};base64,${buf.toString("base64")}`;

export async function ogAssets(): Promise<Assets> {
  if (cache) return cache;
  const root = process.cwd();
  const [allo, mono, logo, icon, ecg] = await Promise.all([
    readFile(join(root, "app/fonts/Allo-SemiBold.ttf")),
    readFile(join(root, "app/fonts/IBMPlexMono-Medium.ttf")),
    readFile(join(root, "public/brand/logo-horizontal-white-128.png")),
    readFile(join(root, "public/brand/icon-white-128.png")),
    readFile(join(root, "lib/og-ecg.png")),
  ]);
  cache = {
    fonts: [
      { name: "Allo", data: allo.buffer.slice(allo.byteOffset, allo.byteOffset + allo.byteLength), weight: 600, style: "normal" },
      { name: "IBM Plex Mono", data: mono.buffer.slice(mono.byteOffset, mono.byteOffset + mono.byteLength), weight: 500, style: "normal" },
    ],
    logo: dataUrl(logo, "image/png"),
    icon: dataUrl(icon, "image/png"),
    ecg: dataUrl(ecg, "image/png"),
  };
  return cache;
}

export const ogCacheHeaders = {
  "Cache-Control": "public, max-age=300, s-maxage=900, stale-while-revalidate=3600",
};
