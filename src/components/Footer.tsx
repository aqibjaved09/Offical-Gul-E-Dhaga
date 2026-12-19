import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, MessageCircle, MapPin } from "lucide-react";
import { InstagramIcon } from "./Icons";
import { SITE_CONFIG, DEFAULT_WHATSAPP_MSG, buildWhatsAppLink } from "@/data/site";

export function Footer() {
  return (
    <footer className="relative mt-20 border-t border-border-warm bg-sand/70">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Card */}
          <div className="md:col-span-5 flex justify-center md:block">
            <div className="inline-flex max-w-full flex-col items-center rounded-3xl border border-border-warm bg-linen p-6 shadow-warm-sm">
              <div className="flex w-full items-center justify-between gap-5">
                <div className="relative h-24 w-36 shrink-0">
                  <Image
                    src="/images/logo-full.png"
                    alt="Gul-e-Dhaga Full Logo"
                    fill
                    sizes="144px"
                    className="object-contain object-left"
                  />
                </div>

                {/* Recolored Instagram QR balanced right beside the logo */}
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Scan or click to follow @gule_dhaga on Instagram"
                  className="group flex shrink-0 flex-col items-center rounded-2xl border border-border-warm bg-ivory p-2 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-blush-deep hover:shadow-warm-sm"
                >
                  <div className="relative h-[88px] w-[88px] overflow-hidden rounded-xl">
                    <Image
                      src="/images/instagram-qr.png"
                      alt="Follow @gule_dhaga on Instagram QR code"
                      fill
                      sizes="92px"
                      className="object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                </a>
              </div>

              <p className="mt-4 max-w-[290px] text-center text-sm leading-relaxed text-cocoa">
                {SITE_CONFIG.shortStory}
              </p>
              <div className="mt-5 flex w-full items-center justify-center gap-3">
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-warm bg-ivory text-espresso transition-all hover:bg-blush-deep hover:text-ivory hover:-translate-y-0.5"
                >
                  <InstagramIcon className="h-4 w-4" />
                </a>
                <a
                  href={buildWhatsAppLink(DEFAULT_WHATSAPP_MSG)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-warm bg-ivory text-espresso transition-all hover:bg-blush-deep hover:text-ivory hover:-translate-y-0.5"
                >
                  <MessageCircle className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  aria-label="Email"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-warm bg-ivory text-espresso transition-all hover:bg-blush-deep hover:text-ivory hover:-translate-y-0.5"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Explore Links */}
          <div className="md:col-span-3 text-center md:text-left">
            <h3 className="font-serif text-xl font-semibold text-espresso">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-cocoa">
              <li>
                <Link href="/" className="hover:text-blush-deep transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/collection"
                  className="hover:text-blush-deep transition-colors"
                >
                  All Crochet Collection
                </Link>
              </li>
              <li>
                <Link
                  href="/custom"
                  className="hover:text-blush-deep transition-colors"
                >
                  Custom Order Studio
                </Link>
              </li>
              <li>
                <Link
                  href="/reviews"
                  className="hover:text-blush-deep transition-colors"
                >
                  Customer Reviews
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-blush-deep transition-colors"
                >
                  Our Story
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Delivery */}
          <div className="md:col-span-4 text-center md:text-left">
            <h3 className="font-serif text-xl font-semibold text-espresso">
              Get in Touch
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-cocoa">
              <li className="flex items-start justify-center gap-2.5 md:justify-start">
                <MessageCircle className="h-4 w-4 mt-0.5 text-blush-deep shrink-0" />
                <a
                  href={buildWhatsAppLink(DEFAULT_WHATSAPP_MSG)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-espresso transition-colors"
                >
                  WhatsApp: {SITE_CONFIG.whatsappDisplay}
                </a>
              </li>
              <li className="flex items-start justify-center gap-2.5 md:justify-start">
                <InstagramIcon className="h-4 w-4 mt-0.5 text-blush-deep shrink-0" />
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-espresso transition-colors"
                >
                  Instagram: {SITE_CONFIG.instagramHandle}
                </a>
              </li>
              <li className="flex items-start justify-center gap-2.5 md:justify-start">
                <Mail className="h-4 w-4 mt-0.5 text-blush-deep shrink-0" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-espresso transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start justify-center gap-2.5 md:justify-start">
                <MapPin className="h-4 w-4 mt-0.5 text-blush-deep shrink-0" />
                <span>{SITE_CONFIG.location}</span>
              </li>
            </ul>
            <p className="mt-5 rounded-2xl border border-border-warm bg-ivory/80 px-4 py-3 text-center text-xs text-cocoa md:text-left">
              {SITE_CONFIG.deliveryNote}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-center gap-1.5 border-t border-border-warm/80 pt-6 text-center text-xs text-cocoa">
          <p>© 2026 {SITE_CONFIG.brandTitle}. All rights reserved.</p>
          <p className="inline-flex items-center gap-1.5">
            Stitched with{" "}
            <span className="relative inline-block h-5 w-3.5 shrink-0">
              <Image
                src="/images/logo-flower.png"
                alt="Gul-e-Dhaga flower"
                fill
                sizes="16px"
                className="object-contain"
              />
            </span>{" "}
            & warm cotton yarn
          </p>
        </div>
      </div>
    </footer>
  );
}
