import type { CSSProperties } from "react";
import { EDITORIAL_IMAGES } from "./constants";

/** Une photo du site : son adresse, le point de cadrage (en %) et le zoom (1 = photo entière dans le cadre, jusqu'à 3). */
export type SiteImage = { url: string; x: number; y: number; z: number };

export const MIN_ZOOM = 1;
export const MAX_ZOOM = 3;

export type SlotKey = "hero1" | "hero2" | "hero3" | "hero4" | "editorial";
export type HomeImages = Record<SlotKey, SiteImage>;

/** Un cadre d'affichage réel (largeur × hauteur en px) pour l'aperçu dans l'admin. */
export type Frame = { label: string; w: number; h: number };

/**
 * Emplacements modifiables dans Admin → Photos du site, avec les dimensions des cadres
 * tels qu'ils apparaissent sur la boutique (ordinateur 1440 px, téléphone 390 px).
 */
export const IMAGE_SLOTS: { key: SlotKey; title: string; where: string; frames: Frame[] }[] = [
  {
    key: "hero1",
    title: "Diaporama · photo 1",
    where: "Accueil : photo 1 du diaporama tout en haut (« L'or, notre héritage »)",
    frames: [
      { label: "Ordinateur", w: 752, h: 520 },
      { label: "Téléphone", w: 364, h: 243 },
    ],
  },
  {
    key: "hero2",
    title: "Diaporama · photo 2",
    where: "Accueil : photo 2 du diaporama tout en haut (« La grâce au quotidien »)",
    frames: [
      { label: "Ordinateur", w: 752, h: 520 },
      { label: "Téléphone", w: 364, h: 243 },
    ],
  },
  {
    key: "hero3",
    title: "Diaporama · photo 3",
    where: "Accueil : photo 3 du diaporama tout en haut (« Un cadeau inoubliable »)",
    frames: [
      { label: "Ordinateur", w: 752, h: 520 },
      { label: "Téléphone", w: 364, h: 243 },
    ],
  },
  {
    key: "hero4",
    title: "Petite photo « La maison »",
    where: "Accueil, section « La maison Lalami » : petite photo carrée en bas à gauche",
    frames: [{ label: "Carré", w: 220, h: 220 }],
  },
  {
    key: "editorial",
    title: "Photo « La maison »",
    where: "Accueil : grande photo en arche de la section « La maison Lalami » · page Notre boutique",
    frames: [
      { label: "Arche (accueil)", w: 320, h: 400 },
      { label: "Notre boutique", w: 320, h: 240 },
    ],
  },
];

export const DEFAULT_HOME_IMAGES: HomeImages = {
  hero1: { url: "/images/hero/bracelet.webp", x: 50, y: 50, z: 1 },
  hero2: { url: "/images/hero/collier.webp", x: 50, y: 50, z: 1 },
  hero3: { url: "/images/hero/creoles.webp", x: 50, y: 50, z: 1 },
  hero4: { url: EDITORIAL_IMAGES.hero[3], x: 50, y: 50, z: 1 },
  editorial: { url: EDITORIAL_IMAGES.editorial, x: 50, y: 50, z: 1 },
};

const previousHeroUrls: Partial<Record<SlotKey, string>> = {
  hero1: EDITORIAL_IMAGES.hero[0],
  hero2: EDITORIAL_IMAGES.hero[1],
  hero3: EDITORIAL_IMAGES.hero[2],
};

const clamp = (n: unknown) => (typeof n === "number" && Number.isFinite(n) ? Math.min(100, Math.max(0, n)) : 50);

/** Fusionne les réglages enregistrés avec les valeurs par défaut (champs manquants ou invalides ignorés). */
export function normalizeHomeImages(value: unknown): HomeImages {
  const v = (value && typeof value === "object" ? value : {}) as Partial<Record<SlotKey, Partial<SiteImage>>>;
  const out = { ...DEFAULT_HOME_IMAGES };
  for (const { key } of IMAGE_SLOTS) {
    const s = v[key];
    if (s && typeof s.url === "string" && (s.url.startsWith("https://") || s.url.startsWith("/images/"))) {
      const z = typeof s.z === "number" && Number.isFinite(s.z) ? Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, s.z)) : 1;
      const url = s.url === previousHeroUrls[key] ? DEFAULT_HOME_IMAGES[key].url : s.url;
      out[key] = { url, x: clamp(s.x), y: clamp(s.y), z };
    }
  }
  return out;
}

/** Valeur CSS object-position du cadrage choisi. */
export const focus = (img: SiteImage) => `${img.x}% ${img.y}%`;

/**
 * Style à poser sur l'image (dans un cadre overflow-hidden) : cadrage + zoom.
 * Le zoom part du point de cadrage, la photo couvre donc toujours tout le cadre.
 * Utilisé à l'identique dans l'admin et sur la boutique : l'aperçu est exact.
 */
export const imageStyle = (img: SiteImage): CSSProperties => ({
  objectPosition: focus(img),
  transform: img.z > 1 ? `scale(${img.z})` : undefined,
  transformOrigin: focus(img),
});
