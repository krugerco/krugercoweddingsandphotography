// Wedding package-builder submissions.
// 1) Forwarded to the main site's /api/quote-request, so they land in Lane's existing
//    Admin → Quote Requests inbox and trigger the email he already gets.
// 2) If that fails and Resend is configured, emailed directly as a backup, so no lead is lost.
import { MAIN, TO, clean, isEmail, json, readBody, sendEmail, table, type Env } from "../../functions-lib/shared";

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const b = await readBody(request);
  if (!b) return json({ error: "Invalid request." }, 400);
  if (clean(b.website)) return json({ ok: true }); // honeypot — quietly drop bots

  const email = clean(b.email, 200);
  if (!clean(b.name, 200) || !isEmail(email)) return json({ error: "Please add your name and a valid email." }, 400);

  const payload = {
    name: clean(b.name, 200), email, phone: clean(b.phone, 50), contact_pref: clean(b.contact_pref, 20),
    wedding_date: clean(b.wedding_date, 20), venue: clean(b.venue, 300), message: clean(b.message, 4000), website: "",
    services: Array.isArray(b.services) ? b.services.map(String).slice(0, 2) : [],
    hours: Number(b.hours) || 8,
    options: Array.isArray(b.options) ? b.options.map(Number).filter(Number.isFinite).slice(0, 40) : [],
    source: clean(b.source, 200) || "krugerco-weddings",
  };

  try {
    const r = await fetch(`${MAIN(env)}/api/quote-request`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-forwarded-for": request.headers.get("cf-connecting-ip") || "" },
      body: JSON.stringify(payload),
    });
    const d = await r.json().catch(() => ({}));
    if (r.ok) return json(d);
    if (r.status >= 400 && r.status < 500 && (d as any).error) return json(d, r.status);
  } catch { /* fall through to email backup */ }

  const sent = await sendEmail(env, {
    to: TO(env), replyTo: email,
    subject: `New wedding quote request — ${payload.name}${payload.wedding_date ? ` (${payload.wedding_date})` : ""}`,
    html: `<p>New quote request from the weddings site (main-site inbox was unreachable, so it came here instead).</p>${table([
      ["Name", payload.name], ["Email", email], ["Phone", payload.phone], ["Prefers", payload.contact_pref],
      ["Date", payload.wedding_date], ["Venue", payload.venue], ["Services", payload.services.join(" + ")],
      ["Hours", payload.hours], ["Option IDs", payload.options.join(", ")], ["Message", payload.message], ["Page", payload.source],
    ])}`,
  });
  return sent ? json({ ok: true }) : json({ error: "We couldn't send that just now. Please call or text 641-231-4804." }, 502);
};
