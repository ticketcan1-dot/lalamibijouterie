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
 * Ouverture de l'accueil : diaporama plein écran qui change tout seul (fondu + léger zoom).
 * Barres de progression cliquables, flèches sur ordinateur, glisser du doigt sur téléphone,
 * pause au survol. Photos modifiables dans Admin → Photos du site.
 */
export function HeroSlider({ slides, badges }: { slides: HeroSlide[]; badges: string[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const touch = useRef<number | null>(null);
  const count = slides.length;

  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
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
      className="relative isolate -mt-px h-[calc(100svh-136px)] min-h-[560px] overflow-hidden bg-bordeaux-950 text-white md:min-h-[640px] lg:h-[calc(100svh-121px)]"
      aria-roledescription="carrousel"
      aria-label="Lalami Haute Joaillerie"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touch.current === null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 45) go(index + (dx < 0 ? 1 : -1));
        touch.current = null;
      }}
    >
      {/* Photos (toutes chargées, une seule visible) */}
      {slides.map((s, i) => (
        <div
          key={s.image.url + i}
          className={`absolute inset-0 transition-opacity duration-[1400ms] ease-luxe ${i === index ? "opacity-100" : "opacity-0"}`}
          aria-hidden={i !== index}
        >
          <div className={`absolute inset-0 ${i === index && !reduced ? "animate-ken-burns" : ""}`} key={i === index ? `on-${index}` : "off"}>
            <Image src={s.image.url} alt={s.alt} fill priority={i === 0} sizes="100vw" className="object-cover" style={imageStyle(s.image)} />
          </div>
        </div>
      ))}

      {/* Voiles pour la lisibilité : par le bas sur téléphone, par la gauche sur ordinateur */}
      <div className="absolute inset-0 bg-gradient-to-t from-bordeaux-950 via-bordeaux-950/50 to-bordeaux-950/5 lg:bg-gradient-to-r lg:from-bordeaux-950/95 lg:via-bordeaux-950/45 lg:to-transparent" />
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-bordeaux-950/40 to-transparent" />
      <div className="pointer-events-none absolute inset-3 rounded-[1.75rem] border border-or-300/20 md:inset-6 md:rounded-[2rem]" aria-hidden />

      {/* Texte */}
      <div className="container relative flex h-full flex-col justify-end pb-24 md:pb-28 lg:justify-center lg:pb-0">
        <div className="max-w-xl md:pl-6 lg:pl-12" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              <p className="eyebrow flex items-center gap-3 text-or-300">
                <span className="h-px w-8 bg-or-300/70 md:w-10" /> {slide.eyebrow}
              </p>
              <h1 className="display mt-5 text-[46px] leading-[0.98] sm:text-[60px] lg:mt-6 lg:text-[84px]">
                {slide.title}
                <br />
                <span className="font-script text-[1.05em] font-normal text-or-300">{slide.script}</span>
              </h1>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-white/80 md:mt-7 md:text-[17px]">{slide.text}</p>
              <div className="mt-8 flex flex-wrap gap-3 md:mt-10">
                <Link href={slide.cta.href} className="btn-gold px-7 md:px-8">
                  {slide.cta.label} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>

          <ul className="mt-10 hidden flex-wrap gap-2 lg:flex">
            {badges.map((b) => (
              <li key={b} className="rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-[12px] font-medium text-white/80 backdrop-blur">
                {b}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Commandes : barres de progression + flèches */}
      {count > 1 && (
        <div className="absolute inset-x-0 bottom-8 md:bottom-12">
          <div className="container flex items-center gap-5 md:pl-12 lg:pl-[4.5rem]">
            <div className="flex flex-1 items-center gap-2.5 sm:max-w-xs" role="tablist" aria-label="Choisir une photo">
              {slides.map((s, i) => (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Photo ${i + 1} : ${s.eyebrow}`}
                  onClick={() => go(i)}
                  className="group relative h-6 flex-1 cursor-pointer"
                >
                  <span className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 overflow-hidden rounded-full bg-white/25">
                    <span
                      key={i === index ? `fill-${index}-${paused}` : "idle"}
                      className="absolute inset-y-0 left-0 rounded-full bg-or-300"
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
            <span className="font-serif text-[15px] tabular-nums text-white/70">
              {String(index + 1).padStart(2, "0")} <span className="text-white/35">/ {String(count).padStart(2, "0")}</span>
            </span>
            <div className="ml-auto hidden gap-2 md:flex">
              <button type="button" onClick={() => go(index - 1)} aria-label="Photo précédente" className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white hover:text-bordeaux-900">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button type="button" onClick={() => go(index + 1)} aria-label="Photo suivante" className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white hover:text-bordeaux-900">
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
