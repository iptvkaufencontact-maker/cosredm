"use client"

import Image from "next/image"
import { useRef, useState, useEffect } from "react"
import { ShieldCheck, Droplets, Zap } from "lucide-react"
import { useLang } from "./lang-context"

interface AntiAcnePromoProps {
  onDiscoverClick: () => void
}

export function AntiAcnePromo({ onDiscoverClick }: AntiAcnePromoProps) {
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

  const imgTranslate = isAr ? "translate-x-10" : "-translate-x-10"
  const textTranslate = isAr ? "-translate-x-10" : "translate-x-10"
  const imgOrder = isAr ? "lg:order-2" : "lg:order-1"
  const textOrder = isAr ? "lg:order-1" : "lg:order-2"
  const textAlign = isAr ? "text-right" : ""
  const arFont = isAr ? "font-cairo" : ""
  const rowReverse = isAr ? "flex-row-reverse font-cairo" : ""

  return (
    <section ref={ref} className="py-20 bg-card overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          <div
            className={"relative rounded-3xl overflow-hidden aspect-[4/5] boty-shadow transition-all duration-700 ease-out order-2 " + imgOrder + " " + (visible ? "opacity-100 translate-x-0" : "opacity-0 " + imgTranslate)}
          >
            <Image
              src="https://ik.imagekit.io/p8m8ubkzs/cosred/cosred-creme-anti-acne-botanique.webp?updatedAt=1794246889378"
              alt={t("Crème Anti-Acné COSRED — Soin botanique", "كريم مكافحة حب الشباب COSRED — عناية نباتية")}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className={"transition-all duration-700 ease-out order-1 " + textOrder + " " + textAlign + " " + (visible ? "opacity-100 translate-x-0" : "opacity-0 " + textTranslate)}>
            <span className={"text-sm tracking-[0.3em] uppercase text-primary mb-4 block " + arFont}>
              {t("Soin Ciblé", "عناية موجهة")}
            </span>
            <h2 className={"text-5xl md:text-6xl leading-tight text-foreground mb-6 text-balance " + (isAr ? "font-cairo" : "font-serif")}>
              {isAr ? (
                <>
                  <span>وداعاً لل</span>
                  <span className="italic text-primary/80">عيوب</span>
                </>
              ) : (
                <>
                  Fini les{" "}
                  <span className="italic text-primary/80">Imperfections</span>
                </>
              )}
            </h2>
            <p className={"text-lg text-muted-foreground leading-relaxed mb-6 " + arFont}>
              {t(
                "Notre Crème Anti-Acné purifiante cible les boutons et les imperfections dès la première application. Une formule botanique douce, efficace, sans agresser la peau.",
                "كريمنا المنقي لمكافحة حب الشباب يستهدف الحبوب والعيوب منذ أول استخدام. تركيبة نباتية لطيفة وفعالة دون تهيج البشرة."
              )}
            </p>

            <div className="space-y-4 mb-10">
              <div className={"flex items-center gap-3 " + rowReverse}>
                <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <ShieldCheck className="w-4 h-4 text-primary" />
                </div>
                <span className="text-foreground/80">
                  {t("Réduit les boutons visiblement en 48h", "يقلل من الحبوب بشكل واضح خلال 48 ساعة")}
                </span>
              </div>
              <div className={"flex items-center gap-3 " + rowReverse}>
                <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Droplets className="w-4 h-4 text-primary" />
                </div>
                <span className="text-foreground/80">
                  {t("Hydrate sans obstruer les pores", "يرطب دون انسداد المسام")}
                </span>
              </div>
              <div className={"flex items-center gap-3 " + rowReverse}>
                <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Zap className="w-4 h-4 text-primary" />
                </div>
                <span className="text-foreground/80">
                  {t("Extrait de sauge & acide salicylique naturel", "مستخلص الميرمية وحمض الساليسيليك الطبيعي")}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onDiscoverClick}
              className={"inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full text-sm tracking-wide boty-transition boty-shadow hover:bg-primary/90 active:scale-95 " + arFont}
            >
              {t("Découvrir le soin", "اكتشفي المنتج")}
            </button>
          </div>

        </div>
      </div>
    </section>
  )
}
