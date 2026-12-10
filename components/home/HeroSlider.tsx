"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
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

const DURATION = 6500;
const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Ouverture de l'accueil, fond ivoire : texte à gauche, photo en arche à droite qui change toute seule
 * (fondu + léger zoom). Barres de progression cliquables, flèches, glisser du doigt, pause au survol.
 * Photos modifiables dans Admin → Photos du site.
 */
export function HeroSlider({ slides, badges }: { slides: HeroSlide[]; badges: string[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const touch = useRef<number | null>(null);
  const count = slides.length;

  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  // Défilement automatique (désactivé si l'utilisateur limite les animations)
  useEffect(() => {
    if (paused || reduced || count < 2) return;
    const id = window.setTimeout(() => go(index + 1), DURATION);
    return () => window.clearTimeout(id);
  }, [index, paused, reduced, count, go]);

  const slide = slides[index];

  return (
    <section
      className="relative isolate overflow-hidden bg-ivoire"
      aria-roledescription="carrousel"
      aria-label="Lalami Haute Joaillerie"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Halo doré discret derrière la photo */}
      <div className="pointer-events-none absolute -right-32 top-10 h-[520px] w-[520px] rounded-full bg-or-200/40 blur-3xl" aria-hidden />

      <div className="container relative grid items-center gap-10 pb-16 pt-8 md:pb-20 md:pt-14 lg:grid-cols-12 lg:gap-12 lg:pb-16 lg:pt-10">
        {/* Photo en arche (en premier sur téléphone) */}
        <div
          className="relative order-2 mx-auto w-full max-w-[330px] sm:max-w-[400px] lg:col-span-6 lg:ml-auto lg:mr-4 lg:max-w-[min(500px,calc((100svh-230px)*0.8))]"
          onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touch.current === null) return;
            const dx = e.changedTouches[0].clientX - touch.current;
            if (Math.abs(dx) > 45) go(index + (dx < 0 ? 1 : -1));
            touch.current = null;
          }}
        >
          <div className="absolute -inset-3 rounded-t-full border border-or-400/40 md:-inset-4" aria-hidden />
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-full bg-champagne shadow-[0_30px_80px_-30px_rgba(46,33,23,0.45)]">
            {slides.map((s, i) => (
              <div key={s.image.url + i} className={`absolute inset-0 transition-opacity duration-[1400ms] ease-luxe ${i === index ? "opacity-100" : "opacity-0"}`} aria-hidden={i !== index}>
                <div className={`absolute inset-0 ${i === index && !reduced ? "animate-ken-burns" : ""}`} key={i === index ? `on-${index}` : "off"}>
                  <Image src={s.image.url} alt={s.alt} fill priority={i === 0} sizes="(min-width:1024px) 46vw, 92vw" className="object-cover" style={imageStyle(s.image)} />
                </div>
              </div>
            ))}
          </div>
          {/* Médaillon « Depuis 1981 » */}
          <div className="absolute -left-2 bottom-10 flex h-24 w-24 flex-col items-center justify-center rounded-full border border-or-300 bg-white text-center shadow-xl md:h-28 md:w-28 lg:left-0">
            <span className="text-[9px] uppercase tracking-[0.22em] text-taupe">Depuis</span>
            <span className="font-serif text-[30px] leading-none text-bordeaux-900 md:text-[34px]">1981</span>
          </div>
        </div>

        {/* Texte */}
        <div className="order-1 lg:col-span-6" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div key={index} initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.7, ease: EASE }}>
              <p className="eyebrow flex items-center gap-3 text-or-700">
                <span className="h-px w-8 bg-or-500 md:w-10" /> {slide.eyebrow}
              </p>
              <h1 className="display mt-5 text-[46px] leading-[0.98] text-bordeaux-900 sm:text-[60px] lg:mt-6 lg:text-[78px]">
                {slide.title}
                <br />
                <span className="font-script text-[1.05em] font-normal text-or-600">{slide.script}</span>
              </h1>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-taupe md:mt-7 md:text-[17px]">{slide.text}</p>
              <div className="mt-8 flex flex-wrap gap-3 md:mt-10">
                <Link href={slide.cta.href} className="btn-primary px-7 md:px-8">
                  {slide.cta.label} <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/boutique" className="btn-outline max-sm:hidden">
                  Tous les bijoux
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>

          <ul className="mt-9 hidden flex-wrap gap-2 sm:flex">
            {badges.map((b) => (
              <li key={b} className="rounded-full border border-sable bg-white px-4 py-2 text-[12px] font-medium text-bordeaux-800">
                {b}
              </li>
            ))}
          </ul>

          {/* Commandes */}
          {count > 1 && (
            <div className="mt-8 flex items-center gap-5 sm:mt-10">
              <div className="flex flex-1 items-center gap-2.5 sm:max-w-xs" role="tablist" aria-label="Choisir une photo">
                {slides.map((s, i) => (
                  <button key={i} type="button" role="tab" aria-selected={i === index} aria-label={`Photo ${i + 1} : ${s.eyebrow}`} onClick={() => go(i)} className="relative h-6 flex-1 cursor-pointer">
                    <span className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 overflow-hidden rounded-full bg-bordeaux-200">
                      <span
                        key={i === index ? `fill-${index}-${paused}` : "idle"}
                        className="absolute inset-y-0 left-0 rounded-full bg-or-500"
                        style={
                          i < index
                            ? { width: "100%" }
                            : i === index
                              ? reduced || paused
                                ? { width: "100%" }
                                : { width: "100%", animation: `hero-progress ${DURATION}ms linear both` }
                              : { width: 0 }
                        }
                      />
                    </span>
                  </button>
                ))}
              </div>
              <span className="font-serif text-[15px] tabular-nums text-bordeaux-800">
                {String(index + 1).padStart(2, "0")} <span className="text-taupe/60">/ {String(count).padStart(2, "0")}</span>
              </span>
              <div className="ml-auto flex gap-2">
                <button type="button" onClick={() => go(index - 1)} aria-label="Photo précédente" className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-bordeaux-900/20 text-bordeaux-900 transition-colors hover:bg-bordeaux-900 hover:text-white">
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button type="button" onClick={() => go(index + 1)} aria-label="Photo suivante" className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-bordeaux-900/20 text-bordeaux-900 transition-colors hover:bg-bordeaux-900 hover:text-white">
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
