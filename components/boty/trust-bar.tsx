"use client"

import { Truck, ShieldCheck, Headphones, Users } from "lucide-react"
import { useLang } from "./lang-context"

export function TrustBar() {
  const { t, isAr } = useLang()

  const items = [
    { icon: Truck, fr: "Livraison rapide et suivi", ar: "توصيل سريع مع التتبع" },
    { icon: ShieldCheck, fr: "Paiement 100% sécurisé", ar: "دفع آمن 100٪" },
    { icon: Headphones, fr: "Service client 7j/7", ar: "خدمة العملاء 7 أيام/7" },
    { icon: Users, fr: "Clients Satisfaits", ar: "عملاء راضون" },
  ]

  return (
    <section className="py-10 border-t border-border/30 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {items.map((item) => (
            <div key={item.fr} className="flex flex-col items-center gap-4 text-center group">
              <div className="w-20 h-20 rounded-full border-2 border-primary/30 flex items-center justify-center group-hover:border-primary group-hover:bg-primary/5 boty-transition">
                <item.icon className="w-8 h-8 text-primary/60 group-hover:text-primary boty-transition" strokeWidth={1.5} />
              </div>
              <span className={`text-sm text-foreground/70 font-medium leading-snug max-w-[130px] ${isAr ? 'font-cairo' : ''}`}>
                {t(item.fr, item.ar)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
