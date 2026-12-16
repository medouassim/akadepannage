"use client";
import { useLang } from "./LangProvider";
import BeforeAfter from "./BeforeAfter";
import { photos, beforeAfter } from "../i18n/gallery";
import "./gallery.css";

export default function Gallery() {
  const { lang, t } = useLang();
  const i = lang === "es" ? 1 : 0;
  return (
    <section id="realisations" className="alt">
      <div className="wrap">
        <h2>{t("rh")}</h2>
        <div className="gal3">
          {photos.map((p) => (
            <figure key={p.src}>
              <img src={p.src} alt={p.cap[i]} loading="lazy" />
              <figcaption>{p.cap[i]}</figcaption>
            </figure>
          ))}
        </div>
        <div className="ba-wrap">
          <h3>{beforeAfter.title[i]}</h3>
          <p>{beforeAfter.caption[i]}</p>
          <BeforeAfter
            before={beforeAfter.before}
            after={beforeAfter.after}
            labelBefore={beforeAfter.labels[i][0]}
            labelAfter={beforeAfter.labels[i][1]}
            alt={beforeAfter.caption[i]}
          />
        </div>
      </div>
    </section>
  );
}
