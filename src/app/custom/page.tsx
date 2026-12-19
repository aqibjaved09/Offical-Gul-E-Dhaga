"use client";

import React, { useState } from "react";
import { Palette, MessageCircle, Check, ChevronUp, ChevronDown } from "lucide-react";
import { COLOR_SWATCHES, SITE_CONFIG, buildWhatsAppLink } from "@/data/site";
import { Tilt3DCard } from "@/components/Tilt3DCard";

const ITEM_TYPES = [
  "Crochet Tulip Bouquet",
  "Handmade Tote / Shoulder Bag",
  "Potted Flower Keepsake",
  "Coaster Set",
  "Flower Keychains (Single / Bulk)",
  "Custom Idea (Send Photo)",
];

export default function CustomOrderPage() {
  const [itemType, setItemType] = useState(ITEM_TYPES[0]);
  const [selectedColors, setSelectedColors] = useState<string[]>([
    "Linen Cream",
    "Dusty Blush",
  ]);
  const [quantity, setQuantity] = useState(1);
  const [customerName, setCustomerName] = useState("");
  const [city, setCity] = useState("");
  const [neededDate, setNeededDate] = useState("");
  const [note, setNote] = useState("");

  const toggleColor = (name: string) => {
    setSelectedColors((prev) =>
      prev.includes(name)
        ? prev.length > 1
          ? prev.filter((c) => c !== name)
          : prev
        : [...prev, name]
    );
  };

  const whatsappMessage = [
    `Hello ${SITE_CONFIG.brandTitle}! I would like to place a custom crochet order:`,
    `• Item: ${itemType}`,
    `• Quantity / Stems: ${quantity}`,
    `• Yarn Colors: ${selectedColors.join(", ")}`,
    customerName ? `• Name: ${customerName}` : null,
    city ? `• City: ${city}` : null,
    neededDate ? `• Needed By: ${neededDate}` : null,
    note ? `• Notes / Gift Message: ${note}` : null,
    "Please confirm the final price and delivery timeline!",
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="text-center max-w-2xl mx-auto">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border-warm bg-ivory px-4 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-blush-deep">
          <Palette className="h-3.5 w-3.5" />
          Custom Order Studio
        </span>
        <h1 className="mt-4 font-serif text-5xl font-semibold text-espresso sm:text-6xl">
          Design Your Own Piece
        </h1>
        <p className="mt-3 text-sm text-cocoa sm:text-base">
          Select your preferred design and yarn shades, and we&apos;ll prepare a
          ready-to-send message straight to WhatsApp.
        </p>
      </div>

      <div className="mt-8 sm:mt-12 grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12">
        {/* Form */}
        <div className="lg:col-span-7 space-y-5 sm:space-y-6 rounded-3xl sm:rounded-[32px] border border-border-warm bg-ivory p-4 shadow-warm-sm sm:p-8">
          {/* Item Type */}
          <div>
            <label className="block text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-espresso text-center sm:text-left">
              1. What would you like?
            </label>
            <div className="mt-2.5 grid grid-cols-2 gap-2 sm:gap-2.5">
              {ITEM_TYPES.map((type) => {
                const active = itemType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setItemType(type)}
                    className={`rounded-xl sm:rounded-2xl border px-3 py-2 sm:px-4 sm:py-3 text-left text-xs sm:text-sm font-medium leading-snug transition-all ${
                      active
                        ? "border-espresso bg-espresso text-ivory shadow-sm"
                        : "border-border-warm bg-linen/60 text-espresso hover:bg-sand/70"
                    }`}
                  >
                    {type}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Color Swatches */}
          <div>
            <label className="block text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-espresso text-center sm:text-left">
              2. Choose Yarn Colors (select one or more)
            </label>
            <div className="mt-2.5 flex flex-wrap justify-center gap-2">
              {COLOR_SWATCHES.map((swatch) => {
                const active = selectedColors.includes(swatch.name);
                return (
                  <button
                    key={swatch.name}
                    type="button"
                    onClick={() => toggleColor(swatch.name)}
                    className={`inline-flex items-center gap-1.5 sm:gap-2 rounded-full border px-3 py-1.5 sm:px-3.5 sm:py-2 text-[11px] sm:text-xs font-medium transition-all ${
                      active
                        ? "border-espresso bg-espresso text-ivory"
                        : "border-border-warm bg-linen/70 text-espresso hover:border-blush-deep"
                    }`}
                  >
                    <span
                      className="relative flex h-3.5 w-3.5 sm:h-4 sm:w-4 items-center justify-center rounded-full border border-espresso/20"
                      style={{ backgroundColor: swatch.hex }}
                    >
                      {active && (
                        <Check className="h-2 w-2 sm:h-2.5 sm:w-2.5 text-espresso drop-shadow-sm" />
                      )}
                    </span>
                    {swatch.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Details */}
          <div className="grid grid-cols-1 gap-3.5 sm:gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-cocoa">
                Your Name
              </label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Enter your name"
                className="mt-1.5 w-full rounded-xl sm:rounded-2xl border border-border-warm bg-linen/60 px-3.5 py-2.5 sm:px-4 sm:py-3 text-sm text-espresso placeholder:text-cocoa/50 focus:border-blush-deep focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-cocoa">
                City
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="e.g. Lahore"
                className="mt-1.5 w-full rounded-xl sm:rounded-2xl border border-border-warm bg-linen/60 px-3.5 py-2.5 sm:px-4 sm:py-3 text-sm text-espresso placeholder:text-cocoa/50 focus:border-blush-deep focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-cocoa">
                Quantity / Stems
              </label>
              <div className="mt-1.5 flex items-center overflow-hidden rounded-xl sm:rounded-2xl border border-border-warm bg-linen/60 focus-within:border-blush-deep">
                <input
                  type="number"
                  min={1}
                  max={999}
                  value={quantity}
                  onChange={(e) =>
                    setQuantity(Math.max(1, Number(e.target.value) || 1))
                  }
                  className="w-full bg-transparent px-3.5 py-2.5 sm:px-4 sm:py-3 text-sm font-medium text-espresso focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                />
                <div className="flex flex-col border-l border-border-warm/80">
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((q) => Math.min(999, q + 1))}
                    className="flex h-5 sm:h-6 w-9 items-center justify-center text-espresso transition-colors hover:bg-sand/80"
                  >
                    <ChevronUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="flex h-5 sm:h-6 w-9 items-center justify-center border-t border-border-warm/80 text-espresso transition-colors hover:bg-sand/80"
                  >
                    <ChevronDown className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
            <div>
              <label className="block text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-cocoa">
                Needed By (Optional)
              </label>
              <input
                type="date"
                value={neededDate}
                onChange={(e) => setNeededDate(e.target.value)}
                className="mt-1.5 w-full rounded-xl sm:rounded-2xl border border-border-warm bg-linen/60 px-3.5 py-2.5 sm:px-4 sm:py-3 text-sm text-espresso focus:border-blush-deep focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-cocoa">
              Special Instructions / Gift Card Message
            </label>
            <textarea
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Any ribbon preference, gift note, or size detail..."
              className="mt-1.5 w-full rounded-xl sm:rounded-2xl border border-border-warm bg-linen/60 px-3.5 py-2.5 sm:px-4 sm:py-3 text-sm text-espresso placeholder:text-cocoa/50 focus:border-blush-deep focus:outline-none"
            />
          </div>
        </div>

        {/* Live 3D Order Summary Card */}
        <div className="lg:col-span-5">
          <Tilt3DCard
            maxTilt={6}
            className="sticky top-24 rounded-3xl sm:rounded-[32px] border border-border-warm bg-espresso p-5 text-linen shadow-warm-lg sm:p-8"
          >
            <div className="inline-flex items-center rounded-full bg-blush/20 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-blush">
              Live Order Summary
            </div>
            <h2 className="mt-4 font-serif text-3xl font-semibold text-linen">
              {itemType}
            </h2>

            <div className="mt-5 space-y-3 rounded-2xl border border-linen/15 bg-linen/5 p-4 text-sm">
              <div className="flex justify-between gap-2">
                <span className="text-linen/70">Quantity</span>
                <span className="font-medium text-linen">{quantity}</span>
              </div>
              <div className="flex flex-col gap-2 border-t border-linen/10 pt-3">
                <span className="text-linen/70">Selected Colors</span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedColors.map((name) => {
                    const swatch = COLOR_SWATCHES.find((s) => s.name === name);
                    return (
                      <span
                        key={name}
                        className="inline-flex items-center gap-1.5 rounded-full bg-linen/10 px-2.5 py-1 text-xs"
                      >
                        <span
                          className="h-2.5 w-2.5 rounded-full border border-linen/30"
                          style={{ backgroundColor: swatch?.hex }}
                        />
                        {name}
                      </span>
                    );
                  })}
                </div>
              </div>
              {city && (
                <div className="flex justify-between gap-2 border-t border-linen/10 pt-3">
                  <span className="text-linen/70">Delivery City</span>
                  <span className="font-medium text-linen">{city}</span>
                </div>
              )}
              {neededDate && (
                <div className="flex justify-between gap-2 border-t border-linen/10 pt-3">
                  <span className="text-linen/70">Target Date</span>
                  <span className="font-medium text-linen">{neededDate}</span>
                </div>
              )}
            </div>

            <a
              href={buildWhatsAppLink(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-blush px-6 py-4 text-sm font-semibold text-espresso shadow-sm transition-all hover:bg-ivory hover:-translate-y-0.5"
            >
              <MessageCircle className="h-4 w-4" />
              Send Custom Order on WhatsApp
            </a>
            <p className="mt-3 text-center text-[11px] text-linen/65">
              We&apos;ll reply with exact pricing, yarn photo preview & dispatch
              date.
            </p>
          </Tilt3DCard>
        </div>
      </div>
    </div>
  );
}
