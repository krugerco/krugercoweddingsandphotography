// Live quote-builder prices, proxied from Lane's admin on the main site (cached 5 minutes at the edge).
import { MAIN, type Env } from "../../functions-lib/shared";

export const onRequestGet: PagesFunction<Env> = async ({ env }) => {
  const r = await fetch(`${MAIN(env)}/api/quote-options`, { cf: { cacheTtl: 300, cacheEverything: true } } as RequestInit);
  return new Response(r.body, {
    status: r.status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "public, max-age=300" },
  });
};
