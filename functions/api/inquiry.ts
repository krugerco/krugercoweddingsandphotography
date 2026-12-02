// General inquiries (weddings, engagements, seniors, families) → email to Lane via Resend,
// plus a short confirmation to the client. Falls back to the main site's quote inbox if Resend isn't set up yet.
import { MAIN, TO, clean, esc, isEmail, json, readBody, sendEmail, table, type Env } from "../../functions-lib/shared";

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const b = await readBody(request);
  if (!b) return json({ error: "Invalid request." }, 400);
  if (clean(b.website)) return json({ ok: true });

  const f = {
    name: clean(b.name, 200), email: clean(b.email, 200), phone: clean(b.phone, 50), type: clean(b.session_type, 60),
    date: clean(b.date, 20), venue: clean(b.venue, 300), budget: clean(b.budget, 60), heard: clean(b.heard, 60),
    message: clean(b.message, 5000), source: clean(b.source, 200),
  };
  if (!f.name || !isEmail(f.email)) return json({ error: "Please add your name and a valid email." }, 400);
  if (!f.message) return json({ error: "Please tell us a little about what you're planning." }, 400);

  const sent = await sendEmail(env, {
    to: TO(env), replyTo: f.email,
    subject: `New ${f.type || "website"} inquiry — ${f.name}${f.date ? ` (${f.date})` : ""}`,
    html: `<p>New inquiry from the weddings &amp; portraits site.</p>${table([
      ["Name", f.name], ["Email", f.email], ["Phone", f.phone], ["Interested in", f.type], ["Date", f.date],
      ["Venue / town", f.venue], ["Budget", f.budget], ["Found us via", f.heard], ["Message", f.message], ["Page", f.source],
    ])}`,
  });

  if (sent) {
    await sendEmail(env, {
      to: f.email, replyTo: TO(env),
      subject: "Thanks for reaching out — Kruger Co.",
      html: `<div style="font:16px/1.6 Georgia,serif;color:#2a2a28"><p>Hi ${esc(f.name.split(/[ &]/)[0])},</p><p>Thank you for your note! I've got it and will get back to you soon, usually the same day.</p><p>If you'd like to grab your date right away, you can check availability here: <a href="https://unscriptedphotographers.com/b/cNA2dXOZ1hfXWV">booking portal</a>.</p><p>Talk soon,<br>Lane<br>Kruger Co. · 641-231-4804</p></div>`,
    }).catch(() => {});
    return json({ ok: true });
  }

  // No email service configured yet: hand it to the main site's quote inbox so it still reaches Lane.
  try {
    const r = await fetch(`${MAIN(env)}/api/quote-request`, {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({
        name: f.name, email: f.email, phone: f.phone, contact_pref: "email", wedding_date: f.date, venue: f.venue, website: "",
        message: `[${f.type} inquiry via weddings site] ${f.message}${f.budget ? `\nBudget: ${f.budget}` : ""}${f.heard ? `\nFound us via: ${f.heard}` : ""}`,
        services: f.type === "Wedding film" ? ["video"] : ["photo"], hours: 4, options: [], source: f.source || "krugerco-weddings",
      }),
    });
    if (r.ok) return json({ ok: true });
  } catch { /* ignore */ }
  return json({ error: "We couldn't send that just now. Please call or text 641-231-4804." }, 502);
};
