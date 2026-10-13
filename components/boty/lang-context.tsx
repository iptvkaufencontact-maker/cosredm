"use client"

import { createContext, useContext, useState, ReactNode } from "react"

type Lang = "fr" | "ar"

interface LangContextType {
  lang: Lang
  setLang: (l: Lang) => void
  t: (fr: string, ar: string) => string
  isAr: boolean
}

const LangContext = createContext<LangContextType>({
  lang: "fr",
  setLang: () => {},
  t: (fr) => fr,
  isAr: false,
})

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("fr")
  const isAr = lang === "ar"
  const t = (fr: string, ar: string) => (isAr ? ar : fr)
  return (
    <LangContext.Provider value={{ lang, setLang, t, isAr }}>
      {children}
    </LangContext.Provider>
  )
}

export function useLang() {
  return useContext(LangContext)
}
