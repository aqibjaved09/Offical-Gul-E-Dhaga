import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, Palette, Leaf, Gift, ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { Tilt3DCard } from "@/components/Tilt3DCard";

const VALUES = [
  {
    icon: Heart,
    title: "Slow Handmade Craft",
    desc: "Every stitch is crafted purely by hand, with no machines, just patience, focus, and genuine love.",
  },
  {
    icon: Leaf,
    title: "Soft Quality Yarn",
    desc: "Premium milk cotton and durable braided cord that feels soft and stays fresh for years.",
  },
  {
    icon: Gift,
    title: "Warm Gift Packaging",
    desc: "Wrapped in warm linen paper with terracotta ribbon and a custom note card, ready for gifting.",
  },
  {
    icon: Palette,
    title: "Made For You",
    desc: "Your preferred color palette, size, or bouquet arrangement. Every single piece is made to order.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Hero Story Card */}
      <div className="grid grid-cols-1 items-center gap-10 rounded-[36px] border border-border-warm bg-ivory p-8 shadow-warm-sm lg:grid-cols-12 lg:p-14">
        <div className="lg:col-span-5 flex justify-center">
          <Tilt3DCard
            maxTilt={9}
            className="flex flex-col items-center justify-center rounded-[32px] border border-border-warm bg-linen p-10 shadow-warm-lg"
          >
            <div className="relative h-48 w-64">
              <Image
                src="/images/logo-full.png"
                alt="Gul-e-Dhaga Logo"
                fill
                sizes="280px"
                className="object-contain"
              />
            </div>
          </Tilt3DCard>
        </div>

        <div className="lg:col-span-7 text-center lg:text-left">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-blush-deep">
            Our Story
          </p>
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold leading-tight text-espresso">
            The flower woven from thread
          </h1>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-cocoa">
            <strong className="text-espresso">{SITE_CONFIG.brandTitle}</strong>{" "}
            translates to <em>&ldquo;flower woven from thread&rdquo;</em>, an
            heirloom craft that never wilts. Our signature tulip mark and warm
            linen canvas reflect the quiet simplicity and warmth woven into every piece.
          </p>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-cocoa">
            Whether it&apos;s a forever bouquet for someone special, an everyday
            handmade tote, or thoughtful event giveaways, every order is
            crafted and wrapped like a treasured gift.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
            <Link
              href="/collection"
              className="inline-flex items-center gap-2 rounded-full bg-espresso px-6 py-3 text-sm font-semibold text-ivory transition-all hover:bg-blush-deep"
            >
              Browse Collection
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/custom"
              className="btn-custom-pulse inline-flex items-center gap-2 rounded-full border border-border-warm bg-linen px-4.5 py-2.5 text-sm font-semibold text-espresso transition-colors hover:bg-sand/80"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-80" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              Request Custom Piece
            </Link>
          </div>
        </div>
      </div>

      {/* Values Grid */}
      <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {VALUES.map((val) => {
          const Icon = val.icon;
          return (
            <Tilt3DCard
              key={val.title}
              maxTilt={6}
              className="rounded-[28px] border border-border-warm bg-ivory p-5 sm:p-6 text-center sm:text-left shadow-warm-sm"
            >
              <span className="mx-auto sm:mx-0 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-blush-soft text-blush-deep">
                <Icon className="h-5 w-5" />
              </span>
              <h2 className="mt-4 font-serif text-2xl font-semibold text-espresso">
                {val.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-cocoa">
                {val.desc}
              </p>
            </Tilt3DCard>
          );
        })}
      </div>

      {/* Care Tips */}
      <div className="mt-14 rounded-[32px] border border-border-warm bg-sand/60 p-6 sm:p-10 text-center sm:text-left">
        <h2 className="font-serif text-3xl font-semibold text-espresso">
          Crochet Care Tips
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-4 text-sm text-cocoa md:grid-cols-3">
          <div className="rounded-2xl border border-border-warm bg-ivory/90 p-5">
            <strong className="block text-espresso mb-1">Bouquets & Pots</strong>
            Keep away from direct sunlight and gently remove dust with a soft
            brush or dry cloth.
          </div>
          <div className="rounded-2xl border border-border-warm bg-ivory/90 p-5">
            <strong className="block text-espresso mb-1">Bags & Coasters</strong>
            Hand-wash gently in cool water with mild soap, then lay flat in the
            shade to air-dry.
          </div>
          <div className="rounded-2xl border border-border-warm bg-ivory/90 p-5">
            <strong className="block text-espresso mb-1">Long Lasting Shape</strong>
            Avoid machine washing or wringing to keep every yarn stitch soft,
            crisp, and neatly shaped.
          </div>
        </div>
      </div>
    </div>
  );
}
