import type { CSSProperties } from "react";
import { imageStyle, MAX_ZOOM, MIN_ZOOM, type Frame, type SiteImage } from "./site-images";

/**
 * Cadrage des photos de produits et de collections, enregistré dans l'adresse même de l'image :
 *   https://…/photo.webp#f=50,30,1.2   (x %, y %, zoom)
 * Le navigateur ignore la partie après « # » pour charger la photo ; le site s'en sert pour l'afficher.
 * Aucun changement de base de données : le cadrage suit l'image partout où elle est utilisée.
 */
const RE = /#f=(-?[\d.]+),(-?[\d.]+),([\d.]+)$/;

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

/** Image sans cadrage (adresse à charger) + réglages (50/50/1 par défaut). */
export function parseFocus(src: string): SiteImage {
  const m = src.match(RE);
  if (!m) return { url: src, x: 50, y: 50, z: 1 };
  return {
    url: src.slice(0, m.index),
    x: clamp(Number(m[1]), 0, 100),
    y: clamp(Number(m[2]), 0, 100),
    z: clamp(Number(m[3]), MIN_ZOOM, MAX_ZOOM),
  };
}

/** Adresse avec le nouveau cadrage (sans suffixe si le cadrage est celui par défaut). */
export function withFocus(src: string, { x, y, z }: Pick<SiteImage, "x" | "y" | "z">): string {
  const url = parseFocus(src).url;
  const r = (n: number) => Math.round(n * 100) / 100;
  if (Math.round(x) === 50 && Math.round(y) === 50 && z <= 1) return url;
  return `${url}#f=${Math.round(x)},${Math.round(y)},${r(z)}`;
}

/** Style à appliquer sur <Image> (position + zoom), ou rien si l'image n'a pas de cadrage. */
export function focusStyle(src?: string | null): CSSProperties | undefined {
  if (!src || !RE.test(src)) return undefined;
  return imageStyle(parseFocus(src));
}

/** Formats d'affichage réels, pour l'aperçu du recadrage dans l'admin. */
export const PRODUCT_FRAMES: Frame[] = [
  { label: "Carte boutique (ordinateur)", w: 225, h: 300 },
  { label: "Carte boutique (téléphone)", w: 240, h: 300 },
  { label: "Fiche produit", w: 300, h: 300 },
];

export const COLLECTION_FRAMES: Frame[] = [
  { label: "Carte accueil", w: 225, h: 300 },
  { label: "Page Collections", w: 320, h: 240 },
];

/** Bandeau en haut de la page d'une collection (image paysage dédiée) */
export const COLLECTION_BANNER_FRAMES: Frame[] = [
  { label: "Bandeau ordinateur", w: 520, h: 190 },
  { label: "Bandeau téléphone", w: 240, h: 240 },
];
