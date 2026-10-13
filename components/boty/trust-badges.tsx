"use client"

import { useEffect, useRef, useState } from "react"
import { Leaf, Droplets, Sparkles, Flower2 } from "lucide-react"
import { useLang } from "./lang-context"

const badges = [
  {
    icon: Leaf,
    fr: { title: "Certifié Biologique", description: "100% d'ingrédients biologiques" },
    ar: { title: "شهادة عضوية", description: "مكونات عضوية 100٪" }
  },
  {
    icon: Droplets,
    fr: { title: "Extraits Naturels", description: "Formules botaniques pures" },
    ar: { title: "مستخلصات طبيعية", description: "تركيبات نباتية نقية" }
  },
  {
    icon: Sparkles,
    fr: { title: "Beauté Propre", description: "Sans produits chimiques toxiques" },
    ar: { title: "جمال نظيف", description: "بدون مواد كيميائية سامة" }
  },
  {
    icon: Flower2,
    fr: { title: "Formule Vegan", description: "Des soins à base de plantes" },
    ar: { title: "تركيبة نباتية", description: "عناية متكاملة بالطاقة النباتية" }
  }
]

export function TrustBadges() {
  const { isAr } = useLang()
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div 
          ref={sectionRef}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {badges.map((badge, index) => (
            <div
              key={badge.fr.title}
              className={`bg-background p-6 lg:p-8 text-center rounded-xl border border-stone-200 transition-all duration-700 ease-out border-none ${isAr ? 'font-cairo' : ''} ${
                isVisible 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <badge.icon className="text-primary mb-4 mx-auto size-12" strokeWidth={1} />
              <h3 className={`font-serif text-foreground mb-2 text-2xl ${isAr ? 'font-cairo' : ''}`}>
                {isAr ? badge.ar.title : badge.fr.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {isAr ? badge.ar.description : badge.fr.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
