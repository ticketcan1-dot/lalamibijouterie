import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Breadcrumbs } from "@/components/shop/Breadcrumbs";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { SortSelect } from "@/components/shop/SortSelect";
import { getCollection, getProducts } from "@/lib/data";
import { focusStyle } from "@/lib/image-focus";

type Params = Promise<{ slug: string }>;
type SearchParams = Promise<{ tri?: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const collection = await getCollection(slug);
  if (!collection) return { title: "Collection introuvable" };
  return {
    title: collection.name,
    description: collection.description ?? undefined,
    openGraph: collection.image_url ? { images: [collection.image_url] } : undefined,
  };
}

export default async function CollectionPage({ params, searchParams }: { params: Params; searchParams: SearchParams }) {
  const [{ slug }, { tri }] = await Promise.all([params, searchParams]);
  const collection = await getCollection(slug);
  if (!collection) notFound();
  const products = await getProducts({ collectionId: collection.id, sort: tri });

  return (
    <>
      <section className="relative overflow-hidden bg-ivoire md:flex md:h-[60vh] md:min-h-[420px] md:items-end md:bg-bordeaux-950">
        {collection.image_url && (
          <div className="relative aspect-video max-h-56 bg-champagne md:absolute md:inset-0 md:aspect-auto md:max-h-none">
            <Image src={collection.image_url} alt="" fill priority sizes="100vw" className="object-cover md:opacity-80" style={focusStyle(collection.image_url)} />
          </div>
        )}
        <div className="absolute inset-0 hidden bg-gradient-to-t from-bordeaux-950/90 via-bordeaux-950/30 to-bordeaux-950/10 md:block" />
        <div className="container relative py-4 md:pb-16 md:pt-0">
          <div className="max-w-2xl text-bordeaux-900 md:text-ivoire">
            <p className="eyebrow text-or-800 md:text-or-300">Collection</p>
            <h1 className="display mt-2 text-[36px] md:mt-4 md:text-[72px]">{collection.name}</h1>
            {collection.description && <p className="mt-2 max-w-lg text-sm leading-relaxed text-taupe md:mt-4 md:text-base md:text-or-100/90">{collection.description}</p>}
          </div>
        </div>
      </section>

      <section className="container py-5 md:py-14">
        <div className="mb-5 flex flex-col gap-3 border-b border-sable pb-3 md:mb-10 md:gap-6 md:pb-6 md:flex-row md:items-center md:justify-between">
          <Breadcrumbs items={[{ label: "Collections", href: "/collections" }, { label: collection.name }]} />
          <div className="flex items-center justify-between gap-8">
            <span className="text-[12px] tabular-nums text-taupe">
              {products.length} création{products.length > 1 ? "s" : ""}
            </span>
            <Suspense>
              <SortSelect />
            </Suspense>
          </div>
        </div>
        <ProductGrid products={products} />
      </section>
    </>
  );
}
