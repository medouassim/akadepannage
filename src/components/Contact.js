"use client";
import { useState } from "react";
import { useLang } from "./LangProvider";
import { site } from "../config";
import { buildWhatsAppLink } from "../lib/whatsapp";

const SERVICES = [1, 2, 3, 4, 5, 6];

export default function Contact() {
  const { lang, t } = useLang();
  const [name, setName] = useState("");
  const [service, setService] = useState(1);
  const [message, setMessage] = useState("");
  const link = buildWhatsAppLink({ lang, name, service: t(`c${service}`), message });

  return (
    <section id="contact" className="ct">
      <div className="wrap">
        <div>
          <h2>{t("th")}</h2>
          <p>{t("tp")}</p>
          <a className="tel" href={`tel:${site.phoneTel}`}>
            {site.phoneDisplay}
          </a>
        </div>
        <form onSubmit={(e) => e.preventDefault()}>
          <label>
            <span>{t("fn")}</span>
            <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
          </label>
          <label>
            <span>{t("ft")}</span>
            <select value={service} onChange={(e) => setService(Number(e.target.value))}>
              {SERVICES.map((i) => (
                <option key={i} value={i}>
                  {t(`c${i}`)}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>{t("fm")}</span>
            <textarea value={message} onChange={(e) => setMessage(e.target.value)} />
          </label>
          <a className="btn or" href={link} target="_blank" rel="noopener noreferrer" style={{ justifyContent: "center" }}>
            {t("send")}
          </a>
        </form>
      </div>
    </section>
  );
}
