import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/shop/Breadcrumbs";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { getCollections } from "@/lib/data";
import { focusStyle } from "@/lib/image-focus";

export const revalidate = 3600;
export const metadata: Metadata = { title: "Collections" };

export default async function CollectionsPage() {
  const collections = await getCollections();

  return (
    <>
      <section className="border-b border-sable bg-ivoire">
        <div className="container py-6 md:py-16">
          <Breadcrumbs items={[{ label: "Collections" }]} />
          <Reveal className="mx-auto mt-4 max-w-2xl text-center md:mt-8">
            <p className="eyebrow mb-2 text-or-700 md:mb-4">Univers de la Maison</p>
            <h1 className="display text-[36px] text-bordeaux-900 md:text-[64px]">Nos collections</h1>
            <p className="mt-2 text-[14px] md:mt-5 leading-relaxed text-taupe md:text-base">
              Chaque collection raconte une histoire : celle d&apos;une matière, d&apos;une émotion, d&apos;un savoir-faire.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="container py-6 md:py-14">
        {collections.length === 0 ? (
          <p className="py-20 text-center font-serif text-2xl text-bordeaux-900">Les collections arrivent bientôt.</p>
        ) : (
          <RevealGroup className="grid grid-cols-2 gap-x-3 gap-y-5 md:gap-x-6 md:gap-y-10">
            {collections.map((c, i) => (
              <RevealItem key={c.id}>
                <Link href={`/collections/${c.slug}`} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-champagne md:rounded-2xl">
                    {c.image_url && (
                      <Image
                        src={c.image_url}
                        alt=""
                        fill
                        priority={i < 2}
                        sizes="(min-width:1440px) 660px, 46vw"
                        className="object-cover transition-transform duration-[1.2s] ease-luxe group-hover:scale-[1.05]"
                        style={focusStyle(c.image_url)}
                      />
                    )}
                  </div>
                  <div className="mt-2 md:mt-4">
                    <h2 className="font-serif text-[19px] leading-tight text-bordeaux-900 md:text-[32px]">{c.name}</h2>
                    {c.description && <p className="mt-1 max-w-md text-[13px] leading-snug text-taupe md:mt-2 md:text-[15px]">{c.description}</p>}
                    <span className="link-underline mt-2 text-or-700 md:mt-3">Découvrir</span>
                  </div>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        )}
      </section>
    </>
  );
}
