"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, MessageCircle, Clock, Layers } from "lucide-react";
import { Product, buildProductWhatsAppLink } from "@/data/site";

interface ProductQuickViewProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductQuickView({ product, onClose }: ProductQuickViewProps) {
  const [origin, setOrigin] = useState("");
  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/50 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid w-full max-w-[330px] sm:max-w-md md:max-w-3xl max-h-[88vh] overflow-y-auto grid-cols-1 rounded-3xl md:rounded-[32px] border border-border-warm bg-ivory shadow-warm-lg md:grid-cols-2"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close quick view"
              className="absolute right-3 top-3 md:right-4 md:top-4 z-10 inline-flex h-8 w-8 md:h-10 md:w-10 items-center justify-center rounded-full border border-border-warm bg-linen/90 text-espresso backdrop-blur-sm transition-colors hover:bg-espresso hover:text-ivory"
            >
              <X className="h-4 w-4" />
            </button>

            <div
              className="relative h-52 sm:h-60 md:h-auto md:min-h-[460px] bg-sand/60"
              style={product.imageBg ? { backgroundColor: product.imageBg } : undefined}
            >
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 330px, 380px"
                className={
                  product.imageFit === "contain"
                    ? "object-contain p-2 md:p-3"
                    : "object-cover object-center"
                }
              />
            </div>

            <div className="flex flex-col justify-between p-4 sm:p-6 md:p-8">
              <div>
                <span className="inline-flex rounded-full bg-blush-soft px-2.5 py-0.5 md:px-3 md:py-1 text-[10px] md:text-xs font-medium text-blush-deep">
                  {product.category}
                </span>
                <h2 className="mt-2 md:mt-3 font-serif text-xl sm:text-2xl md:text-3xl font-semibold leading-tight text-espresso">
                  {product.name}
                </h2>
                <p className="mt-1 md:mt-2 font-serif text-2xl md:text-3xl font-bold text-blush-deep">
                  {product.currency} {product.price.toLocaleString()}
                </p>
                <p className="mt-2.5 md:mt-4 text-xs md:text-sm leading-relaxed text-cocoa">
                  {product.description}
                </p>

                <div className="mt-3.5 md:mt-6 space-y-1.5 md:space-y-2.5 rounded-xl md:rounded-2xl border border-border-warm bg-linen/70 p-3 md:p-4 text-[11px] md:text-xs text-cocoa">
                  <div className="flex items-center gap-2">
                    <Layers className="h-3.5 w-3.5 md:h-4 md:w-4 text-blush-deep shrink-0" />
                    <span>
                      <strong className="text-espresso">Materials:</strong>{" "}
                      {product.materials}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 md:h-4 md:w-4 text-blush-deep shrink-0" />
                    <span>
                      <strong className="text-espresso">Dispatch time:</strong>{" "}
                      {product.turnaround} (handmade to order)
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-4 md:mt-6 flex flex-col gap-2 md:gap-2.5">
                <a
                  href={buildProductWhatsAppLink(product, origin)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-espresso px-5 py-2.5 md:px-6 md:py-3.5 text-xs md:text-sm font-semibold text-ivory shadow-warm-sm transition-all hover:bg-blush-deep"
                >
                  <MessageCircle className="h-4 w-4" />
                  Order on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full rounded-full border border-border-warm bg-transparent px-5 py-2 md:px-6 md:py-2.5 text-[11px] md:text-xs font-medium text-cocoa transition-colors hover:bg-sand/60 hover:text-espresso"
                >
                  Continue Browsing
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
