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
  { label: "Instagram", href: "https://www.instagram.com/lalamibijouterie/", icon: "instagram" },
  { label: "Facebook", href: "", icon: "facebook" },
  { label: "TikTok", href: "", icon: "tiktok" },
  { label: "WhatsApp", href: "https://wa.me/212668047709", icon: "whatsapp" },
];

/**
 * Boutique physique et contact. Tant qu'un champ est vide, la partie du site qui l'utilise est masquée
 * (adresse + plan, horaires, téléphone).
 */
const STORE_ADDRESS = "Bijouterie Lalami, Kissariat Al Haffari, Rue de Smyrne, Casablanca";

export const STORE = {
  tagline: "Bijoutier joaillier, or 18 carats depuis 1981",
  instagramHandle: "@lalamibijouterie",
  storeName: "Lalami Haute Joaillerie",
  addressLine1: "Kissariat Al Haffari, rue de Smyrne",
  addressLine2: "Casablanca",
  hours: "11h00 – 20h00",
  closed: "",
  contactName: "",
  phone: "06 68 04 77 09",
  phoneHref: "tel:+212668047709",
  mapsUrl: "https://www.google.com/maps?q=Bijouterie+Lalami,+kissariat+Al+haffari,+Rue+de+Smyrne,+Casablanca+20000&ftid=0xda7cda1ce6cf897:0x9a537a15e29249e5",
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
