"use client";

import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";

const PHONE = "918287782334";
// US phone for calls (owner supplied, 23 Dec 2026). WhatsApp stays on the India number.
const CALL = "13312843670";
const CALL_LABEL = "+1 (331) 284-3670";
const EMAIL = "hello@scalewithads.us";
const WHATSAPP_URL = `https://wa.me/${PHONE}?text=Hi%2C%20I%20would%20like%20to%20learn%20more%20about%20ScaleWithAds`;

const tip =
  "absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-xl bg-stone-950 text-white font-mono text-[11px] font-extrabold whitespace-nowrap shadow-xl opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 pointer-events-none border border-stone-800";

/** Floating contact buttons on every page: call, email and WhatsApp. Clicks are tracked as call_click, email_click and whatsapp_click. */
export function WhatsAppButton() {
  const pop = (delay: number) => ({
    initial: { scale: 0, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    transition: { delay, type: "spring" as const, stiffness: 260, damping: 20 },
    whileHover: { scale: 1.1 },
    whileTap: { scale: 0.9 },
  });

  return (
    <div className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-[99] flex flex-col items-center gap-3">
      <motion.a
        {...pop(0.6)}
        href={`tel:+${CALL}`}
        aria-label={`Call ${CALL_LABEL}`}
        className="group relative flex items-center justify-center w-12 h-12 rounded-full bg-stone-950 text-white shadow-[0_10px_25px_rgba(0,0,0,0.3)] border-2 border-white/40 select-none"
      >
        <Phone className="w-5 h-5" />
        <span className={tip}>Call {CALL_LABEL}</span>
      </motion.a>

      <motion.a
        {...pop(0.7)}
        href={`mailto:${EMAIL}`}
        aria-label={`Email ${EMAIL}`}
        className="group relative flex items-center justify-center w-12 h-12 rounded-full bg-purple-700 text-white shadow-[0_10px_25px_rgba(147,51,234,0.4)] border-2 border-white/40 select-none"
      >
        <Mail className="w-5 h-5" />
        <span className={tip}>{EMAIL}</span>
      </motion.a>

      <motion.a
        {...pop(0.8)}
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        data-wa="floating"
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-tr from-emerald-600 to-green-500 text-white shadow-[0_10px_25px_rgba(37,211,102,0.4)] border-2 border-white/40 hover:shadow-[0_15px_35px_rgba(37,211,102,0.6)] transition-shadow select-none"
      >
        <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-30 pointer-events-none" />
        <svg className="w-8 h-8 fill-current relative z-10" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
        </svg>
        <span className={tip}>WhatsApp +91 82877 82334</span>
      </motion.a>
    </div>
  );
}
