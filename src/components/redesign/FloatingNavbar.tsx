"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Menu, X, ChevronDown, Crown, BookOpen, Zap, Crosshair, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type SubLink = { label: string; href: string; icon?: LucideIcon; desc?: string };
type SubGroup = { title: string; links: SubLink[] };

/** Services menu, grouped. Rendered in the page HTML (hidden until opened) so every link is crawlable. */
const SERVICE_GROUPS: SubGroup[] = [
  {
    title: "Marketing",
    links: [
      { label: "All Law Firm Pages", href: "/law-firms" },
      { label: "Law Firm Marketing", href: "/law-firm-marketing" },
      { label: "Law Firm Digital Marketing", href: "/law-firm-digital-marketing" },
      { label: "Law Firm Advertising", href: "/law-firm-advertising" },
      { label: "Personal Injury Lawyer Marketing", href: "/personal-injury-marketing" },
      { label: "Facebook Ads for Lawyers", href: "/facebook-ads-for-lawyers" },
      { label: "Google Ads for Lawyers", href: "/google-ads-for-lawyers" },
      { label: "Legal Intake", href: "/legal-intake" },
      { label: "Tracking & Attribution", href: "/tracking-and-attribution" },
    ],
  },
  {
    title: "Case Leads",
    links: [
      { label: "Legal Lead Generation", href: "/legal-lead-generation" },
      { label: "PI Lead Generation", href: "/personal-injury-lead-generation" },
      { label: "Exclusive MVA Leads", href: "/exclusive-mva-leads" },
      { label: "Car Accident Leads", href: "/car-accident-leads" },
      { label: "Truck Accident Leads", href: "/truck-accident-leads" },
      { label: "Motorcycle Accident Leads", href: "/motorcycle-accident-leads" },
      { label: "Slip and Fall Leads", href: "/slip-and-fall-leads" },
      { label: "Workers Comp Leads", href: "/workers-comp-leads" },
      { label: "Mass Tort Leads", href: "/mass-tort-leads" },
    ],
  },
  {
    title: "Guides & Tools",
    links: [
      { label: "Cost Per Case Calculator", href: "/cost-per-signed-case-calculator" },
      { label: "Facebook vs Google Ads", href: "/facebook-ads-vs-google-ads-for-lawyers" },
      { label: "Pay Per Lead for Attorneys", href: "/pay-per-lead-for-attorneys" },
      { label: "PI Lead Companies Compared", href: "/best-personal-injury-lead-generation-companies" },
      { label: "Lead Pilot DFY", href: "/lead-pilot" },
      { label: "All Services", href: "/services" },
    ],
  },
];

export function FloatingNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();
  // Close menus after a short delay, so the pointer can cross the gap between a pill and its menu.
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };
  const openMenu = (label: string) => {
    cancelClose();
    setActiveDropdown(label);
  };
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setActiveDropdown(null), 250);
  };
  const closeNow = () => {
    cancelClose();
    setActiveDropdown(null);
  };
  useEffect(() => cancelClose, []);

  const navItems: {
    label: string;
    href: string;
    rotate: number;
    hasArcTop?: boolean;
    hasArcBottom?: boolean;
    dropdown?: SubLink[];
    groups?: SubGroup[];
  }[] = [
    { label: "Home", href: "/", rotate: 0 },
    { label: "Shorts & Videos", href: "/media-library", rotate: -5, hasArcTop: true },
    { label: "Results", href: "/work", rotate: 0 },
    {
      label: "Mastermind",
      href: "/private-mastermind",
      rotate: -4,
      hasArcBottom: true,
      dropdown: [
        { label: "Private Mastermind", href: "/private-mastermind", icon: Crown, desc: "Private 1:1 Advisory & Media Systems" },
        { label: "$847K LTO Funnel", href: "/low-ticket-funnel-case-study", icon: BookOpen, desc: "$847K Meta Ads Funnel Case Study" },
        { label: "Paid Pilot Trial", href: "/paid-pilot", icon: Zap, desc: "Guaranteed Revenue Paid Trial" },
        { label: "PI Facebook Ads Mastermind", href: "/private-mastermind/personal-injury-facebook-ads", icon: Crosshair, desc: "Sniper Method: hidden Facebook audiences for PI cases" },
      ],
    },
    { label: "Services", href: "/services", rotate: 3, groups: SERVICE_GROUPS },
  ];

  return (
    <header className="fixed top-4 inset-x-0 z-50 flex justify-center px-4 pointer-events-none">
      <motion.div
        initial={{ y: -40, opacity: 0, scale: 0.95, filter: "blur(6px)" }}
        animate={{ y: 0, opacity: 1, scale: 1, filter: "blur(0px)" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
        className="pointer-events-auto w-full max-w-5xl bg-white border-2 border-stone-950 shadow-2xl rounded-full px-6 py-2 flex items-center justify-between transition-all"
      >
        {/* Brand Logo */}
        <Link href="/" className="flex items-center group pl-1">
          <img
            src="/icon-logo/mainlogoswa.png"
            alt="ScaleWithAds"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = "/icon-logo/mainlogo.jpeg";
            }}
            className="h-12 sm:h-14 md:h-16 w-auto object-contain transition-transform group-hover:scale-105"
          />
        </Link>

        {/* Desktop Playful Tilted Nav Pills */}
        <nav className="hidden md:flex items-center gap-2">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));

            return (
              <div
                key={item.label}
                className={item.groups ? "static" : "relative"}
                onMouseEnter={() => ((item.dropdown || item.groups) ? openMenu(item.label) : closeNow())}
                onMouseLeave={scheduleClose}
                onKeyDown={(e) => e.key === "Escape" && closeNow()}
                onClick={closeNow}
                onFocus={() => (item.dropdown || item.groups) && openMenu(item.label)}
                onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node | null) && setActiveDropdown(null)}
              >
                {/* Arc Top accent */}
                {item.hasArcTop && !isActive && (
                  <svg
                    className="absolute -top-2 left-1.5 w-8 h-3 text-purple-400 pointer-events-none"
                    viewBox="0 0 40 12"
                    fill="none"
                  >
                    <path d="M 4 10 Q 20 1 36 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                )}

                {/* Arc Bottom accent */}
                {item.hasArcBottom && !isActive && (
                  <svg
                    className="absolute -bottom-2 left-2 w-8 h-3 text-purple-400 pointer-events-none"
                    viewBox="0 0 40 12"
                    fill="none"
                  >
                    <path d="M 4 2 Q 20 11 36 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                )}

                <motion.div
                  animate={{
                    rotate: isActive ? 0 : item.rotate,
                    scale: isActive ? 1.05 : 1,
                  }}
                  whileHover={{ rotate: 0, scale: 1.1, zIndex: 30 }}
                  transition={{ type: "spring", stiffness: 400, damping: 22 }}
                >
                  <Link
                    href={item.href}
                    className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border-2 text-xs font-extrabold tracking-tight transition-colors ${isActive
                        ? "bg-[#A855F7] text-white border-stone-950 shadow-md"
                        : "bg-white text-stone-900 border-purple-300 hover:border-stone-950 hover:bg-purple-50"
                      }`}
                  >
                    {isActive && <span className="font-mono text-[10px]">°o</span>}
                    <span>{item.label}</span>
                    {(item.dropdown || item.groups) && <ChevronDown className="w-3 h-3 text-stone-500" />}
                  </Link>
                </motion.div>

                {/* Dropdown Menu Popup: always in the HTML, shown on hover or focus */}
                {item.dropdown && (
                  <div
                    className={`absolute top-full left-0 pt-2 z-50 transition-all duration-150 ${
                      activeDropdown === item.label ? "opacity-100 visible translate-y-0" : "opacity-0 invisible translate-y-2 pointer-events-none"
                    }`}
                  >
                    <div className="w-64 bg-white rounded-2xl border-2 border-stone-950 shadow-2xl p-2.5 overflow-hidden">
                      {item.dropdown.map((sub) => {
                        const SubIcon = sub.icon;
                        return (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-purple-50 transition-colors group"
                          >
                            {SubIcon && (
                              <div className="w-7 h-7 shrink-0 rounded-lg bg-purple-100 border border-purple-200 flex items-center justify-center text-purple-700 group-hover:bg-purple-700 group-hover:text-white transition-colors">
                                <SubIcon className="w-4 h-4" />
                              </div>
                            )}
                            <div>
                              <p className="text-xs font-extrabold text-stone-950 group-hover:text-purple-700 transition-colors font-hero">
                                {sub.label}
                              </p>
                              {sub.desc && <p className="text-[10px] text-stone-500 font-medium leading-tight">{sub.desc}</p>}
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Services mega menu: grouped columns under the whole bar */}
                {item.groups && (
                  <div
                    className={`absolute top-full left-1/2 -translate-x-1/2 pt-3 z-50 w-[min(760px,calc(100vw-2rem))] transition-all duration-150 ${
                      activeDropdown === item.label ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
                    }`}
                  >
                    <div className="bg-white rounded-3xl border-2 border-stone-950 shadow-2xl p-6 grid grid-cols-3 gap-6">
                      {item.groups.map((g) => (
                        <div key={g.title}>
                          <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-purple-700 mb-3">{g.title}</p>
                          <ul className="space-y-1">
                            {g.links.map((l) => (
                              <li key={l.href}>
                                <Link
                                  href={l.href}
                                  className="block rounded-lg px-2 py-1.5 -mx-2 text-xs font-bold text-stone-800 hover:bg-purple-50 hover:text-purple-700 transition-colors"
                                >
                                  {l.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Action Button */}
        <div className="hidden md:flex items-center gap-2 pr-1">
          <Link
            href="/contact"
            className="flex items-center gap-2 px-5 py-2 text-xs font-black uppercase tracking-wider text-purple-950 bg-[#EAE0FF] hover:bg-purple-900 hover:text-white border-2 border-stone-950 transition-all rounded-full shadow-md active:scale-95"
          >
            <span>Book Call</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex md:hidden items-center pr-1">
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="p-2 text-stone-900 hover:text-purple-600 transition-colors"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.div>

      {/* Mobile Drawer Menu */}
      {mobileOpen && (
        <div className="pointer-events-auto fixed inset-0 top-20 bg-stone-950/80 backdrop-blur-md z-40 md:hidden flex justify-center p-4">
          <div className="w-full max-w-sm max-h-full overflow-y-auto bg-white rounded-3xl border-2 border-stone-950 p-6 shadow-2xl flex flex-col justify-between">
            <div className="flex flex-col gap-3">
              {navItems.map((item) => {
                const subs = item.groups ? item.groups.flatMap((g) => g.links) : item.dropdown;
                const open = mobileSection === item.label;
                return (
                  <div key={item.label}>
                    <div className="flex items-stretch gap-2">
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex-1 px-4 py-3 rounded-2xl bg-stone-100 border border-stone-200 text-stone-950 font-extrabold text-sm flex items-center justify-between"
                      >
                        <span>{item.label}</span>
                        <ArrowRight className="w-4 h-4 text-stone-400" />
                      </Link>
                      {subs && (
                        <button
                          type="button"
                          onClick={() => setMobileSection(open ? null : item.label)}
                          aria-expanded={open}
                          aria-label={`${open ? "Hide" : "Show"} ${item.label} pages`}
                          className="px-3 rounded-2xl bg-stone-100 border border-stone-200 text-stone-700"
                        >
                          <ChevronDown className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`} />
                        </button>
                      )}
                    </div>

                    {subs && open && (
                      <div className="pl-4 mt-1 space-y-1">
                        {subs.map((sub) => (
                          <Link
                            key={sub.href + sub.label}
                            href={sub.href}
                            onClick={() => setMobileOpen(false)}
                            className="block px-3 py-2 text-xs font-bold text-purple-700 hover:underline"
                          >
                            → {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-6 pt-4 border-t border-stone-200">
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="w-full py-3.5 rounded-2xl bg-purple-700 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg"
              >
                <span>Book Your Strategy Call</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
