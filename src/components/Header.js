"use client";
import { useLang } from "./LangProvider";
import { site } from "../config";

export default function Header() {
  const { lang, setLang, t } = useLang();
  return (
    <header className="hd">
      <div className="wrap">
        <img className="logo" src="/logo/aka-logo-header.svg" alt={site.name} />
        <nav>
          <a href="#services">{t("n1")}</a>
          <a href="#realisations">{t("n2")}</a>
          <a href="#zone">{t("n3")}</a>
          <a href="#contact">{t("n4")}</a>
        </nav>
        <div className="lang">
          {["fr", "es"].map((l) => (
            <button key={l} aria-pressed={lang === l} onClick={() => setLang(l)}>
              {l.toUpperCase()}
            </button>
          ))}
        </div>
        <a className="btn or sm" href={`tel:${site.phoneTel}`}>
          {t("call")}
        </a>
      </div>
    </header>
  );
}
