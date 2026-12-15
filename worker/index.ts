// Cloudflare Worker entry for Kruger Co. Weddings & Portraits.
// Serves the built Astro site from ./dist and runs the three form/price
// endpoints that used to be Cloudflare Pages Functions (/functions/api).
// On the *.workers.dev preview address every response carries a noindex
// header, so search engines don't list the preview before the real domain.
import { onRequestPost as inquiry } from "../functions/api/inquiry";
import { onRequestPost as quoteRequest } from "../functions/api/quote-request";
import { onRequestGet as quoteOptions } from "../functions/api/quote-options";
import type { Env as FnEnv } from "../functions-lib/shared";

interface Env extends FnEnv {
  ASSETS: Fetcher;
}

type Handler = (ctx: any) => Response | Promise<Response>;

const ROUTES: Record<string, Record<string, Handler>> = {
  "/api/inquiry": { POST: inquiry as Handler },
  "/api/quote-request": { POST: quoteRequest as Handler },
  "/api/quote-options": { GET: quoteOptions as Handler },
};

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    const route = ROUTES[url.pathname.replace(/\/+$/, "")];
    let res: Response;
    if (route) {
      const handler = route[request.method === "HEAD" ? "GET" : request.method];
      res = handler
        ? await handler({ request, env, params: {}, data: {}, waitUntil: ctx.waitUntil.bind(ctx) })
        : new Response("Method not allowed", { status: 405, headers: { allow: Object.keys(route).join(", ") } });
    } else {
      res = await env.ASSETS.fetch(request);
    }
    if (url.hostname.endsWith(".workers.dev")) {
      res = new Response(res.body, res);
      res.headers.set("x-robots-tag", "noindex, nofollow");
    }
    return res;
  },
};
