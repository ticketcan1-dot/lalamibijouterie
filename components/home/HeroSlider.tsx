"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { imageStyle, type SiteImage } from "@/lib/site-images";

export type HeroSlide = {
  image: SiteImage;
  alt: string;
  eyebrow: string;
  title: string;
  /** Mot en calligraphie dorée, après le titre */
  script: string;
  text: string;
  cta: { label: string; href: string };
};

const DURATION = 7000;
const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Ouverture de l'accueil, style éditorial : nom « LALAMI » en filigrane, texte à gauche avec onglets
 * numérotés, grande photo arrondie à droite et carte « À suivre » qui montre la photo suivante.
 * Défilement automatique, glisser du doigt, pause au survol. Photos modifiables dans Admin → Photos du site.
 */
export function HeroSlider({ slides }: { slides: HeroSlide[]; badges?: string[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const touch = useRef<number | null>(null);
  const count = slides.length;

  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (paused || reduced || count < 2) return;
    const id = window.setTimeout(() => go(index + 1), DURATION);
    return () => window.clearTimeout(id);
  }, [index, paused, reduced, count, go]);

  const slide = slides[index];
  const next = slides[(index + 1) % count];

  return (
    <section
      className="relative isolate overflow-hidden bg-[radial-gradient(120%_80%_at_85%_10%,#F3E8D6_0%,#FBF7F0_55%,#FBF7F0_100%)]"
      aria-roledescription="carrousel"
      aria-label="Lalami Haute Joaillerie"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Nom de la maison en filigrane */}
      <p
        aria-hidden
        className="pointer-events-none absolute -bottom-[0.18em] left-1/2 -z-10 -translate-x-1/2 select-none whitespace-nowrap font-serif text-[30vw] leading-none tracking-[0.04em] text-or-200/35 lg:text-[19vw]"
      >
        LALAMI
      </p>

      <div className="container grid items-center gap-12 pb-16 pt-10 md:pt-14 lg:min-h-[calc(100svh-121px)] lg:grid-cols-12 lg:gap-10 lg:py-12">
        {/* ------------------------------------------------ Texte */}
        <div className="lg:col-span-5" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div key={index} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.75, ease: EASE }}>
              <p className="eyebrow flex items-center gap-3 text-or-700">
                <span className="inline-block h-1.5 w-1.5 rotate-45 bg-or-500" /> {slide.eyebrow}
              </p>
              <h1 className="display mt-6 text-[48px] leading-[0.95] text-bordeaux-900 sm:text-[64px] xl:text-[84px]">
                {slide.title}
                <span className="mt-1 block font-script text-[1.08em] font-normal leading-[1.1] text-or-600">{slide.script}</span>
              </h1>
              <p className="mt-6 max-w-[26rem] text-[15px] leading-[1.8] text-taupe md:text-[16px]">{slide.text}</p>
              <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
                <Link href={slide.cta.href} className="group inline-flex min-h-[54px] items-center gap-3 rounded-full bg-bordeaux-900 pl-7 pr-2 text-[13px] font-semibold tracking-[0.04em] text-white transition-colors hover:bg-or-700">
                  {slide.cta.label}
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-or-400 text-bordeaux-950 transition-transform duration-500 ease-luxe group-hover:rotate-[-45deg]">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
                <Link href="/maison" className="link-underline text-bordeaux-900">
                  Notre maison
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Onglets numérotés */}
          {count > 1 && (
            <div className="mt-12 grid grid-cols-3 gap-4 border-t border-sable pt-5 sm:max-w-md" role="tablist" aria-label="Choisir une photo">
              {slides.map((s, i) => (
                <button key={i} type="button" role="tab" aria-selected={i === index} onClick={() => go(i)} className="group cursor-pointer text-left">
                  <span className="relative block h-[2px] overflow-hidden rounded-full bg-sable">
                    <span
                      key={i === index ? `fill-${index}-${paused}` : "idle"}
                      className="absolute inset-y-0 left-0 bg-or-500"
                      style={
                        i === index
                          ? reduced || paused
                            ? { width: "100%" }
                            : { width: "100%", animation: `hero-progress ${DURATION}ms linear both` }
                          : { width: 0 }
                      }
                    />
                  </span>
                  <span className={`mt-3 block font-serif text-[15px] tabular-nums transition-colors ${i === index ? "text-or-700" : "text-taupe/60 group-hover:text-bordeaux-900"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className={`mt-0.5 hidden text-[12px] leading-snug transition-colors sm:block ${i === index ? "text-bordeaux-900" : "text-taupe/70 group-hover:text-bordeaux-900"}`}>
                    {s.eyebrow}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* ------------------------------------------------ Photos */}
        <div
          className="relative lg:col-span-7"
          onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touch.current === null) return;
            const dx = e.changedTouches[0].clientX - touch.current;
            if (Math.abs(dx) > 45) go(index + (dx < 0 ? 1 : -1));
            touch.current = null;
          }}
        >
          <div className="relative mx-auto w-full max-w-[400px] sm:max-w-[480px] lg:ml-auto lg:mr-6 lg:max-w-[min(540px,calc((100svh-210px)*0.8))]">
            {/* Grande photo */}
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] rounded-tl-[9rem] bg-champagne shadow-[0_40px_90px_-40px_rgba(46,33,23,0.55)]">
              {slides.map((s, i) => (
                <div key={s.image.url + i} className={`absolute inset-0 transition-opacity duration-[1400ms] ease-luxe ${i === index ? "opacity-100" : "opacity-0"}`} aria-hidden={i !== index}>
                  <div className={`absolute inset-0 ${i === index && !reduced ? "animate-ken-burns" : ""}`} key={i === index ? `on-${index}` : "off"}>
                    <Image src={s.image.url} alt={s.alt} fill priority={i === 0} sizes="(min-width:1024px) 42vw, 92vw" className="object-cover" style={imageStyle(s.image)} />
                  </div>
                </div>
              ))}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bordeaux-950/35 via-transparent to-transparent" />
            </div>

            {/* Liseré doré décalé */}
            <div className="pointer-events-none absolute -right-3 -top-3 -z-10 h-full w-full rounded-[2.5rem] rounded-tl-[9rem] border border-or-400/50 md:-right-5 md:-top-5" aria-hidden />

            {/* Carte « À suivre » */}
            {count > 1 && (
              <button
                type="button"
                onClick={() => go(index + 1)}
                className="group absolute -left-3 bottom-10 flex w-[190px] cursor-pointer items-center gap-3 rounded-2xl bg-white/90 p-2.5 pr-4 text-left shadow-[0_20px_50px_-20px_rgba(46,33,23,0.45)] ring-1 ring-sable backdrop-blur-md transition-transform duration-500 ease-luxe hover:-translate-y-1 sm:-left-8 sm:w-[230px] lg:-left-14"
                aria-label={`Photo suivante : ${next.eyebrow}`}
              >
                <span className="relative h-16 w-14 shrink-0 overflow-hidden rounded-xl bg-champagne sm:h-20 sm:w-16">
                  <Image src={next.image.url} alt="" fill sizes="64px" className="object-cover" style={imageStyle(next.image)} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-or-700">À suivre</span>
                  <span className="mt-1 line-clamp-2 block font-serif text-[16px] leading-tight text-bordeaux-900 sm:text-[18px]">
                    {next.title} {next.script}
                  </span>
                  <span className="mt-1 inline-flex items-center gap-1 text-[11px] text-taupe transition-colors group-hover:text-bordeaux-900">
                    Voir <ArrowUpRight className="h-3 w-3" />
                  </span>
                </span>
              </button>
            )}

            {/* Médaillon « Depuis 1981 » */}
            <div className="absolute -right-2 top-10 flex h-20 w-20 flex-col items-center justify-center rounded-full bg-bordeaux-900 text-center text-or-200 shadow-xl sm:h-24 sm:w-24 lg:-right-6">
              <span className="text-[8px] uppercase tracking-[0.24em] text-or-300/80 sm:text-[9px]">Depuis</span>
              <span className="font-serif text-[24px] leading-none sm:text-[28px]">1981</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
