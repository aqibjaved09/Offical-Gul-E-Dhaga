import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, MessageCircle, Layers } from "lucide-react";
import {
  PRODUCTS,
  SITE_CONFIG,
  buildProductWhatsAppLink,
} from "@/data/site";

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ id: product.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) {
    return { title: `Product Not Found | ${SITE_CONFIG.brandName}` };
  }

  const formattedPrice = `${product.currency} ${product.price.toLocaleString()}`;
  const title = `${product.name} (${formattedPrice}) | ${SITE_CONFIG.brandName}`;

  return {
    title,
    description: product.description,
    openGraph: {
      title,
      description: product.description,
      type: "website",
      images: [
        {
          url: product.image,
          width: 1080,
          height: 1080,
          alt: product.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: product.description,
      images: [product.image],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  const formattedPrice = `${product.currency} ${product.price.toLocaleString()}`;
  const orderLink = buildProductWhatsAppLink(product);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Link
        href="/collection"
        className="inline-flex items-center gap-2 rounded-full border border-border-warm bg-ivory px-4 py-2 text-xs font-medium text-espresso transition-colors hover:bg-sand/70"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Collection
      </Link>

      <div className="mt-6 grid grid-cols-1 overflow-hidden rounded-[36px] border border-border-warm bg-ivory shadow-warm-lg md:grid-cols-2">
        <div className="relative aspect-square bg-sand/60">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 92vw, 520px"
            className="object-cover object-center"
            priority
          />
          {product.tag && (
            <span className="absolute left-4 top-4 rounded-full border border-ivory/60 bg-linen/90 px-3.5 py-1 text-xs font-semibold text-espresso backdrop-blur-sm shadow-sm">
              {product.tag}
            </span>
          )}
        </div>

        <div className="flex flex-col justify-between p-7 sm:p-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blush-deep">
              {product.category}
            </p>
            <h1 className="mt-2 font-serif text-4xl font-semibold text-espresso sm:text-5xl">
              {product.name}
            </h1>
            <p className="mt-3 font-serif text-3xl font-bold text-blush-deep">
              {formattedPrice}
            </p>
            <p className="mt-5 text-sm leading-relaxed text-cocoa sm:text-base">
              {product.description}
            </p>

            <div className="mt-6 space-y-2.5 rounded-2xl border border-border-warm bg-linen/75 p-4 text-xs text-cocoa sm:text-sm">
              <div className="flex items-center gap-2.5">
                <Layers className="h-4 w-4 text-blush-deep shrink-0" />
                <span>
                  <strong className="text-espresso">Materials:</strong>{" "}
                  {product.materials}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-blush-deep shrink-0" />
                <span>
                  <strong className="text-espresso">Dispatch time:</strong>{" "}
                  {product.turnaround} (handmade to order)
                </span>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3">
            <a
              href={orderLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-espresso px-6 py-4 text-sm font-semibold text-ivory shadow-warm-sm transition-all hover:bg-blush-deep hover:-translate-y-0.5"
            >
              <MessageCircle className="h-4 w-4" />
              Order on WhatsApp
            </a>
            <Link
              href="/custom"
              className="btn-custom-pulse inline-flex w-full items-center justify-center gap-2 rounded-full border border-border-warm bg-linen px-5 py-2.5 text-xs font-semibold text-espresso transition-colors hover:bg-sand/70"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-80" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              Customize Colors or Size
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
