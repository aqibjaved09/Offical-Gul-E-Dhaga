"use client";

import React, { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { REVIEWS } from "@/data/site";
import { Tilt3DCard } from "./Tilt3DCard";

const INTERVAL_MS = 2000; // Auto-advances left every 2 seconds

export function ReviewsCarousel() {
  const [startIndex, setStartIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setStartIndex((prev) => (prev + 1) % REVIEWS.length);
    }, INTERVAL_MS);
    return () => clearInterval(timer);
  }, [paused]);

  // Duplicate list for seamless continuous sliding
  const extended = [...REVIEWS, ...REVIEWS];

  return (
    <div
      className="mt-10"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Desktop: 3 visible sliding smoothly left */}
      <div className="hidden md:block overflow-hidden py-4 -my-4">
        <div
          className="flex transition-transform duration-700 ease-out"
          style={{
            transform: `translateX(-${startIndex * (100 / 3)}%)`,
          }}
        >
          {extended.map((review, idx) => (
            <div
              key={`${review.id}-${idx}`}
              className="w-1/3 shrink-0 px-3"
            >
              <Tilt3DCard
                maxTilt={5}
                className="flex h-full flex-col justify-between rounded-2xl border border-border-warm bg-ivory px-5 py-4 shadow-warm-sm"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-3.5 w-3.5 fill-amber-400 text-amber-500"
                        />
                      ))}
                    </div>
                    <span className="text-[11px] text-cocoa/75">
                      {review.date}
                    </span>
                  </div>
                  <p className="mt-2.5 font-serif text-base leading-snug text-espresso">
                    &ldquo;{review.comment}&rdquo;
                  </p>
                </div>

                <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-border-warm/70 pt-3">
                  <div className="min-w-0 leading-tight">
                    <p className="truncate text-xs font-semibold text-espresso">
                      {review.name}
                    </p>
                    <p className="text-[11px] text-cocoa">{review.city}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-sand/75 px-2.5 py-0.5 text-[10px] font-medium text-espresso">
                    {review.item}
                  </span>
                </div>
              </Tilt3DCard>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile: 1 slim card visible sliding smoothly left */}
      <div className="md:hidden overflow-hidden py-2 -my-2">
        <div
          className="flex transition-transform duration-700 ease-out"
          style={{
            transform: `translateX(-${startIndex * 100}%)`,
          }}
        >
          {extended.map((review, idx) => (
            <div key={`m-${review.id}-${idx}`} className="w-full shrink-0 px-1">
              <div className="flex h-full flex-col justify-between rounded-2xl border border-border-warm bg-ivory px-4 py-3.5 shadow-warm-sm">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-3.5 w-3.5 fill-amber-400 text-amber-500"
                        />
                      ))}
                    </div>
                    <span className="text-[10px] text-cocoa/75">
                      {review.date}
                    </span>
                  </div>
                  <p className="mt-2 font-serif text-base leading-snug text-espresso">
                    &ldquo;{review.comment}&rdquo;
                  </p>
                </div>

                <div className="mt-3 flex items-center justify-between gap-2 border-t border-border-warm/70 pt-2.5">
                  <div className="min-w-0 leading-tight">
                    <p className="truncate text-xs font-semibold text-espresso">
                      {review.name}
                    </p>
                    <p className="text-[10px] text-cocoa">{review.city}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-sand/75 px-2.5 py-0.5 text-[10px] font-medium text-espresso">
                    {review.item}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dots */}
      <div className="mt-6 flex items-center justify-center gap-2">
        {REVIEWS.map((r, i) => (
          <button
            key={r.id}
            type="button"
            onClick={() => setStartIndex(i)}
            aria-label={`Show review ${i + 1}`}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === startIndex
                ? "w-7 bg-espresso"
                : "w-2 bg-border-warm hover:bg-amber-400"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
