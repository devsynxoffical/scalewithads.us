export const site = {
  name: "Scale With Ads™",
  legalName: "Million Dollar Media",
  url: "https://scalewithads.com",
  bookCallUrl: "/contact",
  email: "hello@scalewithads.com",
  phone: "+1 (800) 555-0148",
  founded: 2013,
  location: {
    addressLocality: "Phoenix",
    addressRegion: "AZ",
    addressCountry: "US",
  },
  description:
    "Scale With Ads™ installs a done-for-you client acquisition system for businesses already generating $10K+/month: offer positioning, Meta Ads, short-form creatives, landing pages, CRM, AI follow-up and qualification. Double your revenue in 90 days, backed in writing.",
  socials: [
    { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61583993610114" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/scale-with-ads/" },
    { label: "Instagram", href: "https://www.instagram.com/scalewithads/" },
    { label: "YouTube", href: "https://www.youtube.com/@scalewithadsus" },
    { label: "Facebook Community", href: "https://www.facebook.com/groups/scalewithmetaads" },
  ],
} as const;

export const nav = [
  { label: "Systems", href: "/services" },
  { label: "Operators", href: "/#clients" },
  { label: "Shorts", href: "/#shorts" },
  { label: "Results", href: "/#results" },
  { label: "Media Library", href: "/media-library" },
] as const;

export const navCta = {
  label: "Book Free Strategy Call",
  href: site.bookCallUrl,
} as const;
