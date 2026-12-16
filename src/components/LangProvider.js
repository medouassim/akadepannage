"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { content } from "../i18n/content";

const LangContext = createContext(null);

export function LangProvider({ children }) {
  // Start in French on the server and on first render, then restore the saved choice (avoids hydration mismatch).
  const [lang, setLangState] = useState("fr");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("aka-l");
      if (saved === "es" || saved === "fr") setLangState(saved);
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (l) => {
    setLangState(l);
    try {
      localStorage.setItem("aka-l", l);
    } catch {}
  };

  const t = (key) => content[lang][key];

  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
