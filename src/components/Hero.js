"use client";
import { useLang } from "./LangProvider";
import { site } from "../config";

export default function Hero() {
  const { t } = useLang();
  return (
    <section className="hero">
      {/* Water-drop shape used to crop the hero photo (normalized to the element box) */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <clipPath id="drop" clipPathUnits="objectBoundingBox">
            <path d="M0.5,0 C0.653,0.198 1,0.358 1,0.660 A0.5,0.3396 0 0 1 0,0.660 C0,0.358 0.347,0.198 0.5,0 Z" />
          </clipPath>
        </defs>
      </svg>
      <div className="wrap">
        <div>
          <h1>{t("h1")}</h1>
          <h2 className="hh">{t("hh")}</h2>
          <p className="sub">{t("sub")}</p>
          <div className="cta">
            <a className="btn or" href={`tel:${site.phoneTel}`}>
              <span>
                {t("call")} · {site.phoneDisplay}
              </span>
            </a>
            <a className="btn ol" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">
              {t("wa")}
            </a>
          </div>
          <div className="facts">
            <span>{t("f1")}</span>
            <span>{t("f2")}</span>
            <span>{t("f3")}</span>
          </div>
        </div>
        <div className="dropf">
          <i />
          <img src="/images/hero-bathroom.jpg" alt="" />
        </div>
      </div>
    </section>
  );
}
