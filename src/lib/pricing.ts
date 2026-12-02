// Prices live in Lane's admin on krugercoproductions.com (Admin → Packages / Quote Builder).
// We read them at build time so both sites always agree; the saved JSON is only a fallback
// for offline builds. Re-deploy (or a scheduled rebuild) picks up price changes.
import optionsFallback from "../data/quote-options.fallback.json";
import packagesFallback from "../data/packages.fallback.json";

const API = "https://krugercoproductions.com/api";

export type Pkg = {
  id: number; category: string; name: string; duration_label: string; price: string;
  features: string[]; featured: number; cta_label: string; cta_url: string; sort_order: number;
};
export type QuoteOption = {
  id: number; kind: "service" | "deliverable" | "addon"; service: "photo" | "video" | "any";
  name: string; description: string; price: number; hourly: number; default_on: number;
  sort_order: number; active: number; example_url: string; on_request: number;
};
export type QuoteConfig = { options: QuoteOption[]; settings: Record<string, string> };

async function getJson<T>(path: string, fallback: T): Promise<T> {
  try {
    const r = await fetch(`${API}/${path}`, { signal: AbortSignal.timeout(8000) });
    if (!r.ok) throw new Error(String(r.status));
    return (await r.json()) as T;
  } catch {
    return fallback;
  }
}

let pk: Promise<Pkg[]> | undefined;
let qo: Promise<QuoteConfig> | undefined;
export const getPackages = () => (pk ??= getJson<Pkg[]>("packages", packagesFallback as Pkg[]));
export const getQuoteOptions = () => (qo ??= getJson<QuoteConfig>("quote-options", optionsFallback as QuoteConfig));

export async function packagesIn(...cats: string[]) {
  const all = await getPackages();
  return all.filter((p) => cats.includes(p.category)).sort((a, b) => a.sort_order - b.sort_order);
}
