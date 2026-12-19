"use client";

import React from "react";
import { Star, Heart, MessageCircle } from "lucide-react";
import { REVIEWS, buildWhatsAppLink } from "@/data/site";
import { Tilt3DCard } from "@/components/Tilt3DCard";

export default function ReviewsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="text-center max-w-2xl mx-auto">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border-warm bg-ivory px-4 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-blush-deep">
          <Heart className="h-3.5 w-3.5 fill-blush" />
          Testimonials
        </span>
        <h1 className="mt-4 font-serif text-5xl font-semibold text-espresso sm:text-6xl">
          Loved Across Pakistan
        </h1>
        <p className="mt-3 text-sm text-cocoa sm:text-base">
          Kind words from happy customers who received our handmade crochet
          bouquets, bags, and keepsake gifts.
        </p>

        {/* Rating Summary Pill */}
        <div className="mt-7 inline-flex items-center gap-3 rounded-full border border-border-warm bg-ivory px-6 py-3 shadow-warm-sm">
          <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className="h-4 w-4 fill-amber-400 text-amber-500"
              />
            ))}
          </div>
          <span className="font-serif text-2xl font-bold text-espresso">
            4.8 / 5.0
          </span>
          <span className="text-xs text-cocoa">• Verified Orders</span>
        </div>
      </div>

      {/* Reviews Grid */}
      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {REVIEWS.map((review) => (
          <Tilt3DCard
            key={review.id}
            maxTilt={6}
            className="flex h-full flex-col justify-between rounded-[28px] border border-border-warm bg-ivory p-6 shadow-warm-sm"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-amber-400 text-amber-500"
                    />
                  ))}
                </div>
                <span className="text-[11px] text-cocoa/75">{review.date}</span>
              </div>
              <p className="mt-4 font-serif text-xl leading-relaxed text-espresso">
                &ldquo;{review.comment}&rdquo;
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-border-warm/70 pt-4">
              <div>
                <p className="text-sm font-semibold text-espresso">
                  {review.name}
                </p>
                <p className="text-xs text-cocoa">{review.city}</p>
              </div>
              <span className="rounded-full bg-sand/70 px-3 py-1 text-[11px] font-medium text-espresso">
                {review.item}
              </span>
            </div>
          </Tilt3DCard>
        ))}
      </div>

      {/* Share a Review CTA */}
      <div className="mt-16 rounded-[32px] border border-border-warm bg-sand/60 p-8 text-center sm:p-10">
        <h2 className="font-serif text-3xl font-semibold text-espresso">
          Ordered from Gul-e-Dhaga?
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-cocoa">
          Share your photo and feedback on WhatsApp. We&apos;d love to feature
          your review right here!
        </p>
        <a
          href={buildWhatsAppLink(
            "Hello Gul-e-Dhaga! I would like to share a review for my order:"
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-espresso px-6 py-3 text-sm font-semibold text-ivory transition-all hover:bg-blush-deep"
        >
          <MessageCircle className="h-4 w-4" />
          Share Your Review
        </a>
      </div>
    </div>
  );
}
