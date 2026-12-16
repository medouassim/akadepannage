import { site } from "../config";

export function buildWhatsAppLink({ lang, name, service, message }) {
  const es = lang === "es";
  const n = name.trim();
  const m = message.trim();
  const text =
    (es ? "Hola" : "Bonjour") +
    (n ? (es ? ", soy " : ", je suis ") + n : "") +
    ". " +
    (es ? "Necesito: " : "Besoin : ") +
    service +
    "." +
    (m ? " " + m : "");
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}
