"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { HERO_SLIDES } from "@/data/site";

const SLIDE_INTERVAL_MS = 2000; // Auto-slides left every 2 seconds

export function HeroCarousel3D() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [paused]);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (
      typeof window !== "undefined" &&
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - y) * 10,
      ry: (x - 0.5) * 12,
    });
  };

  const handleLeave = () => setTilt({ rx: 0, ry: 0 });

  const current = HERO_SLIDES[index];

  return (
    <div
      className="perspective-1200 relative mx-auto w-full max-w-[290px] sm:max-w-[360px] lg:max-w-[440px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        setPaused(false);
        handleLeave();
      }}
      onMouseMove={handleMove}
    >
      {/* Main 3D Showcase Frame */}
      <div
        className="relative aspect-[3/4] w-full overflow-hidden rounded-[26px] lg:rounded-[34px] border border-ivory/40 bg-transparent shadow-warm-lg"
        style={{
          transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
          transformStyle: "preserve-3d",
          transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        <AnimatePresence initial={false} mode="popLayout">
          <motion.div
            key={current.id}
            initial={{ x: "100%", scale: 1.04, opacity: 0.92 }}
            animate={{ x: "0%", scale: 1, opacity: 1 }}
            exit={{ x: "-100%", scale: 0.96, opacity: 0.85 }}
            transition={{
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute inset-0"
          >
            <Image
              src={current.image}
              alt={current.title}
              fill
              sizes="(max-width: 768px) 92vw, 440px"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/65 via-espresso/5 to-transparent" />
          </motion.div>
        </AnimatePresence>

        {/* Bottom title only (clean & minimal) */}
        <div className="absolute inset-x-0 bottom-0 z-10 p-4 sm:p-6 text-ivory">
          <p className="font-serif text-xl sm:text-2xl lg:text-3xl font-semibold leading-tight drop-shadow-sm">
            {current.title}
          </p>
        </div>
      </div>

      {/* Progress Dots */}
      <div className="mt-5 flex items-center justify-center gap-2">
        {HERO_SLIDES.map((slide, idx) => {
          const active = idx === index;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => setIndex(idx)}
              aria-label={`Show slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                active
                  ? "w-8 bg-espresso"
                  : "w-2 bg-border-warm hover:bg-blush-deep/60"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
