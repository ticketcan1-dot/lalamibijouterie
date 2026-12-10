import { ArrowRight, ArrowUpRight, Banknote, Clock, Gem, MapPin, MessageCircle, Phone, Truck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/ui/ProductCard";
import { ProductCarousel } from "@/components/ui/ProductCarousel";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/SocialIcons";
import { HAS_ADDRESS, SOCIAL_LINKS, STORE } from "@/lib/constants";
import { getBestSellers, getCollections, getHomeImages, getNewArrivals } from "@/lib/data";
import { formatPrice } from "@/lib/format";
import { imageStyle } from "@/lib/site-images";

export const revalidate = 3600;

const PROMISES = [
  { icon: Gem, title: "Or 18 carats", text: "Des pièces en or 18 carats, choisies avec exigence par la maison." },
  { icon: Banknote, title: "Paiement à la livraison", text: "Vous ne réglez votre bijou qu'au moment où vous le recevez." },
  { icon: Truck, title: "Livraison partout au Maroc", text: "Votre écrin arrive jusqu'à votre porte, en toute sécurité." },
  { icon: MessageCircle, title: "Conseil personnalisé", text: "Une question, une taille ? Appelez-nous ou écrivez sur WhatsApp." },
];

const MARQUEE = ["Or 18 carats", "Depuis 1981", "Paiement à la livraison", "Livraison partout au Maroc", "Kissariat Al Haffari · Casablanca"];

export default async function HomePage() {
  const [bestSellers, newest, collections, photos] = await Promise.all([getBestSellers(10), getNewArrivals(8), getCollections(), getHomeImages()]);
  const whatsapp = SOCIAL_LINKS.find((s) => s.icon === "whatsapp")?.href;
  const instagram = SOCIAL_LINKS.find((s) => s.icon === "instagram")?.href;
  const { hero1: h1, hero2: h2, hero3: h3, hero4: h4, editorial } = photos;
  const signature = bestSellers[0];
  // Galerie « Instagram » : une photo par bijou, les plus récents d'abord
  const gallery = [...newest, ...bestSellers]
    .filter((p, i, all) => p.images[0] && all.findIndex((x) => x.id === p.id) === i)
    .slice(0, 6);

  return (
    <>
      {/* 1. Ouverture plein écran, bleu nuit et or */}
      <section className="relative -mt-px overflow-hidden bg-bordeaux-950 text-white">
        <div className="absolute inset-y-0 right-0 w-full lg:w-[62%]">
          <Image src={h1.url} alt="Bijoux Lalami portés" fill priority sizes="(min-width:1024px) 62vw, 100vw" className="object-cover" style={imageStyle(h1)} />
          {/* Fondu vers le bleu nuit pour la lisibilité du texte */}
          <div className="absolute inset-0 bg-gradient-to-t from-bordeaux-950 via-bordeaux-950/55 to-bordeaux-950/10 lg:bg-gradient-to-r lg:from-bordeaux-950 lg:via-bordeaux-950/35 lg:to-transparent" />
        </div>
        <div className="pointer-events-none absolute inset-4 rounded-[2rem] border border-or-300/20 md:inset-6" aria-hidden />

        <div className="container relative flex min-h-[calc(100svh-104px)] items-end pb-16 pt-24 md:items-center md:pb-24">
          <Reveal className="max-w-xl md:pl-6 lg:pl-12">
            <p className="eyebrow flex items-center gap-3 text-or-300">
              <span className="h-px w-10 bg-or-300/70" /> Bijoutier joaillier · Casablanca
            </p>
            <h1 className="display mt-6 text-[52px] leading-[0.98] sm:text-[68px] lg:text-[88px]">
              L&apos;or,
              <br />
              notre <span className="font-script text-[1.05em] font-normal text-or-300">héritage</span>
            </h1>
            <p className="mt-7 max-w-md text-[16px] leading-relaxed text-white/75 md:text-[17px]">
              Depuis 1981, Lalami façonne et sélectionne des bijoux en or 18 carats. Notre héritage inspire notre futur.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/boutique" className="btn-gold px-8">
                Découvrir la collection <ArrowRight className="h-4 w-4" />
              </Link>
              {whatsapp && (
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn-outline-light">
                  <WhatsAppIcon className="h-4 w-4" /> Conseil WhatsApp
                </a>
              )}
            </div>
            <dl className="mt-14 grid max-w-md grid-cols-3 gap-6 border-t border-white/15 pt-7">
              <div>
                <dt className="text-[11px] uppercase tracking-[0.18em] text-white/50">Maison</dt>
                <dd className="mt-1 font-serif text-[28px] text-or-200">1981</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.18em] text-white/50">Or</dt>
                <dd className="mt-1 font-serif text-[28px] text-or-200">18 k</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.18em] text-white/50">Paiement</dt>
                <dd className="mt-2 text-[14px] font-medium text-or-200">À la livraison</dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </section>

      {/* 2. Bandeau doré défilant */}
      <div className="overflow-hidden border-y border-or-500/30 bg-bordeaux-900 py-4 text-or-200" aria-hidden>
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
          {[...MARQUEE, ...MARQUEE, ...MARQUEE, ...MARQUEE].map((t, i) => (
            <span key={i} className="flex items-center gap-10 font-serif text-[19px] italic tracking-wide">
              {t} <span className="text-[12px] not-italic text-or-400">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* 3. Collections en grandes cartes */}
      {collections.length > 0 && (
        <section className="bg-ivoire py-20 md:py-28">
          <div className="container">
            <Reveal className="mx-auto max-w-2xl text-center">
              <p className="eyebrow text-or-700">Les collections</p>
              <h2 className="display mt-4 text-[38px] text-bordeaux-900 md:text-[56px]">L&apos;univers Lalami</h2>
              <div className="gold-rule mt-6" />
            </Reveal>
            <RevealGroup className="scrollbar-none -mx-5 mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 lg:mx-0 lg:grid lg:grid-cols-5 lg:gap-5 lg:overflow-visible lg:px-0">
              {collections.map((c, i) => (
                <RevealItem key={c.id} className="w-[72vw] shrink-0 snap-start sm:w-[44vw] lg:w-auto">
                  <Link href={`/collections/${c.slug}`} className={`group relative block overflow-hidden rounded-[1.75rem] bg-bordeaux-900 ${i % 2 ? "lg:mt-12" : ""}`}>
                    <span className="relative block aspect-[3/4]">
                      {c.image_url && <Image src={c.image_url} alt="" fill sizes="(min-width:1024px) 19vw, 72vw" className="object-cover transition-transform duration-[1.2s] ease-luxe group-hover:scale-110" />}
                      <span className="absolute inset-0 bg-gradient-to-t from-bordeaux-950/85 via-bordeaux-950/10 to-transparent" />
                    </span>
                    <span className="absolute inset-x-0 bottom-0 p-5 text-white">
                      <span className="block font-serif text-[26px] leading-tight">{c.name}</span>
                      <span className="mt-2 inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-or-300">
                        Découvrir <ArrowRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1" />
                      </span>
                    </span>
                  </Link>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </section>
      )}

      {/* 4. La maison : depuis 1981 */}
      <section className="container grid items-center gap-14 py-20 md:py-28 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative mx-auto w-full max-w-[520px]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-full bg-bordeaux-50 shadow-2xl shadow-bordeaux-900/15">
            <Image src={editorial.url} alt="Création Lalami" fill sizes="(min-width:1024px) 40vw, 90vw" className="object-cover" style={imageStyle(editorial)} />
          </div>
          <div className="absolute -bottom-8 -left-4 hidden w-[42%] overflow-hidden rounded-2xl border-[6px] border-white shadow-xl sm:block">
            <div className="relative aspect-square">
              <Image src={h2.url} alt="" fill sizes="220px" className="object-cover" style={imageStyle(h2)} />
            </div>
          </div>
          <div className="absolute -right-3 top-10 flex h-28 w-28 flex-col items-center justify-center rounded-full bg-bordeaux-950 text-center text-or-200 shadow-xl md:h-32 md:w-32">
            <span className="text-[10px] uppercase tracking-[0.22em] text-or-300/80">Depuis</span>
            <span className="font-serif text-[34px] leading-none md:text-[38px]">1981</span>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="eyebrow text-or-700">La maison Lalami</p>
          <h2 className="display mt-4 text-[38px] text-bordeaux-900 md:text-[54px]">
            L&apos;art de l&apos;or,
            <br />
            <span className="font-script text-[1.1em] font-normal text-or-600">depuis 1981</span>
          </h2>
          <p className="mt-7 max-w-lg text-[16px] leading-relaxed text-taupe">
            Au cœur de la Kissariat Al Haffari, à Casablanca, Lalami perpétue depuis 1981 l&apos;art de l&apos;or 18 carats : joncs ciselés,
            parures de fête, bagues de fiançailles et pièces du quotidien.
          </p>
          <p className="mt-4 max-w-lg text-[16px] leading-relaxed text-taupe">
            Chaque bijou est choisi pour la qualité de son travail et la justesse de ses finitions, puis livré dans son écrin.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/maison" className="btn-primary">
              Notre histoire <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/boutique" className="btn-outline">
              Voir les bijoux
            </Link>
          </div>
        </Reveal>
      </section>

      {/* 5. Nouveautés */}
      {newest.length > 0 && (
        <section className="border-t border-sable bg-white py-20 md:py-28">
          <div className="container">
            <div className="flex flex-col items-center gap-5 text-center">
              <p className="eyebrow text-or-700">Nouveautés</p>
              <h2 className="display text-[38px] text-bordeaux-900 md:text-[54px]">Fraîchement arrivées</h2>
              <div className="gold-rule" />
            </div>
            <RevealGroup className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
              {newest.map((p, i) => (
                <RevealItem key={p.id}>
                  <ProductCard product={p} priority={i < 4} sizes="(min-width:1024px) 24vw, (min-width:768px) 33vw, 50vw" />
                </RevealItem>
              ))}
            </RevealGroup>
            <div className="mt-14 text-center">
              <Link href="/boutique?tri=nouveautes" className="btn-outline px-9">
                Toutes les nouveautés <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* 6. Pièce signature (1re meilleure vente) */}
      {signature && (
        <section className="relative overflow-hidden bg-bordeaux-950 text-white">
          <div className="pointer-events-none absolute -left-40 top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full bg-or-500/10 blur-3xl" aria-hidden />
          <div className="container relative grid items-center gap-12 py-20 md:py-28 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow text-or-300">Pièce signature</p>
              <h2 className="display mt-4 text-[40px] md:text-[58px]">{signature.name}</h2>
              {signature.description && <p className="mt-6 max-w-md text-[16px] leading-relaxed text-white/70">{signature.description}</p>}
              <p className="mt-8 font-serif text-[32px] text-or-200">{formatPrice(signature.price)}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={`/produit/${signature.slug}`} className="btn-gold px-8">
                  Découvrir la pièce <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-7">
              <div className="grid grid-cols-5 gap-4">
                <Link href={`/produit/${signature.slug}`} className="group relative col-span-3 aspect-[3/4] overflow-hidden rounded-[1.75rem] ring-1 ring-or-300/20">
                  <Image src={signature.images[0]} alt={signature.name} fill sizes="(min-width:1024px) 34vw, 60vw" className="object-cover transition-transform duration-[1.2s] ease-luxe group-hover:scale-105" />
                </Link>
                <div className="col-span-2 flex flex-col gap-4 pt-12">
                  {[signature.images[1] ?? h3.url, h4.url].map((src, i) => (
                    <div key={i} className="relative aspect-square overflow-hidden rounded-[1.5rem] ring-1 ring-or-300/20">
                      <Image src={src} alt="" fill sizes="(min-width:1024px) 22vw, 40vw" className="object-cover" style={i === 1 ? imageStyle(h4) : !signature.images[1] ? imageStyle(h3) : undefined} />
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* 7. Les plus vendus */}
      {bestSellers.length > 1 && (
        <section className="container py-20 md:py-28">
          <div className="flex flex-col items-center gap-5 text-center">
            <p className="eyebrow text-or-700">Les plus demandés</p>
            <h2 className="display text-[38px] text-bordeaux-900 md:text-[54px]">Les préférés de nos clientes</h2>
            <div className="gold-rule" />
          </div>
          <Reveal className="mt-14">
            <ProductCarousel products={bestSellers} label="Les plus vendus" />
          </Reveal>
        </section>
      )}

      {/* 8. Nos engagements */}
      <section className="border-y border-sable bg-ivoire">
        <RevealGroup className="container grid divide-sable py-14 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x">
          {PROMISES.map(({ icon: Icon, title, text }) => (
            <RevealItem key={title} className="flex flex-col items-center px-6 py-6 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-or-400/60 text-or-600">
                <Icon className="h-6 w-6" strokeWidth={1.4} />
              </span>
              <h3 className="mt-5 font-serif text-[22px] text-bordeaux-900">{title}</h3>
              <p className="mt-2 max-w-[240px] text-[14px] leading-relaxed text-taupe">{text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      {/* 9. Galerie Instagram */}
      {gallery.length >= 3 && (
        <section className="py-20 md:py-28">
          <div className="container flex flex-col items-center gap-5 text-center">
            <p className="eyebrow text-or-700">{STORE.instagramHandle || "Instagram"}</p>
            <h2 className="display text-[38px] text-bordeaux-900 md:text-[54px]">Suivez la maison</h2>
            <div className="gold-rule" />
          </div>
          <RevealGroup className="mt-14 grid grid-cols-2 gap-2 px-2 sm:grid-cols-3 lg:grid-cols-6">
            {gallery.map((p) => (
              <RevealItem key={p.id}>
                <Link href={`/produit/${p.slug}`} className="group relative block aspect-square overflow-hidden rounded-xl bg-bordeaux-50">
                  <Image src={p.images[0]} alt={p.name} fill sizes="(min-width:1024px) 17vw, 50vw" className="object-cover transition-transform duration-700 ease-luxe group-hover:scale-110" />
                  <span className="absolute inset-0 flex items-center justify-center bg-bordeaux-950/0 text-white opacity-0 transition-all duration-500 group-hover:bg-bordeaux-950/45 group-hover:opacity-100">
                    <ArrowUpRight className="h-7 w-7" strokeWidth={1.4} />
                  </span>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
          {instagram && (
            <div className="mt-10 text-center">
              <a href={instagram} target="_blank" rel="noopener noreferrer" className="btn-primary px-8">
                <InstagramIcon className="h-4 w-4" /> Suivre {STORE.instagramHandle}
              </a>
            </div>
          )}
        </section>
      )}

      {/* 10. La boutique */}
      {HAS_ADDRESS && (
        <section className="container pb-20 md:pb-28">
          <div className="grid overflow-hidden rounded-[2rem] bg-bordeaux-950 text-white lg:grid-cols-2">
            <div className="relative p-8 md:p-14">
              <p className="eyebrow text-or-300">Notre boutique</p>
              <h2 className="display mt-4 text-[36px] md:text-[48px]">Venez nous rendre visite</h2>
              <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-white/65">Essayez nos bijoux sur place et laissez-vous conseiller par la maison.</p>
              <ul className="mt-9 space-y-5 text-[15px] text-white/85">
                <li className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-or-300/40 text-or-300">
                    <MapPin className="h-[18px] w-[18px]" strokeWidth={1.6} />
                  </span>
                  <span>
                    {STORE.addressLine1}
                    <br />
                    {STORE.addressLine2}
                  </span>
                </li>
                {STORE.hours && (
                  <li className="flex items-center gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-or-300/40 text-or-300">
                      <Clock className="h-[18px] w-[18px]" strokeWidth={1.6} />
                    </span>
                    Ouvert de {STORE.hours}
                  </li>
                )}
                {STORE.phone && (
                  <li className="flex items-center gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-or-300/40 text-or-300">
                      <Phone className="h-[18px] w-[18px]" strokeWidth={1.6} />
                    </span>
                    <a href={STORE.phoneHref} className="font-semibold tabular-nums hover:text-or-200">
                      {[STORE.contactName, STORE.phone].filter(Boolean).join(" · ")}
                    </a>
                  </li>
                )}
              </ul>
              <div className="mt-10 flex flex-wrap gap-3">
                <a href={STORE.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-gold">
                  Itinéraire <ArrowRight className="h-4 w-4" />
                </a>
                {STORE.phone && (
                  <a href={STORE.phoneHref} className="btn-outline-light">
                    <Phone className="h-4 w-4" /> Appeler
                  </a>
                )}
              </div>
            </div>
            <iframe
              src={STORE.mapsEmbed}
              title="Plan d'accès à Lalami Haute Joaillerie"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[340px] w-full border-0 lg:h-full lg:min-h-[520px]"
            />
          </div>
        </section>
      )}
    </>
  );
}
