"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Palette,
  MessageCircle,
} from "lucide-react";
import {
  CATEGORIES,
  PRODUCTS,
  SITE_CONFIG,
  DEFAULT_WHATSAPP_MSG,
  Product,
  ProductCategory,
  buildWhatsAppLink,
} from "@/data/site";
import { HeroCarousel3D } from "./HeroCarousel3D";
import { HeroLiveBackdrop } from "./HeroLiveBackdrop";
import { ProductCard } from "./ProductCard";
import { ProductQuickView } from "./ProductQuickView";
import { ReviewsCarousel } from "./ReviewsCarousel";

const MARQUEE_ITEMS = [
  "Handmade with Love",
  "Custom Yarn Colors",
  "Forever Crochet Blooms",
  "Gift-Ready Packaging",
  "Nationwide Delivery",
  "Crafted to Order",
];

const OCCASIONS = [
  {
    src: "/images/products/crimson-rose-bouquet.jpg",
    alt: "Crimson rose crochet bouquet wrapped with pearls for birthday gifting",
    title: "Birthdays",
    subtitle: "Forever bouquets & wrapped gifts",
    href: "/collection",
  },
  {
    src: "/images/products/red-rose-stem.jpg",
    alt: "Single handmade red crochet rose stem for anniversaries",
    title: "Anniversaries",
    subtitle: "Romantic blooms that never wilt",
    href: "/collection",
  },
  {
    src: "/images/products/card-2-baby-dress.webp",
    alt: "Sage and cream floral handmade crochet baby dress",
    title: "Baby Gifts",
    subtitle: "Soft cotton frocks & keepsakes",
    href: "/collection",
  },
  {
    src: "/images/products/K4.jpg",
    alt: "Handmade crochet heart tassel keychains for wedding and Eid giveaways",
    title: "Wedding & Eid Giveaways",
    subtitle: "Custom bulk favors & charms",
    href: "/custom",
  },
];

export function HomeClient() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeCategory, setActiveCategory] = useState<ProductCategory>("All");

  const filteredProducts =
    activeCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <div className="relative overflow-x-clip">
      {/* Ambient drifting background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-blush/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 -right-24 h-96 w-96 rounded-full bg-sand/80 blur-3xl"
      />

      {/* HERO SECTION WITH LIVE CROCHET MOTION BACKDROP */}
      <section className="relative overflow-hidden">
        <HeroLiveBackdrop />
        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 sm:pt-14 lg:px-8 lg:pb-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-border-warm bg-ivory/90 px-4 py-1.5 text-xs font-medium text-cocoa shadow-sm">
              <div className="relative h-5 w-4">
                <Image
                  src="/images/logo-flower.png"
                  alt="Gul-e-Dhaga Flower"
                  fill
                  sizes="20px"
                  className="object-contain"
                />
              </div>
              <span className="tracking-[0.18em] uppercase text-espresso font-semibold">
                {SITE_CONFIG.brandName}
              </span>
              <span className="text-blush-deep">•</span>
              <span>Handmade Studio</span>
            </div>

            <h1 className="mt-6 font-serif text-5xl font-semibold leading-[1.06] tracking-tight text-espresso sm:text-6xl lg:text-7xl">
              Soft stitches that{" "}
              <span className="italic font-normal text-blush-deep">
                bloom forever
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-cocoa sm:text-lg lg:mx-0">
              {SITE_CONFIG.shortStory}
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 lg:justify-start">
              <Link
                href="/collection"
                className="group inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-xl bg-espresso px-4 py-2.5 sm:px-6 sm:py-3 text-xs sm:text-sm font-semibold text-ivory shadow-warm-sm transition-all hover:bg-blush-deep hover:-translate-y-0.5 whitespace-nowrap"
              >
                Explore Collection
                <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/custom"
                className="btn-custom-pulse inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-xl border border-border-warm bg-ivory px-3.5 py-2.5 sm:px-5 sm:py-3 text-xs sm:text-sm font-semibold text-espresso shadow-sm transition-colors hover:bg-sand/70 whitespace-nowrap"
              >
                <span className="relative flex h-2 w-2 sm:h-2.5 sm:w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-80" />
                  <span className="relative inline-flex h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-emerald-500" />
                </span>
                <Palette className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-blush-deep" />
                Customize Your Order
              </Link>
            </div>

            {/* Trust Stats */}
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-border-warm/80 pt-7 max-w-md mx-auto lg:mx-0">
              <div>
                <p className="font-serif text-3xl font-bold text-espresso">
                  100%
                </p>
                <p className="text-xs text-cocoa">Handmade</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-bold text-espresso">
                  4.8 ★
                </p>
                <p className="text-xs text-cocoa">Loved by Buyers</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-bold text-espresso">
                  Custom
                </p>
                <p className="text-xs text-cocoa">Colors & Sizes</p>
              </div>
            </div>
          </motion.div>

          {/* Right: 3D Auto-Sliding Hero Carousel (2 seconds) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <HeroCarousel3D />
          </motion.div>
        </div>
        </div>
      </section>

      {/* MARQUEE STRIP */}
      <div className="border-y border-border-warm bg-espresso py-2 text-linen overflow-hidden">
        <div className="animate-marquee flex items-center gap-8">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
            (item, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-2.5 whitespace-nowrap font-serif text-sm sm:text-base tracking-wider"
              >
                <span className="relative inline-block h-5 w-3.5 shrink-0">
                  <Image
                    src="/images/logo-flower-light.png"
                    alt=""
                    fill
                    sizes="16px"
                    className="object-contain"
                  />
                </span>
                {item}
              </span>
            )
          )}
        </div>
      </div>

      {/* ALL PRODUCTS CARDS */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center justify-between gap-4 sm:flex-row sm:items-end sm:text-left">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-blush-deep">
              Our Collection
            </p>
            <h2 className="mt-2 font-serif text-4xl font-semibold text-espresso sm:text-5xl">
              Crafted with care & warmth
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-cocoa sm:mx-0 sm:text-base">
              Browse all handmade crochet creations below. Click any card for
              details or order directly on WhatsApp.
            </p>
          </div>
          <Link
            href="/collection"
            className="inline-flex items-center gap-1.5 rounded-full border border-border-warm bg-ivory px-5 py-2.5 text-sm font-medium text-espresso transition-colors hover:bg-espresso hover:text-ivory"
          >
            Filter by Category
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-all cursor-pointer ${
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

        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
          {filteredProducts.map((product, i) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: (i % 4) * 0.04 }}
            >
              <ProductCard
                product={product}
                onQuickView={setSelectedProduct}
              />
            </motion.div>
          ))}
        </div>
      </section>

      {/* SHOP BY OCCASION */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[36px] border border-border-warm bg-sand/60 p-6 shadow-warm-sm sm:p-10 lg:p-14">
          <div className="flex flex-col items-center text-center justify-between gap-5 sm:flex-row sm:items-end sm:text-left">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-blush-deep">
                Gift Ideas
              </p>
              <h2 className="mt-2 font-serif text-4xl font-semibold text-espresso sm:text-5xl">
                Shop by Occasion
              </h2>
              <p className="mx-auto mt-2 max-w-lg text-sm text-cocoa sm:mx-0 sm:text-base">
                Handmade keepsakes tailored for every special moment, wrapped
                and ready to gift.
              </p>
            </div>

            <Link
              href="/custom"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-espresso px-6 py-3 text-sm font-semibold text-ivory shadow-warm-sm transition-all hover:bg-blush-deep hover:-translate-y-0.5"
            >
              Custom Gift Idea
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {OCCASIONS.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <Link
                  href={item.href}
                  className="group relative block aspect-square overflow-hidden rounded-[22px] sm:rounded-[28px] border border-border-warm bg-ivory shadow-warm-sm"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 46vw, (max-width: 1024px) 46vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-out sm:group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/20 to-transparent transition-opacity duration-300 group-hover:from-espresso/90" />
                  <div className="absolute inset-x-3 bottom-3 sm:inset-x-4 sm:bottom-4 text-ivory">
                    <h3 className="font-serif text-xl sm:text-2xl font-semibold leading-tight drop-shadow-sm">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-[11px] sm:text-xs text-linen/90">
                      {item.subtitle}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS / REVIEWS AUTO-SLIDER */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-blush-deep">
            Kind Words
          </p>
          <h2 className="mt-2 font-serif text-4xl font-semibold text-espresso sm:text-5xl">
            Customer Love & Reviews
          </h2>
        </div>

        <ReviewsCarousel />
      </section>

      {/* BOTTOM CTA BANNER */}
      <section className="mx-auto max-w-7xl px-4 pb-6 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[36px] bg-espresso px-6 py-14 text-center text-linen shadow-warm-lg sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 right-10 h-60 w-60 rounded-full bg-blush/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 left-10 h-60 w-60 rounded-full bg-blush-deep/25 blur-3xl"
          />
          <p className="relative text-xs font-semibold uppercase tracking-[0.28em] text-blush">
            Have an idea in mind?
          </p>
          <h2 className="relative mx-auto mt-3 max-w-2xl font-serif text-4xl font-semibold leading-tight sm:text-5xl">
            Let&apos;s crochet something special just for you
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-sm text-linen/80 sm:text-base">
            Custom bouquets, colors, name tags, wedding giveaways, or Eid gifts.
            Share your idea directly with us on WhatsApp.
          </p>
          <div className="relative mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            <a
              href={buildWhatsAppLink(DEFAULT_WHATSAPP_MSG)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-blush px-5 py-2.5 sm:px-7 sm:py-3.5 text-xs sm:text-sm font-semibold text-espresso transition-all hover:bg-ivory hover:-translate-y-0.5 whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>
            <Link
              href="/custom"
              className="btn-custom-pulse inline-flex items-center justify-center gap-2 rounded-full border border-linen/30 bg-transparent px-4 py-2.5 sm:px-5 sm:py-3 text-xs sm:text-sm font-semibold text-linen transition-colors hover:bg-linen/10 whitespace-nowrap"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-80" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              Open Custom Builder
            </Link>
          </div>
        </div>
      </section>

      <ProductQuickView
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
