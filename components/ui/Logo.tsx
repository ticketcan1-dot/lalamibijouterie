import Image from "next/image";
import { cn } from "@/lib/cn";

type LogoProps = {
  className?: string;
  /** Version réduite (en-tête au défilement, menu mobile) */
  compact?: boolean;
  tone?: "dark" | "light";
};

/** Logo horizontal : diamant à gauche, « LALAMI / HAUTE JOAILLERIE » à droite. */
export function Logo({ className, compact = false, tone = "dark" }: LogoProps) {
  return (
    <span className={cn("inline-flex select-none items-center gap-3", className)}>
      <Image
        src={tone === "dark" ? "/logo-mark.png" : "/logo-mark-light.png"}
        alt=""
        width={175}
        height={158}
        priority
        className={cn("h-auto transition-all duration-500 ease-luxe", compact ? "w-[36px]" : "w-[36px] lg:w-[44px]")}
      />
      <span className={cn("flex flex-col leading-none", tone === "dark" ? "text-or-600" : "text-or-300")}>
        <span className={cn("font-serif font-medium tracking-[0.2em] transition-all duration-500", compact ? "text-[22px]" : "text-[22px] lg:text-[27px]")}>LALAMI</span>
        <span className="mt-1 text-[8px] font-medium tracking-[0.42em] lg:text-[8.5px]">HAUTE JOAILLERIE</span>
      </span>
    </span>
  );
}

/** Logo complet (diamant au-dessus du nom), pour le pied de page, la connexion et l'admin. */
export function LogoFull({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <Image
      src={tone === "dark" ? "/logo.png" : "/logo-light.png"}
      alt="Lalami Haute Joaillerie"
      width={778}
      height={377}
      className={cn("h-auto w-[180px]", className)}
    />
  );
}
