// /robots.txt, built from the site address so the sitemap line follows the domain.
import type { APIRoute } from "astro";

export const GET: APIRoute = ({ site }) => {
  const base = site!.toString().replace(/\/$/, "");
  const body = `# Kruger Co. Weddings & Portraits
# Search engines and AI answer engines are welcome to read the whole site.
User-agent: *
Allow: /

# AI search and assistants (listed so they know they're welcome)
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: GPTBot
User-agent: PerplexityBot
User-agent: Perplexity-User
User-agent: ClaudeBot
User-agent: Claude-User
User-agent: Claude-SearchBot
User-agent: Google-Extended
User-agent: Applebot-Extended
User-agent: Bingbot
Allow: /

Sitemap: ${base}/sitemap-index.xml
`;
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
};
