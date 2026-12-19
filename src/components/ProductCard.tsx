"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { MessageCircle, Eye } from "lucide-react";
import { Product, buildProductWhatsAppLink } from "@/data/site";
import { Tilt3DCard } from "./Tilt3DCard";

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export function ProductCard({ product, onQuickView }: ProductCardProps) {
  const [origin, setOrigin] = useState("");
  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  const formattedPrice = `${product.currency} ${product.price.toLocaleString()}`;
  const orderLink = buildProductWhatsAppLink(product, origin);

  const handleCardClick = () => {
    if (onQuickView) {
      onQuickView(product);
    }
  };

  return (
    <Tilt3DCard
      maxTilt={7}
      className={`group flex h-full flex-col rounded-[20px] sm:rounded-[28px] border border-border-warm bg-ivory p-2 sm:p-3 shadow-warm-sm transition-shadow duration-300 hover:shadow-warm-lg ${
        onQuickView ? "cursor-pointer" : ""
      }`}
    >
      <div
        role={onQuickView ? "button" : undefined}
        tabIndex={onQuickView ? 0 : undefined}
        onClick={handleCardClick}
        onKeyDown={(e) => {
          if (onQuickView && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            onQuickView(product);
          }
        }}
        className="flex h-full flex-col"
      >
        {/* Image Container */}
        <div
          className="relative aspect-square w-full overflow-hidden rounded-[14px] sm:rounded-[22px] bg-sand/60"
          style={product.imageBg ? { backgroundColor: product.imageBg } : undefined}
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 46vw, (max-width: 1024px) 46vw, 25vw"
            className={`${
              product.imageFit === "contain"
                ? "object-contain p-1.5"
                : "object-cover"
            } ${
              product.imagePosition ?? "object-center"
            } transition-transform duration-700 ease-out sm:group-hover:scale-105`}
          />

          {product.tag && (
            <span className="absolute left-2 top-2 sm:left-3 sm:top-3 rounded-full border border-ivory/60 bg-linen/90 px-2 py-0.5 sm:px-3 sm:py-1 text-[9px] sm:text-[11px] font-semibold tracking-wide text-espresso backdrop-blur-sm shadow-sm">
              {product.tag}
            </span>
          )}

          {onQuickView && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onQuickView(product);
              }}
              className="hidden sm:inline-flex absolute bottom-3 right-3 items-center gap-1.5 rounded-full border border-ivory/60 bg-espresso/75 px-3.5 py-2 text-xs font-medium text-ivory backdrop-blur-md opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 hover:bg-blush-deep"
            >
              <Eye className="h-3.5 w-3.5" />
              Quick View
            </button>
          )}
        </div>

        {/* Card Box Details */}
        <div className="flex flex-1 flex-col justify-between px-1 pb-1 pt-2.5 sm:px-2 sm:pb-2 sm:pt-4">
          <div>
            <p className="text-[9px] sm:text-[11px] font-medium uppercase tracking-[0.16em] sm:tracking-[0.2em] text-blush-deep">
              {product.category}
            </p>
            <h3 className="mt-0.5 sm:mt-1 font-serif text-base sm:text-2xl font-semibold leading-tight sm:leading-snug text-espresso line-clamp-2">
              {product.name}
            </h3>
            <p className="mt-1.5 hidden sm:line-clamp-2 text-sm leading-relaxed text-cocoa">
              {product.description}
            </p>
          </div>

          <div className="mt-3 sm:mt-5 flex items-center justify-between gap-1.5 sm:gap-2 border-t border-border-warm/70 pt-2.5 sm:pt-3.5">
            <div className="min-w-0">
              <span className="hidden sm:block text-[10px] uppercase tracking-widest text-cocoa/80">
                Price
              </span>
              <span className="font-serif text-base sm:text-2xl font-bold text-espresso whitespace-nowrap">
                {formattedPrice}
              </span>
            </div>

            <a
              href={orderLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex shrink-0 items-center gap-1 sm:gap-1.5 rounded-full bg-espresso px-2.5 py-1.5 sm:px-4 sm:py-2.5 text-[11px] sm:text-xs font-semibold text-ivory transition-all hover:bg-blush-deep sm:hover:-translate-y-0.5"
            >
              <MessageCircle className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              Order
            </a>
          </div>
        </div>
      </div>
    </Tilt3DCard>
  );
}
