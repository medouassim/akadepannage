"use client";
import { useLang } from "./LangProvider";

export default function Footer() {
  const { t } = useLang();
  return (
    <footer>
      <div className="wrap">
        <span>{t("ft2")}</span>
        <span>{t("cr")}</span>
      </div>
    </footer>
  );
}
