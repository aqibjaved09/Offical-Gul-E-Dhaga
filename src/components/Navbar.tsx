"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, MessageCircle } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { SITE_CONFIG, DEFAULT_WHATSAPP_MSG, buildWhatsAppLink } from "@/data/site";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/collection", label: "Collection" },
  { href: "/custom", label: "Custom Order" },
  { href: "/reviews", label: "Reviews" },
  { href: "/about", label: "Our Story" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-linen/90 backdrop-blur-md border-b border-border-warm shadow-warm-sm"
          : "bg-linen/70 backdrop-blur-sm border-b border-border-warm/50"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo: Flower mark + Name with calligraphic bloom reveal */}
        <Link href="/" className="group flex items-center gap-2.5">
          <div className="relative h-10 w-8 shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
            <Image
              src="/images/logo-flower.png"
              alt="Gul-e-Dhaga Flower Logo"
              fill
              sizes="40px"
              className="object-contain"
              priority
            />
          </div>
          <div className="flex flex-col leading-none">
            <span className="animate-logo-wordmark font-serif text-xl sm:text-2xl font-semibold tracking-[0.14em] text-espresso whitespace-nowrap">
              {SITE_CONFIG.brandName}
            </span>
            <span className="animate-logo-tagline text-[10px] uppercase tracking-[0.26em] text-cocoa/80 mt-0.5 whitespace-nowrap">
              Handmade Crochet
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1 rounded-full bg-sand/80 px-2 py-1.5 border border-blush/40 shadow-warm-sm">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                  active
                    ? "text-ivory"
                    : "text-espresso/85 hover:text-espresso hover:bg-ivory/50"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 z-0 rounded-full bg-espresso shadow-sm"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden lg:flex items-center gap-2.5">
          <Link
            href="/custom"
            className="btn-custom-pulse inline-flex items-center gap-1.5 rounded-full border border-espresso/15 bg-ivory px-3.5 py-2 text-xs sm:text-sm font-semibold text-espresso shadow-warm-sm transition-colors hover:bg-sand"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-80" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            Custom Order
          </Link>
          <a
            href={buildWhatsAppLink(DEFAULT_WHATSAPP_MSG)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-blush-deep px-5 py-2.5 text-sm font-medium text-ivory shadow-warm-sm transition-all hover:bg-espresso hover:-translate-y-0.5"
          >
            <MessageCircle className="h-4 w-4" />
            Order Now
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle Menu"
          className="inline-flex lg:hidden items-center justify-center rounded-full border border-border-warm bg-ivory p-2.5 text-espresso shadow-sm transition-colors hover:bg-sand"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: "easeInOut" }}
            className="overflow-hidden border-t border-border-warm bg-ivory/95 backdrop-blur-md lg:hidden"
          >
            <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4">
              {NAV_LINKS.map((link) => {
                const active =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`rounded-2xl px-4 py-3 text-base font-medium transition-colors ${
                      active
                        ? "bg-espresso text-ivory"
                        : "text-espresso hover:bg-sand/60"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div className="mt-3 flex flex-wrap items-center justify-center gap-2.5 pt-2 border-t border-border-warm/60">
                <Link
                  href="/custom"
                  className="btn-custom-pulse inline-flex items-center justify-center gap-1.5 rounded-xl border border-espresso/15 bg-linen px-4 py-2.5 text-xs font-semibold text-espresso shadow-warm-sm whitespace-nowrap"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-80" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  Custom Order
                </Link>
                <a
                  href={buildWhatsAppLink(DEFAULT_WHATSAPP_MSG)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-blush-deep px-4 py-2.5 text-xs font-semibold text-ivory shadow-warm-sm whitespace-nowrap"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Order on WhatsApp
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
