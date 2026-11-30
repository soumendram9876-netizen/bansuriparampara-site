// Bansuri Parampara – lesson loader
// Lesson 1 is free. Lessons 2–4 load only for students with an approved lessons payment.
import { sb } from "/members/bp.js";

const slug = location.pathname.split("/").filter(Boolean)[1];
const LOCKED = ["swaras-and-alankars", "raag-introduction", "taal-and-expression"];

let code = null;
if (LOCKED.includes(slug)) {
  try {
    const { data: { session } } = await sb.auth.getSession();
    if (session) {
      const { data } = await sb.from("lessons").select("body_html").eq("slug", "__bundle").maybeSingle();
      code = data?.body_html || null;
    }
  } catch (e) { console.warn("lesson access check failed", e); }
}

if (code) {
  code = code.split("https://www.bansuriparampara.in/assets/").join(location.origin + "/assets/");
  await import(URL.createObjectURL(new Blob([code], { type: "text/javascript" })));
} else {
  await import("/assets/main-lesson-pub.js");
}
