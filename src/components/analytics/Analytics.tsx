"use client";

import Script from "next/script";
import { useEffect } from "react";

/**
 * GA4 + lead-intent events.
 *
 * GA4 property 568937958 (scalewithads.us), measurement ID G-BM6JX1VG9F (owner supplied 10 Dec 2026).
 * NEXT_PUBLIC_GA_ID overrides it if set.
 * Events are always pushed to window.dataLayer, so Google Tag Manager can use them too.
 *
 * Events (mark book_call_click and booking_calendar_interact as key events in GA4):
 * - book_call_click            click on any link to the booking page (/contact)
 * - whatsapp_click             click on a wa.me link
 * - email_click                click on the hello@scalewithads.us link
 * - call_click                 click on a tel: link (floating call button)
 * - booking_calendar_interact  visitor clicks into the Google booking calendar iframe
 */
const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-BM6JX1VG9F";

type DL = { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };

function track(event: string, params: Record<string, string>) {
  const w = window as unknown as DL;
  w.dataLayer = w.dataLayer || [];
  if (w.gtag) w.gtag("event", event, params);
  else w.dataLayer.push({ event, ...params });
}

export function Analytics() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      const params = {
        page_path: window.location.pathname,
        link_text: (a.textContent || a.getAttribute("aria-label") || "").trim().slice(0, 80),
        link_url: href,
      };
      if (/^\/contact(\b|[?#]|$)/.test(href) || /scalewithads\.us\/contact/.test(href)) track("book_call_click", params);
      else if (/wa\.me\//.test(href)) {
        const place = a.getAttribute("data-wa") || (a.closest("footer") ? "footer" : "link");
        track("whatsapp_click", { ...params, button_location: place });
        // Private click counter on our own server (api/wa.php), independent of GA4 and ad blockers.
        try {
          navigator.sendBeacon?.("/api/wa", new Blob([JSON.stringify({ page: params.page_path, place })], { type: "application/json" }));
        } catch {}
      }
      else if (/^mailto:/.test(href)) track("email_click", params);
      else if (/^tel:/.test(href)) track("call_click", params);
    };

    // Clicking into a cross-origin iframe blurs the window and focuses the iframe.
    let sent = false;
    const onBlur = () => {
      const el = document.activeElement;
      if (!sent && el instanceof HTMLIFrameElement && /calendar\.google\.com/.test(el.src)) {
        sent = true;
        track("booking_calendar_interact", { page_path: window.location.pathname });
      }
    };

    document.addEventListener("click", onClick, true);
    window.addEventListener("blur", onBlur);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("blur", onBlur);
    };
  }, []);

  if (!GA_ID) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
    </>
  );
}
