"use client";
import { useLang } from "./LangProvider";

export default function Zone() {
  const { t } = useLang();
  return (
    <section id="zone">
      <div className="wrap zone">
        <div>
          <h2>{t("zh")}</h2>
          <p>{t("zp")}</p>
          <p>{t("zl")}</p>
        </div>
        <svg viewBox="0 0 320 320" role="img" aria-label="30 km">
          <circle cx="160" cy="160" r="150" fill="#1FA5A0" fillOpacity=".1" stroke="#1FA5A0" strokeWidth="2" />
          <circle cx="160" cy="160" r="100" fill="none" stroke="#1FA5A0" strokeOpacity=".5" strokeDasharray="4 6" strokeWidth="2" />
          <circle cx="160" cy="160" r="50" fill="none" stroke="#1FA5A0" strokeOpacity=".5" strokeDasharray="4 6" strokeWidth="2" />
          <g transform="translate(160,152) scale(.2)">
            <path d="M0,-112 C22,-70 72,-36 72,28 A72,72 0 0 1 -72,28 C-72,-36 -22,-70 0,-112 Z" fill="#0B3C6F" />
            <polyline points="-38,66 0,-20 38,66" fill="none" stroke="#fff" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <text x="160" y="208" textAnchor="middle" fontFamily="Poppins,sans-serif" fontSize="15" fontWeight="600" fill="var(--h)">
            Annemasse
          </text>
          <rect x="128" y="22" width="64" height="26" rx="13" fill="#FF7A1A" />
          <text x="160" y="40" textAnchor="middle" fontFamily="Poppins,sans-serif" fontSize="14" fontWeight="700" fill="#0B1622">
            30 km
          </text>
        </svg>
      </div>
    </section>
  );
}
