import type { OrderStatus } from "./types";

export const BRAND = {
  name: "Lalami Haute Joaillerie",
  tagline: "Haute joaillerie",
  email: "lalamibijouterie.support@gmail.com",
};

const U = "https://images.unsplash.com/";

/** Visuels éditoriaux de la page d'accueil (remplaçables par vos propres photos). */
export const EDITORIAL_IMAGES = {
  // Mosaïque de l'accueil : fichiers dans public/images/ (remplacez-les en gardant le même nom)
  hero: ["/images/hero-1.jpg", "/images/hero-2.jpg", "/images/hero-3.jpg", "/images/hero-4.jpg"],
  editorial: "/images/editorial.jpg",
  atelier: `${U}photo-1601121141461-9d6647bca1ed`,
  auth: `${U}photo-1600721391776-b5cd0e0048f9`,
  admin: `${U}photo-1543294001-f7cd5d7fb516`,
};

/**
 * Réseaux sociaux : renseignez les liens pour les afficher (pied de page, boutons WhatsApp).
 * Un lien vide n'est pas affiché.
 */
export const SOCIAL_LINKS: { label: string; href: string; icon: "instagram" | "facebook" | "tiktok" | "whatsapp" }[] = [
  { label: "Instagram", href: "", icon: "instagram" },
  { label: "Facebook", href: "", icon: "facebook" },
  { label: "TikTok", href: "", icon: "tiktok" },
  { label: "WhatsApp", href: "", icon: "whatsapp" },
];

/**
 * Boutique physique et contact. Tant qu'un champ est vide, la partie du site qui l'utilise est masquée
 * (adresse + plan, horaires, téléphone).
 */
const STORE_ADDRESS = "";

export const STORE = {
  tagline: "Des bijoux d'exception, choisis avec soin",
  instagramHandle: "",
  storeName: "Lalami Haute Joaillerie",
  addressLine1: "",
  addressLine2: "",
  hours: "",
  closed: "",
  contactName: "",
  phone: "",
  phoneHref: "",
  mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(STORE_ADDRESS)}`,
  mapsEmbed: `https://www.google.com/maps?q=${encodeURIComponent(STORE_ADDRESS)}&output=embed`,
};

/** Parties du site affichées seulement quand l'information est renseignée */
export const HAS_ADDRESS = Boolean(STORE_ADDRESS);
export const HAS_PHONE = Boolean(STORE.phone);


export const SORT_OPTIONS = [
  { value: "", label: "Recommandés" },
  { value: "nouveautes", label: "Nouveautés" },
  { value: "prix-asc", label: "Prix croissant" },
  { value: "prix-desc", label: "Prix décroissant" },
] as const;

export const ORDER_STATUSES: Record<OrderStatus, { label: string; tone: string }> = {
  pending: { label: "En attente", tone: "bg-or-100 text-or-800 ring-or-300" },
  confirmed: { label: "Confirmée", tone: "bg-bordeaux-50 text-bordeaux-700 ring-bordeaux-200" },
  postponed: { label: "Reportée", tone: "bg-sky-50 text-sky-800 ring-sky-200" },
  shipped: { label: "Expédiée", tone: "bg-sable text-encre ring-or-200" },
  delivered: { label: "Livrée", tone: "bg-emerald-50 text-emerald-800 ring-emerald-200" },
  cancelled: { label: "Annulée", tone: "bg-neutral-100 text-neutral-600 ring-neutral-300" },
};

export const GIFT_PRICE_LIMIT = 5000;
