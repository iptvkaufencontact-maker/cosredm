"use client"

import React from "react"

import { useState } from "react"
import { ArrowRight, Check } from "lucide-react"
import { useLang } from "./lang-context"

export function Newsletter() {
  const { t, isAr } = useLang()
  const [email, setEmail] = useState("")
  const [isSubscribed, setIsSubscribed] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setIsSubscribed(true)
      setEmail("")
    }
  }

  return (
    <section className="py-24 bg-primary">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className={`max-w-2xl mx-auto text-center ${isAr ? 'font-cairo text-right' : ''}`}>
          <h2 className={`font-serif text-4xl leading-tight text-primary-foreground mb-4 text-balance md:text-7xl ${isAr ? 'font-cairo' : ''}`}>
            {t("Rejoignez le rituel", "انضمي للروتين")}
          </h2>
          <p className={`text-lg text-primary-foreground/80 mb-10 ${isAr ? 'font-cairo' : ''}`}>
            {t("Inscrivez-vous pour des offres exclusives, des conseils beauté et un accès anticipé aux nouveaux produits.", "اشتركي للحصول على عروض حصرية، ونصائح للعناية والجمال، والوصول المبكر للمنتجات الجديدة.")}
          </p>

          {isSubscribed ? (
            <div className={`inline-flex items-center gap-3 bg-primary-foreground/10 backdrop-blur-sm rounded-full px-8 py-4 ${isAr ? 'flex-row-reverse' : ''}`}>
              <Check className="w-5 h-5 text-primary-foreground" />
              <span className={`text-primary-foreground ${isAr ? 'font-cairo' : ''}`}>
                {t("Bienvenue dans la famille COSRED !", "أهلاً بكِ في عائلة كوسريد!")}
              </span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className={`flex flex-col sm:flex-row gap-4 max-w-md mx-auto ${isAr ? 'sm:flex-row-reverse' : ''}`}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t("Entrez votre e-mail", "أدخلي بريدك الإلكتروني")}
                className={`flex-1 bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-full px-6 py-4 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:border-primary-foreground/40 boty-transition ${isAr ? 'font-cairo text-right' : ''}`}
                required
              />
              <button
                type="submit"
                className={`group inline-flex items-center justify-center gap-2 bg-primary-foreground text-primary px-8 py-4 rounded-full text-sm tracking-wide boty-transition hover:bg-primary-foreground/90 ${isAr ? 'font-cairo flex-row-reverse' : ''}`}
              >
                {t("S'inscrire", "اشتركي")}
                <ArrowRight className={`w-4 h-4 boty-transition ${isAr ? 'group-hover:-translate-x-1 rotate-180' : 'group-hover:translate-x-1'}`} />
              </button>
            </form>
          )}

          <p className={`text-sm text-primary-foreground/60 mt-6 ${isAr ? 'font-cairo' : ''}`}>
            {t("Désabonnez-vous à tout moment. Nous respectons votre boîte mail.", "إلغاء الاشتراك في أي وقت. نحترم خصوصيتك.")}
          </p>
        </div>
      </div>
    </section>
  )
}
