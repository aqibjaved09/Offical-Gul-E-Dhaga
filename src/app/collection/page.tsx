"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  CATEGORIES,
  PRODUCTS,
  Product,
  ProductCategory,
} from "@/data/site";
import { ProductCard } from "@/components/ProductCard";
import { ProductQuickView } from "@/components/ProductQuickView";

export default function CollectionPage() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>("All");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filtered =
    activeCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="text-center max-w-2xl mx-auto">
        <span className="inline-flex items-center rounded-full border border-border-warm bg-ivory px-4 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-blush-deep">
          Our Collection
        </span>
        <h1 className="mt-4 font-serif text-5xl font-semibold text-espresso sm:text-6xl">
          Handmade Crochet Pieces
        </h1>
        <p className="mt-3 text-sm text-cocoa sm:text-base">
          Filter by category, open Quick View for yarn and dispatch details, or
          place your order directly on WhatsApp.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
        {CATEGORIES.map((category) => {
          const active = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                active
                  ? "bg-espresso text-ivory shadow-warm-sm"
                  : "border border-border-warm bg-ivory text-espresso hover:bg-sand/70"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Product Grid */}
      <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
        {filtered.map((product, i) => (
          <motion.div
            key={product.id}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: i * 0.05 }}
          >
            <ProductCard
              product={product}
              onQuickView={setSelectedProduct}
            />
          </motion.div>
        ))}
      </div>

      <p className="mt-12 text-center text-xs text-cocoa">
        Note: Preview images and prices are shown temporarily and can be updated
        anytime with your latest crochet catalog.
      </p>

      <ProductQuickView
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
