"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Recycle, Leaf, Flower2, Globe } from "lucide-react"
import { useLang } from "./lang-context"

const features = [
  {
    icon: Recycle,
    titleFr: "Emballage Écologique",
    titleAr: "عبوات صديقة للبيئة",
    descFr: "Matériaux recyclables et biodégradables",
    descAr: "مواد قابلة لإعادة التدوير والتحلل البيولوجي"
  },
  {
    icon: Leaf,
    titleFr: "100% Naturel",
    titleAr: "100٪ طبيعي",
    descFr: "Sans produits chimiques de synthèse ni parabènes",
    descAr: "بدون مواد كيميائية صناعية أو بارابين"
  },
  {
    icon: Flower2,
    titleFr: "À Base de Plantes",
    titleAr: "نباتي المصدر",
    descFr: "Extraits botaniques et huiles essentielles",
    descAr: "مستخلصات نباتية وزيوت أساسية"
  },
  {
    icon: Globe,
    titleFr: "Approvisionnement Éthique",
    titleAr: "مصادر أخلاقية",
    descFr: "Ingrédients certifiés commerce équitable",
    descAr: "مكونات معتمدة للتجارة العادلة"
  }
]

export function FeatureSection() {
  const [isVideoVisible, setIsVideoVisible] = useState(false)
  const [headerVisible, setHeaderVisible] = useState(false)
  const videoSectionRef = useRef<HTMLDivElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const { t, isAr } = useLang()

  useEffect(() => {
    const videoObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
        setIsVideoVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    const headerObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHeaderVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (videoSectionRef.current) {
      videoObserver.observe(videoSectionRef.current)
    }

    if (headerRef.current) {
      headerObserver.observe(headerRef.current)
    }

    return () => {
      if (videoSectionRef.current) {
        videoObserver.unobserve(videoSectionRef.current)
      }
      if (headerRef.current) {
        headerObserver.unobserve(headerRef.current)
      }
    }
  }, [])

  return (
    <section id="notre-histoire" className="py-24 bg-background scroll-mt-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div 
          ref={videoSectionRef}
          className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start my-0 py-20"
        >
          {/* Redouan Anouach Photo */}
          <div 
            className={`relative aspect-[4/5] rounded-3xl overflow-hidden boty-shadow transition-all duration-700 ease-out ${isAr ? 'order-1 lg:order-2' : 'order-2 lg:order-1'} ${
              isVideoVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
          >
            <Image
              src="https://ik.imagekit.io/p8m8ubkzs/cosred/cosred-redouan-anouach.webp?updatedAt=1794246888842"
              alt={t("Redouan Anouach — Fondateur COSRED", "رضوان أنواش — المؤسس كوسريد")}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-top"
            />
          </div>

          {/* Content */}
          <div
            ref={headerRef}
            className={`transition-all duration-700 ease-out pt-2 ${isAr ? 'order-2 lg:order-1 text-right' : 'order-1 lg:order-2 text-left'} ${
              isVideoVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '100ms' }}
          >
            <h2 className={`text-5xl leading-tight text-foreground mb-8 md:text-7xl ${isAr ? 'font-cairo' : 'font-serif'} text-balance ${headerVisible ? 'animate-blur-in opacity-0' : 'opacity-0'}`} style={headerVisible ? { animationDelay: '0.4s', animationFillMode: 'forwards' } : {}}>
              {t("L'histoire de COSRED", "قصة كوسريد")}
            </h2>

            <div className={`space-y-6 ${isAr ? 'font-cairo' : ''} ${headerVisible ? 'animate-blur-in opacity-0' : 'opacity-0'}`} style={headerVisible ? { animationDelay: '0.6s', animationFillMode: 'forwards' } : {}}>
              <p className="text-xl text-muted-foreground leading-relaxed">
                {t("Tout a commencé avec une simple observation.", "كل شيء بدأ بملاحظة بسيطة.")}
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {isAr ? (
                  <>
                    لاحظ رضوان أنواش يوماً شخصاً يعاني من العديد من الحبوب والعيوب. أعطته هذه الحالة فكرة:{" "}
                    <span className="text-foreground font-medium">«خلق حل مصمم للاستجابة لهذه المشكلة.»</span>
                  </>
                ) : (
                  <>
                    Redouane Anouach a un jour remarqué une personne souffrant de nombreux boutons et imperfections. Cette situation lui a donné une idée :{" "}
                    <span className="text-foreground font-medium">créer une solution pensée pour répondre à ce problème.</span>
                  </>
                )}
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {isAr ? (
                  <>من هذه الفكرة ولدت <span className="text-foreground font-semibold">كوسريد</span>.</>
                ) : (
                  <>De cette idée est née <span className="text-foreground font-semibold">COSRED</span>.</>
                )}
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {t(
                  "Une marque créée avec une ambition simple : proposer des soins de qualité, inspirés de besoins réels et pensés pour prendre soin de la peau au quotidien.",
                  "علامة تجارية تم إنشاؤها بطموح بسيط: تقديم عناية جيدة، مستوحاة من احتياجات حقيقية ومصممة للاعتناء بالبشرة يومياً."
                )}
              </p>

              {/* Founder signature */}
              <div className={`pt-6 flex items-center gap-4 border-t border-border/50 ${isAr ? 'justify-end flex-row-reverse' : ''}`}>
                <div className={isAr ? 'text-right' : ''}>
                  <p className={`text-lg font-medium text-foreground ${isAr ? 'font-cairo' : ''}`}>
                    {t("Redouane Anouach", "رضوان أنواش")}
                  </p>
                  <p className={`text-base text-muted-foreground ${isAr ? 'font-cairo' : ''}`}>
                    {t("Fondateur, COSRED Maroc", "المؤسس، كوسريد المغرب")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
