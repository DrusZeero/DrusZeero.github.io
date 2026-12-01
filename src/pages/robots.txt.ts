import type { APIRoute } from "astro";
import { SITE } from "@consts";

const robotsTxt = `
User-agent: *
${SITE.NOINDEX ? "Disallow: /" : "Allow: /"}

Sitemap: ${new URL("sitemap-index.xml", import.meta.env.SITE).href}
`.trim();

export const GET: APIRoute = () => {
  return new Response(robotsTxt, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};