"use client";

import React from "react";
import { WhatsAppIcon } from "./Icons";
import { DEFAULT_WHATSAPP_MSG, buildWhatsAppLink } from "@/data/site";

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppLink(DEFAULT_WHATSAPP_MSG)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="btn-whatsapp-vibe fixed bottom-5 right-5 z-40 group flex items-center gap-2 rounded-full bg-[#25D366] px-3.5 py-3 text-white shadow-warm-lg transition-all duration-300 hover:bg-[#1ebe5d] hover:scale-105 sm:px-4"
    >
      <WhatsAppIcon className="h-6 w-6 shrink-0" />
      <span className="hidden sm:inline text-sm font-semibold pr-0.5">
        WhatsApp Order
      </span>
    </a>
  );
}
