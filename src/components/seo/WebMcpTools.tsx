"use client";

import { useEffect } from "react";
import FACTS from "@/lib/agent-facts.json";

/**
 * WebMCP: read-only tools for AI agents running in the visitor's browser.
 * Registered only when the browser exposes navigator.modelContext; does nothing otherwise.
 * Lead forms are exposed separately through the declarative toolname attributes on the form.
 */
type ToolResult = { content: { type: "text"; text: string }[] };
type Tool = {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  annotations?: Record<string, unknown>;
  execute: (input: Record<string, unknown>) => Promise<ToolResult>;
};
type ModelContext = {
  registerTool?: (tool: Tool) => unknown;
  unregisterTool?: (name: string) => unknown;
  provideContext?: (ctx: { tools: Tool[] }) => unknown;
};
type PageEntry = { path: string; url: string; title: string; description: string; markdown: string };

const text = (t: string): ToolResult => ({ content: [{ type: "text", text: t }] });
const READ_ONLY = { readOnlyHint: true };

let pagesCache: Promise<PageEntry[]> | null = null;
const loadPages = () => (pagesCache ??= fetch("/agent/pages.json").then((r) => r.json() as Promise<PageEntry[]>));

const normalizePath = (raw: unknown) => {
  let p = typeof raw === "string" ? raw.trim() : "/";
  try {
    p = new URL(p, window.location.origin).pathname;
  } catch {
    /* keep as is */
  }
  p = p.replace(/\.md$/, "").replace(/\/+$/, "");
  return p === "" || p === "/index" ? "/" : p;
};

const TOOLS: Tool[] = [
  {
    name: "get_business_info",
    description:
      "Facts about Scale With Ads: who it serves, services, pricing model, setup time, published campaign results and how to book a call.",
    inputSchema: { type: "object", properties: {} },
    annotations: READ_ONLY,
    execute: async () => text(JSON.stringify(FACTS, null, 2)),
  },
  {
    name: "list_pages",
    description: "List every public page on scalewithads.us with its URL, title and a one-line description.",
    inputSchema: { type: "object", properties: {} },
    annotations: READ_ONLY,
    execute: async () => {
      const pages = await loadPages();
      return text(pages.map((p) => `${p.url} | ${p.title} | ${p.description}`).join("\n"));
    },
  },
  {
    name: "read_page",
    description: "Read one scalewithads.us page as clean Markdown. Pass a path such as /law-firm-marketing or a full URL.",
    inputSchema: {
      type: "object",
      properties: { path: { type: "string", description: "Page path or URL, for example /truck-accident-leads" } },
      required: ["path"],
    },
    annotations: READ_ONLY,
    execute: async (input) => {
      const path = normalizePath(input.path);
      const page = (await loadPages()).find((p) => p.path === path);
      if (!page) return text(`No page at ${path}. Use list_pages to see the available pages.`);
      const res = await fetch(page.markdown);
      return text(await res.text());
    },
  },
  {
    name: "search_site",
    description: "Search scalewithads.us page titles and descriptions. Returns the best matching pages.",
    inputSchema: {
      type: "object",
      properties: { query: { type: "string", description: "Words to search for, for example truck accident leads" } },
      required: ["query"],
    },
    annotations: READ_ONLY,
    execute: async (input) => {
      const words = String(input.query ?? "").toLowerCase().split(/\W+/).filter((w) => w.length > 2);
      if (!words.length) return text("Give at least one search word.");
      const scored = (await loadPages())
        .map((p) => {
          const hay = `${p.title} ${p.description} ${p.path}`.toLowerCase();
          return { p, score: words.filter((w) => hay.includes(w)).length };
        })
        .filter((x) => x.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 8);
      if (!scored.length) return text("No matching pages. Use list_pages to browse everything.");
      return text(scored.map(({ p }) => `${p.url} | ${p.title} | ${p.description}`).join("\n"));
    },
  },
];

export function WebMcpTools() {
  useEffect(() => {
    const mc = (navigator as Navigator & { modelContext?: ModelContext }).modelContext;
    if (!mc) return;
    try {
      if (typeof mc.registerTool === "function") {
        for (const tool of TOOLS) mc.registerTool(tool);
        return () => {
          for (const tool of TOOLS) mc.unregisterTool?.(tool.name);
        };
      }
      mc.provideContext?.({ tools: TOOLS });
    } catch {
      /* an agent API we do not support: ignore */
    }
  }, []);
  return null;
}
