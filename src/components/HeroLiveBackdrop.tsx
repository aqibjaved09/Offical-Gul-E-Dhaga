"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

const SCENES = [
  {
    src: "/images/hero-bg-1.jpg",
    alt: "Artisan hands crocheting a dusty blush flower",
    initial: { scale: 1.04, x: "-1.5%", y: "0%" },
    animate: { scale: 1.14, x: "1.5%", y: "-1%" },
  },
  {
    src: "/images/hero-bg-2.jpg",
    alt: "Artisan hands crocheting a warm cotton bag",
    initial: { scale: 1.12, x: "1.5%", y: "1%" },
    animate: { scale: 1.03, x: "-1.5%", y: "-0.5%" },
  },
  {
    src: "/images/hero-bg-3.jpg",
    alt: "Macro close-up of hands crocheting ivory yarn with warm bokeh",
    initial: { scale: 1.03, x: "0%", y: "1%" },
    animate: { scale: 1.13, x: "-1%", y: "-1.5%" },
  },
];

const SCENE_DURATION_MS = 4500;

export function HeroLiveBackdrop() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % SCENES.length);
    }, SCENE_DURATION_MS);
    return () => clearInterval(timer);
  }, []);

  const current = SCENES[index];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <AnimatePresence mode="sync">
        <motion.div
          key={current.src}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <motion.div
            initial={current.initial}
            animate={current.animate}
            transition={{ duration: SCENE_DURATION_MS / 1000 + 1.4, ease: "linear" }}
            className="relative h-full w-full"
          >
            <Image
              src={current.src}
              alt={current.alt}
              fill
              sizes="100vw"
              className="object-cover object-center"
              priority
            />
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Light warm linen veil so crochet scenes show clearly while text stays crisp */}
      <div className="absolute inset-0 bg-gradient-to-r from-linen/68 via-linen/38 to-linen/45" />
      <div className="absolute inset-0 bg-gradient-to-b from-linen/20 via-transparent to-linen/90" />
    </div>
  );
}
