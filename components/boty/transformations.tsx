"use client"

import Image from "next/image"
import { useRef, useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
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

export function Transformations() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const { t, isAr } = useLang()

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      if (scrollContainerRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current

        if (scrollWidth > clientWidth) {
          if (scrollLeft + clientWidth >= scrollWidth - 10) {
            scrollContainerRef.current.scrollTo({ left: 0, behavior: "smooth" })
          } else {
            scrollContainerRef.current.scrollTo({ left: scrollLeft + clientWidth, behavior: "smooth" })
          }
        }
      }
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <section ref={sectionRef} className="py-24 bg-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-0 md:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16 md:mb-24 px-6 md:px-0">
          <h2 className={`text-4xl md:text-5xl leading-tight text-foreground transition-all duration-700 ${isAr ? 'font-cairo' : 'font-serif'} ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            {t("Transformations Réelles avec ", "تحولات حقيقية مع ")}
            <span className={`italic text-primary ${isAr ? 'not-italic font-cairo font-bold' : ''}`}>
              {t("COSRED", "كوسريد")}
            </span>
          </h2>
        </div>

        {/* Content Wrapper for relative positioning */}
        <div className="relative max-w-6xl mx-auto">
          {/* Navigation Arrows – mobile carousel only */}
          <div className={`absolute ${isAr ? '-right-4 lg:-right-12' : '-left-4 lg:-left-12'} top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-primary/10 text-primary flex md:hidden items-center justify-center cursor-pointer hover:bg-primary hover:text-white transition-colors z-10`}>
            {isAr ? <ChevronRight className="w-6 h-6" /> : <ChevronLeft className="w-6 h-6" />}
          </div>
          <div className={`absolute ${isAr ? '-left-4 lg:-left-12' : '-right-4 lg:-right-12'} top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-primary/10 text-primary flex md:hidden items-center justify-center cursor-pointer hover:bg-primary hover:text-white transition-colors z-10`}>
            {isAr ? <ChevronLeft className="w-6 h-6" /> : <ChevronRight className="w-6 h-6" />}
          </div>

          {/* Grid / Mobile Carousel */}
          <div
            ref={scrollContainerRef}
            className={`flex md:grid md:grid-cols-2 gap-0 md:gap-8 overflow-x-auto snap-x snap-mandatory md:snap-none [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
          >
            {transformationsData.map((item) => (
              <div key={item.id} className={`min-w-full md:min-w-0 snap-center flex flex-col items-center ${isAr ? 'text-right' : 'text-center'} px-6 md:px-0 flex-shrink-0`}>

                {/* Image with Title Overlay */}
                <div className="w-full relative mb-8 max-w-sm mx-auto">
                  <div className="relative w-full pb-[100%] overflow-hidden rounded-sm shadow-sm">
                    <Image
                      src={item.image}
                      alt={t(item.title1.fr, item.title1.ar)}
                      fill
                      className="object-cover absolute inset-0"
                    />
                    <div className={`absolute ${isAr ? 'right-4 text-right' : 'left-4 text-left'} bottom-4 bg-gradient-to-t from-black/70 to-transparent p-4 rounded`}>
                      <p className={`text-lg md:text-xl font-bold text-white ${isAr ? 'font-cairo' : 'font-serif'}`}>
                        {t(item.title1.fr, item.title1.ar)} <span className="text-primary">{t(item.title2.fr, item.title2.ar)}</span>
                      </p>
                      <p className={`text-sm md:text-base text-white/90 ${isAr ? 'font-cairo' : ''}`}>
                        {t(item.title3.fr, item.title3.ar)}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Review */}
                <div className={`px-4 w-full ${isAr ? 'text-right' : ''}`}>
                  <h4 className={`font-bold text-foreground text-sm md:text-base mb-4 uppercase tracking-wider ${isAr ? 'font-cairo normal-case tracking-normal' : ''}`}>
                    {t(item.name.fr, item.name.ar)}
                  </h4>
                  <p className={`text-muted-foreground text-sm md:text-base leading-relaxed ${isAr ? 'font-cairo' : ''}`}>
                    {t(item.review.fr, item.review.ar)}
                  </p>
                </div>

              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
