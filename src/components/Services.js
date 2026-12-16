"use client";
import { useLang } from "./LangProvider";

const ITEMS = [1, 2, 3, 4, 5, 6]; // keys c1..c6 / d1..d6 in i18n/content.js

export default function Services() {
  const { t } = useLang();
  return (
    <section id="services">
      <div className="wrap">
        <h2>{t("sh")}</h2>
        <p className="lead">{t("sp")}</p>
        <div className="grid">
          {ITEMS.map((i) => (
            <div className="card" key={i}>
              <span className="dp" />
              <h3>{t(`c${i}`)}</h3>
              <p>{t(`d${i}`)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
