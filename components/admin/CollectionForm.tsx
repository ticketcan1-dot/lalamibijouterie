"use client";

import { LoaderCircle } from "lucide-react";
import Link from "next/link";
import { useActionState, useState } from "react";
import { saveCollection } from "@/app/admin/actions";
import { slugify } from "@/lib/format";
import type { Collection } from "@/lib/types";
import { COLLECTION_BANNER_FRAMES, COLLECTION_FRAMES } from "@/lib/image-focus";
import { ImageUploader } from "./ImageUploader";
import { Toggle } from "./ProductForm";
import { Card } from "./ui";

export function CollectionForm({ collection, banner }: { collection?: Collection; banner?: string | null }) {
  const [state, action, pending] = useActionState(saveCollection, null);
  const [slug, setSlug] = useState(collection?.slug ?? "");
  const [touched, setTouched] = useState(Boolean(collection));

  return (
    <form action={action} className="grid gap-6 xl:grid-cols-3">
      {collection && <input type="hidden" name="id" value={collection.id} />}
      <div className="space-y-6 xl:col-span-2">
        <Card title="Informations">
          <div className="space-y-5">
            <div>
              <label htmlFor="name" className="field-label">
                Nom de la collection <span className="text-bordeaux-600">*</span>
              </label>
              <input
                id="name"
                name="name"
                defaultValue={collection?.name}
                onChange={(e) => !touched && setSlug(slugify(e.target.value))}
                className="field rounded-md"
                required
              />
              {state?.fieldErrors?.name && <p role="alert" className="mt-1.5 text-[13px] text-bordeaux-600">{state.fieldErrors.name}</p>}
            </div>
            <div>
              <label htmlFor="slug" className="field-label">
                Lien de la page
              </label>
              <div className="flex items-center rounded-md border border-sable bg-ivoire focus-within:border-bordeaux-900">
                <span className="hidden pl-4 text-[14px] text-taupe sm:inline">/collections/</span>
                <input
                  id="slug"
                  name="slug"
                  value={slug}
                  onChange={(e) => {
                    setSlug(e.target.value);
                    setTouched(true);
                  }}
                  className="min-h-[48px] w-full bg-transparent px-2 text-[15px] focus:outline-none"
                />
              </div>
              {state?.fieldErrors?.slug && <p role="alert" className="mt-1.5 text-[13px] text-bordeaux-600">{state.fieldErrors.slug}</p>}
            </div>
            <div>
              <label htmlFor="description" className="field-label">
                Description
              </label>
              <textarea id="description" name="description" rows={4} defaultValue={collection?.description ?? ""} className="field rounded-md py-3" />
            </div>
          </div>
        </Card>
        <Card title="1. Photo icône (accueil) — format normal / portrait">
          <ImageUploader name="image_url" initial={collection?.image_url ? [collection.image_url] : []} multiple={false} folder="collections" format="single" frames={COLLECTION_FRAMES} />
          <p className="mt-3 text-[12px] text-taupe">Photo affichée comme icône de la collection sur la page d'accueil et sur la page Collections. Format portrait (vertical) conseillé.</p>
        </Card>
        <Card title="2. Photo du haut de la page — format horizontal">
          <ImageUploader name="banner_url" initial={banner ? [banner] : []} multiple={false} folder="collections" format="single" frames={COLLECTION_BANNER_FRAMES} />
          <p className="mt-3 text-[12px] text-taupe">
            Grande photo affichée en haut quand on clique sur la collection. Utilisez une photo <strong>horizontale (paysage)</strong>, haute résolution. Si elle est vide, la photo icône
            ci-dessus est utilisée.
          </p>
        </Card>
      </div>

      <div className="space-y-6">
        <Card title="Affichage">
          <div className="space-y-5">
            <div>
              <label htmlFor="sort_order" className="field-label">
                Ordre d&apos;affichage
              </label>
              <input id="sort_order" name="sort_order" inputMode="numeric" defaultValue={collection?.sort_order ?? 0} className="field rounded-md" />
            </div>
            <Toggle name="is_featured" label="Mise en avant sur l'accueil" defaultChecked={collection?.is_featured ?? true} />
            <Toggle name="requires_size" label="Proposer le choix de la taille (5 à 10)" defaultChecked={collection?.requires_size ?? false} />
            <p className="-mt-3 text-[12px] text-taupe">Le client pourra indiquer sa taille (facultatif) pour chaque produit de cette collection, par exemple les bagues.</p>
          </div>
        </Card>
        <div className="space-y-3 rounded-lg border border-sable bg-white p-4">
          {state && !state.ok && (
            <p role="alert" className="rounded-md bg-bordeaux-50 px-3 py-2 text-[13px] text-bordeaux-700">
              {state.message}
            </p>
          )}
          <button type="submit" disabled={pending} className="btn-primary w-full rounded-md">
            {pending ? <LoaderCircle className="h-4 w-4 animate-spin" /> : collection ? "Enregistrer" : "Créer la collection"}
          </button>
          <Link href="/admin/collections" className="block min-h-[40px] py-2 text-center text-[13px] text-taupe hover:text-encre">
            Annuler
          </Link>
        </div>
      </div>
    </form>
  );
}
