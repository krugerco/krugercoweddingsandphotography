// Helpers shared by the Cloudflare Pages Functions in /functions/api.
export interface Env {
  RESEND_API_KEY?: string;          // secret — set in Cloudflare Pages → Settings → Variables
  INQUIRY_TO?: string;              // where inquiries go (default Lane's inbox)
  INQUIRY_FROM?: string;            // verified Resend sender, e.g. "Kruger Co. Weddings <hello@krugercoweddings.com>"
  MAIN_SITE?: string;               // default https://krugercoproductions.com
}

export const MAIN = (env: Env) => (env.MAIN_SITE || "https://krugercoproductions.com").replace(/\/$/, "");
export const TO = (env: Env) => env.INQUIRY_TO || "Lane@krugercoproductions.com";

export const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8" } });

export const esc = (v: unknown) => String(v ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
export const clean = (v: unknown, max = 2000) => String(v ?? "").trim().slice(0, max);
export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

export async function readBody(req: Request): Promise<Record<string, unknown> | null> {
  if (Number(req.headers.get("content-length") || 0) > 20000) return null;
  try { return (await req.json()) as Record<string, unknown>; } catch { return null; }
}

export async function sendEmail(env: Env, msg: { to: string; subject: string; html: string; replyTo?: string }) {
  if (!env.RESEND_API_KEY) return false;
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, "content-type": "application/json" },
    body: JSON.stringify({
      from: env.INQUIRY_FROM || "Kruger Co. Weddings <onboarding@resend.dev>",
      to: [msg.to], subject: msg.subject, html: msg.html, reply_to: msg.replyTo,
    }),
  });
  return r.ok;
}

export function table(rows: [string, unknown][]) {
  return `<table cellpadding="8" style="border-collapse:collapse;font:15px/1.5 Georgia,serif">${rows
    .filter(([, v]) => v !== undefined && v !== "")
    .map(([k, v]) => `<tr><td style="color:#8b877e;text-transform:uppercase;font:11px Arial;letter-spacing:.15em;vertical-align:top">${esc(k)}</td><td>${esc(v).replace(/\n/g, "<br>")}</td></tr>`)
    .join("")}</table>`;
}
