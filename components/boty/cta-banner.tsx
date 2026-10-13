"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Leaf, Flower2, Globe } from "lucide-react"
import { useLang } from "./lang-context"

export function CTABanner() {
  const [isVisible, setIsVisible] = useState(false)
  const bannerRef = useRef<HTMLDivElement>(null)
  const { t, isAr } = useLang()

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true) },
      { threshold: 0.1 }
    )
    if (bannerRef.current) observer.observe(bannerRef.current)
    return () => { if (bannerRef.current) observer.unobserve(bannerRef.current) }
  }, [])

  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div
          ref={bannerRef}
          className={`rounded-3xl p-12 md:p-16 flex flex-col justify-center relative overflow-hidden min-h-[400px] transition-all duration-700 ease-out ${
            isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        >
          <Image src="/images/bf965cf4-e728-4e72-ab1b-16b1cd8f1822.png" alt="Ingrédients naturels" fill className="object-cover" />
          
          <div className={`relative z-10 max-w-2xl ${isAr ? 'text-right' : 'text-left'}`}>
            <h3 className={`text-4xl md:text-5xl text-white mb-4 lg:text-5xl ${isAr ? 'font-cairo' : ''}`}>
              {t("100% Naturel", "100٪ طبيعي")}
            </h3>
            <h3 className={`text-3xl md:text-4xl lg:text-5xl text-white/70 mb-8 ${isAr ? 'font-cairo' : ''}`}>
              {t("100% Vous", "100٪ أنتِ")}
            </h3>
            <div className={`flex flex-col gap-4 ${isAr ? 'items-end' : 'items-start'}`}>
              {[
                { Icon: Leaf, fr: "Sans produits chimiques agressifs", ar: "بدون مواد كيميائية قاسية" },
                { Icon: Flower2, fr: "Bienfaits d'origine végétale", ar: "خيرات نباتية أصيلة" },
                { Icon: Globe, fr: "Approvisionnement éthique", ar: "مصادر بشكل أخلاقي" },
              ].map(({ Icon, fr, ar }) => (
                <div key={fr} className={`flex items-center gap-3 text-white/90 ${isAr ? 'flex-row-reverse font-cairo' : ''}`}>
                  <Icon className="w-5 h-5 flex-shrink-0" strokeWidth={1} />
                  <span className="text-base">{t(fr, ar)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
