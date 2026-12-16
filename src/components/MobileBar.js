"use client";
import { useLang } from "./LangProvider";
import { site } from "../config";

export default function MobileBar() {
  const { t } = useLang();
  return (
    <div className="bar">
      <a className="btn or" href={`tel:${site.phoneTel}`}>
        {t("call")}
      </a>
      <a className="btn ol" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">
        WhatsApp
      </a>
    </div>
  );
}
