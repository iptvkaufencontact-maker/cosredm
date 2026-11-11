"use client"

import Image from "next/image"
import { useRef, useState, useEffect } from "react"
import { Sprout, Wind, Sparkles } from "lucide-react"
import { useLang } from "./lang-context"

interface HairCarePromoProps {
  onDiscoverClick: () => void
}

export function HairCarePromo({ onDiscoverClick }: HairCarePromoProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const { t, isAr } = useLang()

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.15 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const textTranslate = isAr ? "translate-x-10" : "-translate-x-10"
  const imgTranslate = isAr ? "-translate-x-10" : "translate-x-10"
  const textOrder = isAr ? "lg:order-2" : "lg:order-1"
  const imgOrder = isAr ? "lg:order-1" : "lg:order-2"
  const textAlign = isAr ? "text-right" : ""
  const arFont = isAr ? "font-cairo" : ""
  const rowReverse = isAr ? "flex-row-reverse font-cairo" : ""

  return (
    <section ref={ref} className="py-20 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          <div className={"transition-all duration-700 ease-out " + textOrder + " " + textAlign + " " + (visible ? "opacity-100 translate-x-0" : "opacity-0 " + textTranslate)}>
            <span className={"text-sm tracking-[0.3em] uppercase text-primary mb-4 block " + arFont}>
              {t("Gamme Capillaire", "مجموعة العناية بالشعر")}
            </span>
            <h2 className={"text-5xl md:text-6xl leading-tight text-foreground mb-6 text-balance " + (isAr ? "font-cairo" : "font-serif")}>
              {isAr ? (
                <>
                  <span>شعر قوي </span>
                  <span className="italic text-primary/80">ولامع</span>
                </>
              ) : (
                <>
                  Cheveux{" "}
                  <span className="italic text-primary/80">Forts & Brillants</span>
                </>
              )}
            </h2>
            <p className={"text-lg text-muted-foreground leading-relaxed mb-6 " + arFont}>
              {t(
                "Notre gamme capillaire complète — Shampo, Huile et Masque — agit en synergie pour stopper la chute, renforcer les racines et redonner éclat et vitalité à vos cheveux dès les premières semaines.",
                "مجموعتنا الكاملة للعناية بالشعر — شامبو، زيت و قناع — تعمل بتناغم لوقف التساقط، تقوية الجذور وإعادة اللمعان والحيوية لشعرك منذ الأسابيع الأولى."
              )}
            </p>

            <div className="space-y-4 mb-10">
              <div className={"flex items-center gap-3 " + rowReverse}>
                <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Sprout className="w-4 h-4 text-primary" />
                </div>
                <span className="text-foreground/80">
                  {t("Stoppe la chute dès les premières utilisations", "يوقف التساقط منذ الاستخدامات الأولى")}
                </span>
              </div>
              <div className={"flex items-center gap-3 " + rowReverse}>
                <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Wind className="w-4 h-4 text-primary" />
                </div>
                <span className="text-foreground/80">
                  {t("Stimule la pousse et renforce les racines", "يحفز النمو ويقوي الجذور")}
                </span>
              </div>
              <div className={"flex items-center gap-3 " + rowReverse}>
                <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-4 h-4 text-primary" />
                </div>
                <span className="text-foreground/80">
                  {t("Huile d'argan & romarin marocains 100% naturels", "زيت الأرغان و إكليل الجبل المغربي 100٪ طبيعي")}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onDiscoverClick}
              className={"inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full text-sm tracking-wide boty-transition boty-shadow hover:bg-primary/90 active:scale-95 " + arFont}
            >
              {t("Découvrir la gamme", "اكتشفي المجموعة")}
            </button>
          </div>

          <div
            className={"relative rounded-3xl overflow-hidden aspect-[4/5] boty-shadow transition-all duration-700 ease-out delay-200 " + imgOrder + " " + (visible ? "opacity-100 translate-x-0" : "opacity-0 " + imgTranslate)}
          >
            <Image
              src="https://ik.imagekit.io/7hhtukh2m/cosred%202/Gamme%20capillaire%20COSRED%20Maroc%20botanique_12_11zon.webp?updatedAt=1794434289811"
              alt={t("Gamme capillaire COSRED — Shampo, Huile & Masque", "مجموعة العناية بالشعر COSRED — شامبو، زيت و قناع")}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>

        </div>
      </div>
    </section>
  )
}
