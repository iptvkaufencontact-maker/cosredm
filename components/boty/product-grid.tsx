"use client"

import { useState, useEffect, useRef, useImperativeHandle, forwardRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { ShoppingBag } from "lucide-react"
import { useCart } from "./cart-context"
import { useLang } from "./lang-context"
import { motion } from "motion/react"

type Category = "all" | "pack" | "hair-care" | "soins-peau" | "deodorants"

const products = [
  // Packs
  {
    id: "cosred-pack-complet",
    fr: { name: "Pack Anti-Chute Complet + Sérum Nutrition Cadeau", description: "Shampo + Huile + Masque + Sérum Nutrition Cheveux (3 en 1)", badge: "Promo" },
    ar: { name: "باقة مكافحة التساقط الكاملة + سيروم تغذية الشعر هدية", description: "شامبو + زيت + قناع + سيروم تغذية الشعر (3 في 1)", badge: "عرض" },
    price: 290,
    originalPrice: null,
    image: "https://ik.imagekit.io/p8m8ubkzs/new%20cosred/Gamme%20capillaire%20COsRED%20Maroc%20au%20naturel.png",
    category: "pack" as Category
  },
  {
    id: "cosred-deodorants-sage-duo",
    fr: { name: "Déodorant Sage Duo", description: "Duo déodorant naturel à la sauge", badge: "Promo" },
    ar: { name: "ثنائي مزيل العرق بالمريمية", description: "ثنائي مزيل عرق طبيعي بالمريمية", badge: "عرض" },
    price: 350,
    originalPrice: null,
    image: "https://ik.imagekit.io/7hhtukh2m/cosred%202/cosred-deodorants-sage-duo-1080_8_11zon.webp?updatedAt=1794434291016",
    category: "pack" as Category
  },
  {
    id: "cosred-pack-ouverture-peau",
    fr: { name: "Pack Ouverture de Peau", description: "Kit complet d'ouverture de peau", badge: "Promo" },
    ar: { name: "باقة تفتيح البشرة", description: "طقم كامل لتفتيح البشرة", badge: "عرض" },
    price: 280,
    originalPrice: 350,
    image: "https://ik.imagekit.io/p8m8ubkzs/new%20cosred/pack%20lbechra_14_11zon.webp",
    category: "soins-peau" as Category
  },
  // Masques
  {
    id: "cosred-masque",
    fr: { name: "Masque Capillaire", description: "Soin profond et réparation", badge: "Nouveau" },
    ar: { name: "قناع للشعر", description: "عناية عميقة وإصلاح", badge: "جديد" },
    price: 180,
    originalPrice: null,
    image: "https://ik.imagekit.io/7hhtukh2m/cosred%202/prd%203%20mask_16_11zon.webp?updatedAt=1794434291486",
    category: "hair-care" as Category
  },
  // Shampos
  {
    id: "cosred-shampo",
    fr: { name: "Shampo Anti-Chute", description: "Nettoie en douceur et fortifie", badge: "Nouveau" },
    ar: { name: "شامبو مضاد للتساقط", description: "ينظف بلطف ويقوي", badge: "جديد" },
    price: 180,
    originalPrice: null,
    image: "https://ik.imagekit.io/7hhtukh2m/cosred%202/prd%202%20champo_15_11zon.webp?updatedAt=1794434289003",
    category: "hair-care" as Category
  },
  // Oils
  {
    id: "cosred-huile-anti-chute",
    fr: { name: "HUILE Anti-Chute", description: "Hydratante, Fortifiante, Nourrissante", badge: "Nouveau" },
    ar: { name: "زيت مضاد للتساقط", description: "مرطب، مقوٍ، مغذي", badge: "جديد" },
    price: 180,
    originalPrice: null,
    image: "https://ik.imagekit.io/7hhtukh2m/cosred%202/imag%20prd%201_17_11zon.webp?updatedAt=1794434289120",
    category: "hair-care" as Category
  },
  // Anti Acne
  {
    id: "cosred-anti-acne",
    fr: { name: "Soin Anti-Acné", description: "Traitement ciblé et efficace", badge: "Nouveau" },
    ar: { name: "كريم مكافحة حب الشباب", description: "علاج موجه وفعال", badge: "جديد" },
    price: 180,
    originalPrice: 300,
    image: "https://ik.imagekit.io/p8m8ubkzs/new%20cosred/cosred-anti-acne-creme-sage-big-1080_2_11zon.webp",
    category: "soins-peau" as Category
  },
  // Deodorants
  {
    id: "cosred-deodorant-fruits-rouges",
    fr: { name: "Déodorant Fruits Rouges", description: "Protection fraîcheur 24h", badge: "Nouveau" },
    ar: { name: "مزيل عرق الفواكه الحمراء", description: "حماية انتعاش 24 ساعة", badge: "جديد" },
    price: 180,
    originalPrice: null,
    image: "https://ik.imagekit.io/7hhtukh2m/cosred%202/cosred-deodorant-fruits-rouges-1080_7_11zon.webp?updatedAt=1794434290398",
    category: "deodorants" as Category
  },
  {
    id: "cosred-deodorant-citron-menthe",
    fr: { name: "Déodorant Citron Menthe", description: "Fraîcheur intense et purifiante", badge: "Nouveau" },
    ar: { name: "مزيل عرق الليمون والنعناع", description: "انتعاش قوي ومنقي", badge: "جديد" },
    price: 180,
    originalPrice: null,
    image: "https://ik.imagekit.io/7hhtukh2m/cosred%202/cosred-deodorant-citron-menthe-1080_6_11zon.webp?updatedAt=1794434291264",
    category: "deodorants" as Category
  }
]

const categories = [
  { value: "all" as Category, fr: "Tous", ar: "الكل" },
  { value: "pack" as Category, fr: "Packs", ar: "مجموعات" },
  { value: "hair-care" as Category, fr: "Soins des cheveux", ar: "العناية بالشعر" },
  { value: "soins-peau" as Category, fr: "Soins de la peau", ar: "العناية بالبشرة" },
  { value: "deodorants" as Category, fr: "Déodorants", ar: "مزيلات العرق" }
]

export interface ProductGridHandle {
  scrollAndSelect: (category: Category) => void
}

export const ProductGrid = forwardRef<ProductGridHandle>(function ProductGrid(_, ref) {
  const [selectedCategory, setSelectedCategory] = useState<Category>("all")
  const [isVisible, setIsVisible] = useState(false)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [headerVisible, setHeaderVisible] = useState(false)
  const gridRef = useRef<HTMLDivElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const { t, isAr } = useLang()

  useImperativeHandle(ref, () => ({
    scrollAndSelect(category: Category) {
      setIsTransitioning(true)
      setTimeout(() => {
        setSelectedCategory(category)
        setTimeout(() => setIsTransitioning(false), 50)
      }, 300)
      sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }))
  const { addItem } = useCart()
  
  const filteredProducts = selectedCategory === "all"
    ? products
    : products.filter(product => product.category === selectedCategory)

  const handleCategoryChange = (category: Category) => {
    if (category !== selectedCategory) {
      setIsTransitioning(true)
      setTimeout(() => {
        setSelectedCategory(category)
        setTimeout(() => {
          setIsTransitioning(false)
        }, 50)
      }, 300)
    }
  }

  // Preload all product images on mount
  useEffect(() => {
    products.forEach((product) => {
      const img = new window.Image()
      img.src = product.image
    })
  }, [])

  useEffect(() => {
    const gridObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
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

    if (gridRef.current) {
      gridObserver.observe(gridRef.current)
    }

    if (headerRef.current) {
      headerObserver.observe(headerRef.current)
    }

    return () => {
      if (gridRef.current) {
        gridObserver.unobserve(gridRef.current)
      }
      if (headerRef.current) {
        headerObserver.unobserve(headerRef.current)
      }
    }
  }, [])

  return (
    <section ref={sectionRef} id="products" className="py-24 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16">
          <span className={`text-sm tracking-[0.3em] uppercase text-primary mb-4 block ${headerVisible ? 'animate-blur-in opacity-0' : 'opacity-0'} ${isAr ? 'font-cairo' : 'font-sans'}`} style={headerVisible ? { animationDelay: '0.2s', animationFillMode: 'forwards' } : {}}>
            {t("Notre collection", "مجموعتنا")}
          </span>
          <h2 className={`font-serif leading-tight text-foreground mb-4 text-balance text-7xl ${headerVisible ? 'animate-blur-in opacity-0' : 'opacity-0'} ${isAr ? 'font-cairo' : ''}`} style={headerVisible ? { animationDelay: '0.4s', animationFillMode: 'forwards' } : {}}>
            {t("Essentiels de soin quotidien", "أساسيات العناية اليومية")}
          </h2>
          <p className={`text-lg text-muted-foreground max-w-md mx-auto ${headerVisible ? 'animate-blur-in opacity-0' : 'opacity-0'} ${isAr ? 'font-cairo' : ''}`} style={headerVisible ? { animationDelay: '0.6s', animationFillMode: 'forwards' } : {}}>
            {t("Des produits soigneusement conçus pour votre rituel de beauté et de fraîcheur quotidien", "منتجات مصنوعة بعناية لروتين العناية بجمالك ونضارتك")}
          </p>
        </div>

        {/* Segmented Control */}
        <div className="mb-12 w-full overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] pb-2 -mb-2">
          <div className="flex justify-center w-fit mx-auto bg-background rounded-full p-1 gap-1">
            {categories.map((category) => (
              <button
                key={category.value}
                type="button"
                onClick={() => handleCategoryChange(category.value)}
                className={`relative px-3 py-2 text-xs md:px-6 md:py-2.5 rounded-full md:text-sm font-medium transition-all duration-300 ${
                  selectedCategory === category.value
                    ? "text-background"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {selectedCategory === category.value && (
                  <motion.div
                    layoutId="activeCategoryBg"
                    className="absolute inset-0 bg-foreground rounded-full shadow-sm"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className={`relative z-10 ${isAr ? 'font-cairo' : ''}`}>{t(category.fr, category.ar)}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div 
          ref={gridRef}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6"
        >
          {filteredProducts.map((product, index) => (
            <Link
              key={`${selectedCategory}-${product.id}`}
              href={`/product/${product.id}`}
              className={`group transition-all duration-500 ease-out ${
                isVisible && !isTransitioning ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
              }`}
              style={{ transitionDelay: isTransitioning ? '0ms' : `${index * 80}ms` }}
            >
              <div className="bg-background rounded-3xl overflow-hidden boty-shadow boty-transition group-hover:scale-[1.02]">
                {/* Image */}
                <div className="relative aspect-square bg-muted overflow-hidden">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={isAr ? product.ar.name : product.fr.name}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover boty-transition group-hover:scale-105"
                  />
                  {/* Badge */}
                  {product.fr.badge && (
                    <span
                      className={`absolute top-4 ${isAr ? 'right-4' : 'left-4'} px-3 py-1 rounded-full text-xs tracking-wide bg-white text-black ${
                        isAr ? product.ar.badge === "عرض" : product.fr.badge === "Promo"
                          ? "bg-destructive/10 text-destructive"
                          : isAr ? product.ar.badge === "جديد" : product.fr.badge === "Nouveau"
                          ? "bg-primary/10 text-primary"
                          : "bg-accent text-accent-foreground"
                      }`}
                    >
                      {isAr ? product.ar.badge : product.fr.badge}
                    </span>
                  )}
                  {/* Quick add button — always visible on mobile, hover on desktop */}
                  <button
                    type="button"
                    className={`absolute bottom-3 ${isAr ? 'left-3' : 'right-3'} w-10 h-10 rounded-full backdrop-blur-sm flex items-center justify-center boty-transition boty-shadow
                      opacity-100 translate-y-0
                      sm:opacity-0 sm:translate-y-2 sm:group-hover:opacity-100 sm:group-hover:translate-y-0`}
                    style={{ backgroundColor: 'var(--primary)', color: 'var(--primary-foreground)' }}
                    onClick={(e) => {
                      e.preventDefault()
                      e.stopPropagation()
                      addItem({
                        id: product.id,
                        name: isAr ? product.ar.name : product.fr.name,
                        description: isAr ? product.ar.description : product.fr.description,
                        price: product.price,
                        image: product.image
                      })
                    }}
                    aria-label={t("Ajouter au panier", "أضف إلى السلة")}
                  >
                    <ShoppingBag className="w-4 h-4" />
                  </button>
                </div>

                {/* Info */}
                <div className={`p-5 ${isAr ? 'text-right font-cairo' : ''}`}>
                  <h3 className={`font-serif text-lg text-foreground mb-1 ${isAr ? 'font-cairo' : ''}`}>{isAr ? product.ar.name : product.fr.name}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{isAr ? product.ar.description : product.fr.description}</p>
                  <div className="flex items-center gap-2 flex-wrap">
                    {product.originalPrice ? (
                      <>
                        <span className="text-sm text-muted-foreground line-through">{product.originalPrice}.00 DH</span>
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold tracking-wide ${isAr ? 'font-cairo' : ''}`}
                          style={{ backgroundColor: 'rgba(var(--primary-rgb, 74,106,52),0.12)', color: 'var(--primary)' }}>
                          {t("Prix soldé", "سعر مخفض")}
                        </span>
                        <span className="font-semibold" style={{ color: 'var(--primary)' }}>{product.price}.00 DH</span>
                      </>
                    ) : (
                      <span className="font-medium text-foreground">{product.price}.00 DH</span>
                    )}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link
            href="/shop"
            className={`inline-flex items-center justify-center gap-2 bg-transparent border border-foreground/20 text-foreground px-8 py-4 rounded-full text-sm tracking-wide boty-transition hover:bg-foreground/5 ${isAr ? 'font-cairo' : ''}`}
          >
            {t("Voir tous les produits", "عرض جميع المنتجات")}
          </Link>
        </div>
      </div>
    </section>
  )
})
