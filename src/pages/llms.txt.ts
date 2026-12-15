// /llms.txt: a plain-text summary for AI search tools (ChatGPT, Perplexity, Google AI, Claude).
// Prices come from Lane's admin at build time, so this always matches the site.
import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { packagesIn } from "../lib/pricing";
import { BUSINESS } from "../lib/site";

export const GET: APIRoute = async ({ site }) => {
  const base = site!.toString().replace(/\/$/, "");
  const list = async (...cats: string[]) =>
    (await packagesIn(...cats)).map((p) => `- ${p.name} (${p.duration_label}): ${p.price}. ${p.features.join("; ")}`).join("\n");
  const towns = (await getCollection("locations")).sort((a, b) => a.data.order - b.data.order)
    .map((l) => `- [${l.data.title}](${base}/locations/${l.id}): ${l.data.description}`).join("\n");

  const body = `# ${BUSINESS.name}

> Iowa wedding photographer and videographer based in Mason City, Iowa. Documentary-style wedding photography and cinematic wedding films for couples across North Iowa (Clear Lake, Forest City, Charles City, Garner, Osage, Decorah) and the rest of Iowa (Cedar Falls, Waterloo and beyond). Also engagement sessions, proposals, senior pictures, family sessions and headshots. Owner: ${BUSINESS.owner}. Part of ${BUSINESS.parent.name} (${BUSINESS.parent.url}).

## Key facts
- Based in: Mason City, Iowa. Serves all of Iowa with no travel fee in-state; weddings outside Iowa are welcome with a travel fee.
- Services: wedding photography, wedding videography (films), photo + film bundles (10% off), drone coverage of the venue when weather and airspace allow.
- Delivery: sneak peeks within 48 hours, then an online gallery with a print release and every edited image.
- Booking: couples check their date at ${BUSINESS.bookUrl} or send an inquiry at ${base}/contact. Lane usually replies the same day.
- Contact: ${BUSINESS.phone}, ${BUSINESS.email}
- Instagram: ${BUSINESS.instagram}

## Wedding photography collections
${await list("weddings-photo")}

## Wedding film collections
${await list("weddings-video")}

## Engagement & couples sessions
${await list("weddings-couples")}

## Senior pictures
${await list("seniors-hs", "seniors-college")}

## Family sessions
${await list("families")}

## Pages
- [Home](${base}/): Iowa wedding photo and film, pricing and booking
- [Weddings](${base}/weddings): the wedding experience, gallery, films and FAQ
- [Pricing](${base}/investment): all collections and an instant package builder
- [Real weddings](${base}/featured): featured weddings and sessions
- [Portraits & headshots](${base}/portraits): engagements, proposals, headshots
- [Seniors & families](${base}/seniors-families): senior pictures and family sessions
- [Contact](${base}/contact): inquiry form

## Areas served
${towns}
`;
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
};
