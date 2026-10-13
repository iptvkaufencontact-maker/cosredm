"use client"

import { useEffect, useRef, useState } from "react"
import { Star } from "lucide-react"
import { useLang } from "./lang-context"

const testimonials = [
  {
    id: 1,
    rating: 5,
    fr: {
      name: "Sarah M.",
      location: "Casablanca",
      text: "Ma peau n'a jamais été aussi douce et nourrie. Le Sérum Éclat est désormais un incontournable de ma routine matinale.",
      product: "Sérum Éclat"
    },
    ar: {
      name: "سارة م.",
      location: "نيويورك",
      text: "لم تكن بشرتي بهذه النعومة والتغذية من قبل. أصبح السيروم جزءاً أساسياً من روتيني اليومي.",
      product: "سيروم الإشراق"
    }
  },
  {
    id: 2,
    rating: 5,
    fr: {
      name: "Emma L.",
      location: "Rabat",
      text: "Enfin des soins vraiment naturels. Plus de produits chimiques agressifs. Ma peau sensible adore les produits COSRED.",
      product: "Nettoyant Doux"
    },
    ar: {
      name: "إيما ل.",
      location: "لوس أنجلوس",
      text: "أخيراً، منتجات عناية طبيعية بحق. وداعاً للمواد الكيميائية القاسية. منتجات كوسريد مثالية.",
      product: "منظف لطيف"
    }
  },
  {
    id: 3,
    rating: 5,
    fr: {
      name: "Jessica R.",
      location: "Marrakech",
      text: "La Crème Hydratante est absolument divine. Elle s'absorbe à merveille et garde ma peau hydratée toute la journée.",
      product: "Crème Hydratante"
    },
    ar: {
      name: "جيسيكا ر.",
      location: "شيكاغو",
      text: "كريم الترطيب رائع بكل معنى الكلمة. يمتص بجمالية ويحافظ على ترطيب بشرتي طوال اليوم.",
      product: "كريم الترطيب"
    }
  },
  {
    id: 4,
    rating: 5,
    fr: {
      name: "Maria K.",
      location: "Fès",
      text: "J'ai essayé d'innombrables sérums mais rien ne se compare à l'éclat que j'obtiens avec COSRED. Vraiment transformateur.",
      product: "Sérum Éclat"
    },
    ar: {
      name: "ماريا ك.",
      location: "ميامي",
      text: "لقد جربت الكثير من المنتجات ولكن لا شيء يقارن بالإشراقة التي تمنحني إياها كوسريد. نتائج مذهلة حقاً.",
      product: "سيروم التوهج"
    }
  },
  {
    id: 5,
    rating: 5,
    fr: {
      name: "Sophie T.",
      location: "Tanger",
      text: "L'emballage est magnifique et durable. Je me sens bien en choisissant des soins écologiques.",
      product: "Crème de Nuit"
    },
    ar: {
      name: "صوفي ت.",
      location: "سياتل",
      text: "التغليف جميل ومستدام. أشعر بالرضا لأنني أختار منتجات عناية صديقة للبيئة.",
      product: "كريم الليل"
    }
  },
  {
    id: 6,
    rating: 5,
    fr: {
      name: "Anna P.",
      location: "Agadir",
      text: "Ma peau à tendance acnéique s'est nettement améliorée depuis que j'utilise COSRED. Les ingrédients naturels font vraiment la différence.",
      product: "Nettoyant Doux"
    },
    ar: {
      name: "آنا ب.",
      location: "بوسطن",
      text: "تحسنت بشرتي المعرضة لحب الشباب كثيراً منذ أن بدأت باستخدام كوسريد. المكونات الطبيعية تصنع فرقاً حقيقياً.",
      product: "منظف لطيف"
    }
  },
  {
    id: 7,
    rating: 5,
    fr: {
      name: "Claire B.",
      location: "Meknès",
      text: "La texture de l'Huile Régénérante est parfaite. Elle s'absorbe rapidement et laisse ma peau éclatante.",
      product: "Huile Régénérante"
    },
    ar: {
      name: "كلير ب.",
      location: "أوستن",
      text: "ملمس زيت التجديد مثالي. يمتص بسرعة ويترك بشرتي متوهجة.",
      product: "زيت التجديد"
    }
  },
  {
    id: 8,
    rating: 5,
    fr: {
      name: "Lily W.",
      location: "Oujda",
      text: "J'adore le fait que COSRED soit cruelty-free et vegan. Des produits géniaux qui correspondent à mes valeurs.",
      product: "Crème Hydratante"
    },
    ar: {
      name: "ليلى و.",
      location: "بورتلاند",
      text: "أحب أن كوسريد خالية من القسوة على الحيوانات ونباتية. منتجات رائعة تتماشى مع قيمي.",
      product: "كريم الترطيب"
    }
  },
  {
    id: 9,
    rating: 5,
    fr: {
      name: "Rachel D.",
      location: "Kénitra",
      text: "Le parfum est si subtil et naturel. Pas de fragrances entêtantes, juste la pure bonté botanique.",
      product: "Sérum Éclat"
    },
    ar: {
      name: "راشيل د.",
      location: "دنفر",
      text: "الرائحة خفيفة وطبيعية جداً. لا روائح عطرية قوية، مجرد خير نباتي خالص.",
      product: "سيروم الإشراق"
    }
  }
]

const TestimonialCard = ({ testimonial }: { testimonial: typeof testimonials[0] }) => {
  const { isAr } = useLang()
  const data = isAr ? testimonial.ar : testimonial.fr
  return (
    <div className={`rounded-3xl p-6 bg-white mb-4 flex-shrink-0 ${isAr ? 'font-cairo text-right' : ''}`}
      style={{
        boxShadow: "rgba(14, 63, 126, 0.04) 0px 0px 0px 1px, rgba(42, 51, 69, 0.04) 0px 1px 1px -0.5px, rgba(42, 51, 70, 0.04) 0px 3px 3px -1.5px, rgba(42, 51, 70, 0.04) 0px 6px 6px -3px, rgba(14, 63, 126, 0.04) 0px 12px 12px -6px, rgba(14, 63, 126, 0.04) 0px 24px 24px -12px"
      }}
    >
      <div className={`flex mb-4 ${isAr ? 'justify-end' : 'justify-start'}`}>
        {[...Array(testimonial.rating)].map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
        ))}
      </div>

      <p className={`text-foreground/80 leading-relaxed mb-4 text-pretty font-medium text-xl font-serif tracking-wide ${isAr ? 'font-cairo' : ''}`}>
        &ldquo;{data.text}&rdquo;
      </p>

      <div className={`flex items-start ${isAr ? 'flex-row-reverse justify-between gap-2' : 'justify-between gap-2'}`}>
        <div className={isAr ? 'text-right' : ''}>
          <p className="text-foreground text-sm font-bold">{data.name}</p>
          <p className="text-xs text-muted-foreground">{data.location}</p>
        </div>
        <span className={`text-xs tracking-wide text-primary/70 bg-primary/5 px-2 py-1 rounded-full whitespace-nowrap ${isAr ? 'font-cairo' : ''}`}>
          {data.product}
        </span>
      </div>
    </div>
  )
}

export function Testimonials() {
  const { t, isAr } = useLang()
  const [headerVisible, setHeaderVisible] = useState(false)
  const headerRef = useRef<HTMLDivElement>(null)
  
  const column1 = [testimonials[0], testimonials[3], testimonials[6]]
  const column2 = [testimonials[1], testimonials[4], testimonials[7]]
  const column3 = [testimonials[2], testimonials[5], testimonials[8]]

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHeaderVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (headerRef.current) {
      observer.observe(headerRef.current)
    }

    return () => {
      if (headerRef.current) {
        observer.unobserve(headerRef.current)
      }
    }
  }, [])

  return (
    <section className="py-24 bg-background overflow-hidden pb-24 pt-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div ref={headerRef} className={`text-center mb-16 ${isAr ? 'font-cairo text-right' : ''}`}>
          <span className={`text-sm tracking-[0.3em] uppercase text-primary mb-4 block ${headerVisible ? 'animate-blur-in opacity-0' : 'opacity-0'} ${isAr ? 'font-cairo' : 'font-sans'}`} style={headerVisible ? { animationDelay: '0.2s', animationFillMode: 'forwards' } : {}}>
            {t("Témoignages", "كلمات لطيفة")}
          </span>
          <h2 className={`font-serif text-4xl leading-tight text-foreground text-balance md:text-7xl ${headerVisible ? 'animate-blur-in opacity-0' : 'opacity-0'} ${isAr ? 'font-cairo' : ''}`} style={headerVisible ? { animationDelay: '0.4s', animationFillMode: 'forwards' } : {}}>
            {t("Adoré par des milliers", "محبوب من الآلاف")}
          </h2>
        </div>

        <div className="relative">
          <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-background to-transparent z-10 pointer-events-none" />
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10 pointer-events-none" />
          
          <div className="md:hidden h-[600px]">
            <div className="relative overflow-hidden h-full">
              <div className="animate-scroll-down hover:animate-scroll-down-slow">
                {[...testimonials, ...testimonials].map((testimonial, index) => (
                  <TestimonialCard key={`mobile-${testimonial.id}-${index}`} testimonial={testimonial} />
                ))}
              </div>
            </div>
          </div>

          <div className="hidden md:grid md:grid-cols-3 gap-4 h-[600px]">
            <div className="relative overflow-hidden">
              <div className="animate-scroll-down hover:animate-scroll-down-slow">
                {[...column1, ...column1].map((testimonial, index) => (
                  <TestimonialCard key={`col1-${testimonial.id}-${index}`} testimonial={testimonial} />
                ))}
              </div>
            </div>

            <div className="relative overflow-hidden">
              <div className="animate-scroll-up hover:animate-scroll-up-slow">
                {[...column2, ...column2].map((testimonial, index) => (
                  <TestimonialCard key={`col2-${testimonial.id}-${index}`} testimonial={testimonial} />
                ))}
              </div>
            </div>

            <div className="relative overflow-hidden">
              <div className="animate-scroll-down hover:animate-scroll-down-slow">
                {[...column3, ...column3].map((testimonial, index) => (
                  <TestimonialCard key={`col3-${testimonial.id}-${index}`} testimonial={testimonial} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll-down {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(-50%);
          }
        }

        @keyframes scroll-up {
          0% {
            transform: translateY(-50%);
          }
          100% {
            transform: translateY(0);
          }
        }

        .animate-scroll-down {
          animation: scroll-down 30s linear infinite;
        }

        .animate-scroll-up {
          animation: scroll-up 30s linear infinite;
        }

        .animate-scroll-down-slow {
          animation: scroll-down 60s linear infinite;
        }

        .animate-scroll-up-slow {
          animation: scroll-up 60s linear infinite;
        }
      `}</style>
    </section>
  )
}
