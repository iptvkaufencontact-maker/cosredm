"use client"

import Image from "next/image"
import { useRef, useState, useEffect } from "react"
import { useLang } from "./lang-context"

const transformationsData = [
  {
    id: 2,
    title1: { fr: "Joues", ar: "الخدود" },
    title2: { fr: "apaisées", ar: "مهدأة" },
    title3: { fr: "au teint unifié", ar: "إلى لون موحد" },
    image: "/images/cosred-avant-apres-joue-1080x1080.png",
    name: { fr: "Meryem – Marrakech", ar: "مريم – مراكش" },
    review: {
      fr: "Mes rougeurs ont disparu et mon teint est unifié. Un produit que je ne peux plus m'imaginer sans !",
      ar: "اختفت احمراراتي وأصبح لون بشرتي موحداً. منتج لا أستطيع الاستغناء عنه!"
    }
  },
  {
    id: 3,
    title1: { fr: "Taches", ar: "بقع" },
    title2: { fr: "effacées", ar: "ممحوة" },
    title3: { fr: "peau nette & fraîche", ar: "بشرة نقية وحيوية" },
    image: "/images/cosred-avant-apres-joue3-1080x1080.png",
    name: { fr: "Zineb – Casablanca", ar: "زينب – الدار البيضاء" },
    review: {
      fr: "Les taches sur mes joues ont fondu. Ma peau est beaucoup plus nette et fraîche qu'avant.",
      ar: "ذابت البقع على خدي. بشرتي أكثر نقاءً وإشراقاً مما كانت عليه من قبل."
    }
  },
  {
    id: 4,
    title1: { fr: "Front", ar: "الجبهة" },
    title2: { fr: "transformé", ar: "متحول" },
    title3: { fr: "résultats visibles", ar: "نتائج مرئية" },
    image: "/images/cosred-avant-apres-front2-1080x1080.png",
    name: { fr: "Salma – Fès", ar: "سلمى – فاس" },
    review: {
      fr: "Résultats visibles dès la première semaine. Mon front est lisse et éclatant. Je recommande vivement !",
      ar: "نتائج مرئية منذ الأسبوع الأول. جبهتي ناعمة ومشرقة. أوصي به بشدة!"
    }
  }
]

// Duplicate items for seamless infinite loop
const allItems = [...transformationsData, ...transformationsData, ...transformationsData]

export function Transformations() {
  const [isVisible, setIsVisible] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const { t, isAr } = useLang()

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true) },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-24 bg-white overflow-hidden relative">

      {/* Header */}
      <div className="text-center mb-14 px-6">
        <h2 className={`text-4xl md:text-5xl leading-tight text-foreground transition-all duration-700 ${isAr ? 'font-cairo' : 'font-serif'} ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          {t("Transformations Réelles avec ", "تحولات حقيقية مع ")}
          <span className={`italic text-primary ${isAr ? 'not-italic font-cairo font-bold' : ''}`}>
            {t("COSRED", "كوسريد")}
          </span>
        </h2>
      </div>

      {/* Infinite horizontal scroll strip */}
      <div
        className={`relative transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Left fade */}
        <div className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to right, white, transparent)' }} />
        {/* Right fade */}
        <div className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to left, white, transparent)' }} />

        {/* Scrolling track */}
        <div className="flex" style={{ overflow: 'hidden' }}>
          <div
            className="flex gap-5 shrink-0"
            style={{
              animation: `scrollLeft 22s linear infinite`,
              animationPlayState: isPaused ? 'paused' : 'running',
              direction: 'ltr', // always scroll LTR regardless of page direction
            }}
          >
            {allItems.map((item, index) => (
              <div
                key={`${item.id}-${index}`}
                className="shrink-0 w-64 sm:w-72 md:w-80"
              >
                {/* Image */}
                <div className="relative w-full pb-[100%] overflow-hidden rounded-2xl shadow-md mb-4 group">
                  <Image
                    src={item.image}
                    alt={t(item.title1.fr, item.title1.ar)}
                    fill
                    className="object-cover absolute inset-0 group-hover:scale-105 transition-transform duration-500"
                  />

                </div>

                {/* Name + review */}
                <div className={`px-1 ${isAr ? 'text-right font-cairo' : 'text-left'}`}>
                  <p className="text-xs font-bold text-foreground uppercase tracking-wider mb-1">
                    {t(item.name.fr, item.name.ar)}
                  </p>
                  <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                    {t(item.review.fr, item.review.ar)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scrollLeft {
          0%   { transform: translateX(0); }
          100% { transform: translateX(calc(-100% / 3)); }
        }
      `}</style>
    </section>
  )
}
