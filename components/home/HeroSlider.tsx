"use client";

import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { imageStyle, type SiteImage } from "@/lib/site-images";

export type HeroSlide = {
  image: SiteImage;
  alt: string;
  eyebrow: string;
  title: string;
  script: string;
  text: string;
  cta: { label: string; href: string };
};

const DURATION = 6500;
const CONTROL = "inline-flex size-11 shrink-0 items-center justify-center rounded-full text-bordeaux-900 transition-colors hover:bg-champagne hover:text-bordeaux-950";

export function HeroSlider({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0);
  const [rotationEnabled, setRotationEnabled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const count = slides.length;
  const slide = slides[index];

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncRotation = () => setRotationEnabled(!preference.matches);
    syncRotation();
    preference.addEventListener("change", syncRotation);
    return () => preference.removeEventListener("change", syncRotation);
  }, []);

  useEffect(() => {
    if (!rotationEnabled || hovered || count < 2) return;
    const timer = window.setTimeout(() => setIndex((index + 1) % count), DURATION);
    return () => window.clearTimeout(timer);
  }, [index, rotationEnabled, hovered, count]);

  function step(direction: number) {
    setRotationEnabled(false);
    setIndex((current) => (current + direction + count) % count);
  }

  return (
    <section
      className="bg-ivoire pb-4 pt-3 sm:py-5 lg:py-7"
      aria-roledescription="carrousel"
      aria-label="Lalami Haute Joaillerie"
    >
      <div className="container px-4 md:px-8 xl:px-12">
        <div
          className="grid gap-2.5 lg:grid-cols-[0.88fr_1.12fr] lg:gap-3"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={(event) => {
            if (event.target.matches(":focus-visible") && !event.target.hasAttribute("data-hero-rotation")) setRotationEnabled(false);
          }}
        >
          <div
            id="hero-photos"
            className="relative order-first aspect-video max-h-[280px] w-full overflow-hidden rounded-2xl bg-champagne lg:order-last lg:aspect-auto lg:min-h-[410px] lg:max-h-none lg:rounded-3xl xl:min-h-[460px]"
            onTouchStart={(event) => {
              const { clientX, clientY } = event.touches[0];
              touch.current = { x: clientX, y: clientY };
            }}
            onTouchEnd={(event) => {
              const start = touch.current;
              touch.current = null;
              if (!start || count < 2) return;
              const dx = event.changedTouches[0].clientX - start.x;
              const dy = event.changedTouches[0].clientY - start.y;
              if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
            }}
            onTouchCancel={() => { touch.current = null; }}
          >
            {slides.map((item, i) => (
              <div
                key={i}
                className={`absolute inset-0 transition-opacity duration-700 ease-luxe motion-reduce:transition-none ${i === index ? "opacity-100" : "opacity-0"} ${item.image.showFullImage ? "bg-champagne" : ""}`}
                aria-hidden={i !== index}
              >
                <Image
                  src={item.image.url}
                  alt={item.alt}
                  fill
                  priority={i === 0}
                  sizes="(min-width: 1440px) 746px, (min-width: 1024px) 54vw, calc(100vw - 32px)"
                  className="object-cover"
                  style={imageStyle(item.image)}
                />
              </div>
            ))}
          </div>

          <div className="min-w-0 rounded-2xl bg-champagne/60 px-5 py-5 sm:px-7 sm:py-6 lg:flex lg:flex-col lg:justify-center lg:rounded-3xl lg:px-11 xl:px-14">
            <div aria-live={rotationEnabled ? "off" : "polite"} aria-atomic="true">
              <p className="eyebrow flex items-center gap-2.5 text-or-800">
                <span aria-hidden="true" className="h-px w-5 shrink-0 bg-or-500" />
                {slide.eyebrow}
              </p>
              <h1 className="display mt-2.5 text-balance text-[34px] leading-[0.98] text-bordeaux-900 [font-family:var(--font-serif,Georgia),serif] sm:text-[44px] lg:mt-4 lg:text-[62px] xl:text-[72px]">
                {slide.title} <span className="font-normal italic text-or-800 lg:block">{slide.script}</span>
              </h1>
              <p className="mt-2.5 max-w-sm text-sm leading-snug text-bordeaux-700 sm:text-base lg:mt-5 lg:leading-relaxed">{slide.text}</p>
            </div>
            <div className="mt-3.5 flex flex-wrap items-center gap-2 lg:mt-6">
              <Link href={slide.cta.href} className="btn-primary min-h-11 px-3.5 sm:px-6">
                {slide.cta.label} <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
              {count > 1 && (
                <div className="flex shrink-0 items-center rounded-full border border-sable bg-ivoire">
                  <button
                    type="button"
                    data-hero-rotation
                    className={CONTROL}
                    aria-label={rotationEnabled ? "Mettre le diaporama en pause" : "Lancer le diaporama"}
                    aria-controls="hero-photos"
                    onClick={() => setRotationEnabled((enabled) => !enabled)}
                  >
                    {rotationEnabled ? <Pause aria-hidden="true" className="size-3.5" /> : <Play aria-hidden="true" className="size-3.5" />}
                  </button>
                  <span aria-hidden="true" className="h-4 w-px bg-sable" />
                  <button type="button" onClick={() => step(-1)} aria-label="Photo précédente" aria-controls="hero-photos" className={CONTROL}>
                    <ChevronLeft aria-hidden="true" className="size-4" />
                  </button>
                  <span aria-hidden="true" className="hidden text-[11px] font-medium tabular-nums text-bordeaux-700 sm:block">
                    {index + 1}/{count}
                  </span>
                  <button type="button" onClick={() => step(1)} aria-label="Photo suivante" aria-controls="hero-photos" className={CONTROL}>
                    <ChevronRight aria-hidden="true" className="size-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
