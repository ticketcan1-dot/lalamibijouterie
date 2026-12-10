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
const CONTROL = "inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-bordeaux-900/15 bg-ivoire text-bordeaux-900 transition-colors hover:bg-bordeaux-900 hover:text-white";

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
      className="bg-ivoire py-3 sm:py-5 lg:py-8"
      aria-roledescription="carrousel"
      aria-label="Lalami Haute Joaillerie"
    >
      <div className="container px-3 sm:px-5 md:px-8 xl:px-12">
        <div
          className="grid overflow-hidden rounded-[1.5rem] border border-sable bg-champagne/40 shadow-[0_18px_55px_-38px_rgba(46,33,23,0.4)] lg:grid-cols-[0.88fr_1.12fr] lg:rounded-[2rem]"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={(event) => {
            if (event.target.matches(":focus-visible") && !event.target.hasAttribute("data-hero-rotation")) setRotationEnabled(false);
          }}
        >
          <div
            id="hero-photos"
            className="relative order-first aspect-[8/5] max-h-[300px] w-full overflow-hidden bg-champagne sm:max-h-[370px] md:aspect-[3/2] md:max-h-[400px] lg:order-last lg:aspect-auto lg:min-h-[460px] lg:max-h-none xl:min-h-[520px]"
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
                  sizes="(min-width: 1440px) 752px, (min-width: 1024px) 54vw, 94vw"
                  className="object-cover"
                  style={imageStyle(item.image)}
                />
              </div>
            ))}
          </div>

          <div className="flex flex-col justify-center px-5 pb-5 pt-5 sm:p-8 lg:px-10 xl:px-14">
            <div aria-live={rotationEnabled ? "off" : "polite"} aria-atomic="true">
              <p className="eyebrow flex items-center gap-2.5 text-or-800">
                <span aria-hidden="true" className="h-px w-5 shrink-0 bg-or-500" />
                {slide.eyebrow}
              </p>
              <h1 className="display mt-3 text-[35px] leading-[0.99] text-bordeaux-900 [font-family:var(--font-serif,Georgia),serif] sm:text-[48px] lg:text-[58px] xl:text-[68px]">
                {slide.title} <span className="font-normal italic text-or-800">{slide.script}</span>
              </h1>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-bordeaux-700 sm:text-base lg:mt-5">{slide.text}</p>
              <Link href={slide.cta.href} className="btn-primary mt-4 px-5 sm:mt-6 sm:px-7">
                {slide.cta.label} <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>

            {count > 1 && (
              <div className="mt-4 flex items-center gap-3 border-t border-sable pt-3 sm:mt-6 sm:pt-4">
                <button
                  type="button"
                  className={CONTROL}
                  data-hero-rotation
                  aria-label={rotationEnabled ? "Mettre le diaporama en pause" : "Lancer le diaporama"}
                  aria-controls="hero-photos"
                  onClick={() => setRotationEnabled((enabled) => !enabled)}
                >
                  {rotationEnabled ? <Pause aria-hidden="true" className="size-4" /> : <Play aria-hidden="true" className="size-4" />}
                </button>
                <span className="font-sans text-xs font-medium tabular-nums tracking-wide text-bordeaux-700">
                  {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
                </span>
                <div className="ml-auto flex gap-2">
                  <button type="button" onClick={() => step(-1)} aria-label="Photo précédente" aria-controls="hero-photos" className={CONTROL}>
                    <ChevronLeft aria-hidden="true" className="size-5" />
                  </button>
                  <button type="button" onClick={() => step(1)} aria-label="Photo suivante" aria-controls="hero-photos" className={CONTROL}>
                    <ChevronRight aria-hidden="true" className="size-5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
