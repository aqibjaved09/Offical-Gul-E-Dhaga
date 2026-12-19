"use client";

import React, { useState } from "react";
import {
  Mail,
  MessageCircle,
  MapPin,
  ChevronDown,
  Clock,
} from "lucide-react";
import { InstagramIcon } from "@/components/Icons";
import { SITE_CONFIG, DEFAULT_WHATSAPP_MSG, buildWhatsAppLink } from "@/data/site";
import { Tilt3DCard } from "@/components/Tilt3DCard";

const FAQS = [
  {
    q: "How long do custom orders take?",
    a: "Standard custom orders dispatch in 5–8 working days, depending on the product design and quantity ordered.",
  },
  {
    q: "Can I choose my own yarn colors?",
    a: "Yes! Every design can be customized. Pick your favorite shades on the Custom Order page and send your selection directly on WhatsApp.",
  },
  {
    q: "Where do you deliver?",
    a: "We offer nationwide delivery across Pakistan in secure, gift-ready packaging.",
  },
  {
    q: "How is an order confirmed?",
    a: "Once we finalize your design, color palette, and delivery city on WhatsApp, we share payment confirmation details and begin crafting your piece.",
  },
];

export default function ContactPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="text-center max-w-2xl mx-auto">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border-warm bg-ivory px-4 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-blush-deep">
          Contact Us
        </span>
        <h1 className="mt-4 font-serif text-5xl font-semibold text-espresso sm:text-6xl">
          Let&apos;s Talk Crochet
        </h1>
        <p className="mt-3 text-sm text-cocoa sm:text-base">
          Reach out for custom crochet orders, gift collaborations, or bulk
          giveaway inquiries via WhatsApp, Instagram, or email.
        </p>
      </div>

      {/* Contact Cards */}
      <div className="mt-8 md:mt-12 grid grid-cols-1 gap-3 md:gap-6 md:grid-cols-3">
        <Tilt3DCard maxTilt={7} className="h-full">
          <a
            href={buildWhatsAppLink(DEFAULT_WHATSAPP_MSG)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-full flex-row items-center gap-4 md:flex-col md:items-start md:justify-between md:gap-0 rounded-2xl md:rounded-[28px] border border-border-warm bg-ivory p-4 md:p-7 shadow-warm-sm transition-colors hover:border-blush-deep"
          >
            <div className="flex flex-row items-center gap-3.5 md:flex-col md:items-start md:gap-0 min-w-0 flex-1">
              <span className="inline-flex h-10 w-10 md:h-12 md:w-12 shrink-0 items-center justify-center rounded-xl md:rounded-2xl bg-blush-soft text-blush-deep">
                <MessageCircle className="h-5 w-5 md:h-6 md:w-6" />
              </span>
              <div className="min-w-0">
                <h2 className="md:mt-5 font-serif text-xl md:text-3xl font-semibold text-espresso leading-tight">
                  WhatsApp
                </h2>
                <p className="mt-0.5 md:hidden truncate text-xs font-semibold text-blush-deep">
                  {SITE_CONFIG.whatsappDisplay}
                </p>
                <p className="hidden md:block mt-2 text-sm text-cocoa">
                  Fastest way to order, share reference photos, and confirm yarn
                  colors.
                </p>
              </div>
            </div>
            <span className="md:hidden shrink-0 text-sm font-semibold text-blush-deep">
              →
            </span>
            <p className="hidden md:block mt-6 text-sm font-semibold text-blush-deep">
              {SITE_CONFIG.whatsappDisplay} →
            </p>
          </a>
        </Tilt3DCard>

        <Tilt3DCard maxTilt={7} className="h-full">
          <a
            href={SITE_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-full flex-row items-center gap-4 md:flex-col md:items-start md:justify-between md:gap-0 rounded-2xl md:rounded-[28px] border border-border-warm bg-ivory p-4 md:p-7 shadow-warm-sm transition-colors hover:border-blush-deep"
          >
            <div className="flex flex-row items-center gap-3.5 md:flex-col md:items-start md:gap-0 min-w-0 flex-1">
              <span className="inline-flex h-10 w-10 md:h-12 md:w-12 shrink-0 items-center justify-center rounded-xl md:rounded-2xl bg-blush-soft text-blush-deep">
                <InstagramIcon className="h-5 w-5 md:h-6 md:w-6" />
              </span>
              <div className="min-w-0">
                <h2 className="md:mt-5 font-serif text-xl md:text-3xl font-semibold text-espresso leading-tight">
                  Instagram
                </h2>
                <p className="mt-0.5 md:hidden truncate text-xs font-semibold text-blush-deep">
                  {SITE_CONFIG.instagramHandle}
                </p>
                <p className="hidden md:block mt-2 text-sm text-cocoa">
                  See our latest handmade reels, behind-the-scenes crafting & new
                  drops.
                </p>
              </div>
            </div>
            <span className="md:hidden shrink-0 text-sm font-semibold text-blush-deep">
              →
            </span>
            <p className="hidden md:block mt-6 text-sm font-semibold text-blush-deep">
              {SITE_CONFIG.instagramHandle} →
            </p>
          </a>
        </Tilt3DCard>

        <Tilt3DCard maxTilt={7} className="h-full">
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="flex h-full flex-row items-center gap-4 md:flex-col md:items-start md:justify-between md:gap-0 rounded-2xl md:rounded-[28px] border border-border-warm bg-ivory p-4 md:p-7 shadow-warm-sm transition-colors hover:border-blush-deep"
          >
            <div className="flex flex-row items-center gap-3.5 md:flex-col md:items-start md:gap-0 min-w-0 flex-1">
              <span className="inline-flex h-10 w-10 md:h-12 md:w-12 shrink-0 items-center justify-center rounded-xl md:rounded-2xl bg-blush-soft text-blush-deep">
                <Mail className="h-5 w-5 md:h-6 md:w-6" />
              </span>
              <div className="min-w-0">
                <h2 className="md:mt-5 font-serif text-xl md:text-3xl font-semibold text-espresso leading-tight">
                  Email
                </h2>
                <p className="mt-0.5 md:hidden truncate text-xs font-semibold text-blush-deep">
                  {SITE_CONFIG.email}
                </p>
                <p className="hidden md:block mt-2 text-sm text-cocoa">
                  For bulk wedding giveaways, corporate gifting, and
                  collaborations.
                </p>
              </div>
            </div>
            <span className="md:hidden shrink-0 text-sm font-semibold text-blush-deep">
              →
            </span>
            <p className="hidden md:block mt-6 text-sm font-semibold text-blush-deep">
              {SITE_CONFIG.email} →
            </p>
          </a>
        </Tilt3DCard>
      </div>

      {/* Info Strip */}
      <div className="mt-6 md:mt-8 grid grid-cols-1 gap-3 md:gap-4 rounded-2xl md:rounded-[28px] border border-border-warm bg-sand/60 p-4 md:p-6 text-xs md:text-sm text-cocoa sm:grid-cols-2">
        <div className="flex flex-col items-center text-center gap-1.5 sm:flex-row sm:text-left sm:gap-3">
          <MapPin className="h-4 w-4 md:h-5 md:w-5 text-blush-deep shrink-0" />
          <span>
            <strong className="text-espresso">Shipping:</strong>{" "}
            {SITE_CONFIG.location}
          </span>
        </div>
        <div className="flex flex-col items-center text-center gap-1.5 sm:flex-row sm:text-left sm:gap-3">
          <Clock className="h-4 w-4 md:h-5 md:w-5 text-blush-deep shrink-0" />
          <span>
            <strong className="text-espresso">Turnaround:</strong>{" "}
            {SITE_CONFIG.deliveryNote}
          </span>
        </div>
      </div>

      {/* FAQ Accordion */}
      <div className="mt-16 max-w-3xl mx-auto">
        <h2 className="text-center font-serif text-4xl font-semibold text-espresso">
          Frequently Asked Questions
        </h2>
        <div className="mt-8 space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={faq.q}
                className="overflow-hidden rounded-2xl border border-border-warm bg-ivory shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-espresso sm:text-base"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-blush-deep transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-border-warm/60 px-5 py-4 text-sm leading-relaxed text-cocoa">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
