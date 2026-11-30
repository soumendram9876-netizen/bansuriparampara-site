// Bansuri Parampara – shared member-area helpers
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

export const sb = createClient(
  "https://oshrndxlpeqrlpooutak.supabase.co",
  "sb_publishable_uBThga3vVu-MGEFnR4u7BA_-93nS9oV"
);

export const UPI_ID = "mishphar@oksbi";
export const UPI_NAME = "Bansuri Parampara";

export const $ = (s, r = document) => r.querySelector(s);
export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
export const inr = (n) => "₹" + Number(n).toLocaleString("en-IN");
export const fmtDate = (d) => (d ? new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "Lifetime");

export function upiLink(amount, note) {
  const p = new URLSearchParams({ pa: UPI_ID, pn: UPI_NAME, am: String(amount), cu: "INR", tn: note.slice(0, 40) });
  return "upi://pay?" + p.toString();
}

export function toast(msg, bad = false) {
  let t = $("#toast");
  if (!t) { t = document.createElement("div"); t.id = "toast"; document.body.appendChild(t); }
  t.textContent = msg; t.className = bad ? "show bad" : "show";
  clearTimeout(t._h); t._h = setTimeout(() => (t.className = ""), 4500);
}
