export const dynamic = "force-static";
import type { MetadataRoute } from "next";
import { SITE_URL, SITEMAP_ROUTES } from "@/lib/seo";
import { POSTS } from "@/lib/blog";
import lastmod from "@/lib/lastmod.json";

export default function sitemap(): MetadataRoute.Sitemap {
  // Real last content change per page, generated from git history by scripts/gen-lastmod.mjs.
  const dates = lastmod as Record<string, string>;
  const newestPost = POSTS.map((p) => p.dateModified).sort().pop();
  const pages: MetadataRoute.Sitemap = SITEMAP_ROUTES.map(({ path, changeFrequency, priority }) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    lastModified: new Date(path === "/blog" && newestPost ? newestPost : dates[path] ?? "2026-11-30"),
    changeFrequency,
    priority,
  }));
  const posts: MetadataRoute.Sitemap = POSTS.map((p) => ({
    url: `${SITE_URL}/blog/${p.slug}`,
    lastModified: new Date(p.dateModified),
    changeFrequency: "monthly",
    priority: 0.7,
  }));
  return [...pages, ...posts];
}
