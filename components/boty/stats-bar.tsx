"use client"

import { useEffect, useRef, useState } from "react"
import { useLang } from "./lang-context"

const stats = [
  {
    value: 100,
    suffix: "%",
    fr: { label: "Naturel", description: "Formule 100% naturelle et respectueuse de l'environnement." },
    ar: { label: "طبيعي", description: "تركيبة 100٪ طبيعية وصديقة للبيئة." },
  },
  {
    value: 98,
    suffix: "%",
    fr: { label: "Satisfaction", description: "Nos clients adorent les résultats visibles dès la première utilisation." },
    ar: { label: "رضا", description: "عملاؤنا يعشقون النتائج المرئية منذ الاستخدام الأول." },
  },
  {
    value: 75,
    suffix: "%",
    fr: { label: "Efficacité", description: "Des résultats prouvés pour la peau, les cheveux et le corps." },
    ar: { label: "فعالية", description: "نتائج مثبتة للبشرة، الشعر، والجسم." },
  },
]

function useCountUp(target: number, duration = 1200, start = false) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!start) return
    let startTime: number | null = null
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      setCount(Math.floor(progress * target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [target, duration, start])

  return count
}

function StatItem({ value, suffix, frLabel, frDesc, arLabel, arDesc, animate }: {
  value: number; suffix: string; frLabel: string; frDesc: string; arLabel: string; arDesc: string; animate: boolean
}) {
  const count = useCountUp(value, 1000, animate)
  const { isAr } = useLang()
  return (
    <div className="flex-1 min-w-0 px-6 py-6 flex flex-col gap-1 border-r border-border/30 last:border-r-0">
      <div className="flex items-baseline gap-1.5">
        <span className="text-5xl md:text-6xl font-black text-primary leading-none tabular-nums">
          {animate ? count : 0}{suffix}
        </span>
        <span className={`text-base md:text-lg font-bold text-foreground ${isAr ? 'font-cairo' : ''}`}>
          {isAr ? arLabel : frLabel}
        </span>
      </div>
      <p className={`text-sm text-muted-foreground leading-relaxed mt-1 ${isAr ? 'font-cairo' : ''}`}>
        {isAr ? arDesc : frDesc}
      </p>
    </div>
  )
}

export function StatsBar() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect() } },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} className="py-4 border-y border-border/30 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row divide-y sm:divide-y-0 divide-border/30">
          {stats.map((stat) => (
            <StatItem
              key={stat.fr.label}
              value={stat.value}
              suffix={stat.suffix}
              frLabel={stat.fr.label}
              frDesc={stat.fr.description}
              arLabel={stat.ar.label}
              arDesc={stat.ar.description}
              animate={visible}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
