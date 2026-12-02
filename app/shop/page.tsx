"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { ShoppingBag, SlidersHorizontal, X } from "lucide-react"
import { Header } from "@/components/boty/header"
import { Footer } from "@/components/boty/footer"
import { useLang } from "@/components/boty/lang-context"

const products = [
  {
    id: "cosred-pack-complet",
    fr: { name: "Pack Anti-Chute Complet + Sérum Nutrition Cadeau", description: "Shampo + Huile + Masque + Sérum Nutrition Cheveux (3 en 1)", badge: "Promo" },
    ar: { name: "باقة مكافحة التساقط الكاملة + سيروم تغذية الشعر هدية", description: "شامبو + زيت + قناع + سيروم تغذية الشعر (3 في 1)", badge: "عرض" },
    price: 290,
    originalPrice: null,
    image: "https://ik.imagekit.io/p8m8ubkzs/new%20cosred/Gamme%20capillaire%20COsRED%20Maroc%20au%20naturel.png",
    category: "pack"
  },
  {
    id: "cosred-deodorants-sage-duo",
    fr: { name: "Déodorant Sage Duo", description: "Duo déodorant naturel à la sauge", badge: "Promo" },
    ar: { name: "ثنائي مزيل العرق بالمريمية", description: "ثنائي مزيل عرق طبيعي بالمريمية", badge: "عرض" },
    price: 180,
    originalPrice: null,
    image: "https://ik.imagekit.io/7hhtukh2m/cosred%202/cosred-deodorants-sage-duo-1080_8_11zon.webp?updatedAt=1794434291016",
    category: "pack"
  },
  {
    id: "cosred-pack-ouverture-peau",
    fr: { name: "Pack Ouverture de Peau", description: "Kit complet d'ouverture de peau", badge: "Promo" },
    ar: { name: "باقة تفتيح البشرة", description: "طقم كامل لتفتيح البشرة", badge: "عرض" },
    price: 280,
    originalPrice: 350,
    image: "https://ik.imagekit.io/p8m8ubkzs/new%20cosred/pack%20lbechra_14_11zon.webp",
    category: "soins-peau"
  },
  {
    id: "cosred-masque",
    fr: { name: "Masque Capillaire", description: "Soin profond et réparation", badge: "Nouveau" },
    ar: { name: "قناع للشعر", description: "عناية عميقة وإصلاح", badge: "جديد" },
    price: 180,
    originalPrice: null,
    image: "https://ik.imagekit.io/7hhtukh2m/cosred%202/prd%203%20mask_16_11zon.webp?updatedAt=1794434291486",
    category: "hair-care"
  },
  {
    id: "cosred-shampo",
    fr: { name: "Shampo Anti-Chute", description: "Nettoie en douceur et fortifie", badge: "Nouveau" },
    ar: { name: "شامبو مضاد للتساقط", description: "ينظف بلطف ويقوي", badge: "جديد" },
    price: 180,
    originalPrice: null,
    image: "https://ik.imagekit.io/7hhtukh2m/cosred%202/prd%202%20champo_15_11zon.webp?updatedAt=1794434289003",
    category: "hair-care"
  },
  {
    id: "cosred-huile-anti-chute",
    fr: { name: "HUILE Anti-Chute", description: "Hydratante, Fortifiante, Nourrissante", badge: "Nouveau" },
    ar: { name: "زيت مضاد للتساقط", description: "مرطب، مقوٍ، مغذي", badge: "جديد" },
    price: 180,
    originalPrice: null,
    image: "https://ik.imagekit.io/7hhtukh2m/cosred%202/imag%20prd%201_17_11zon.webp?updatedAt=1794434289120",
    category: "hair-care"
  },
  {
    id: "cosred-anti-acne",
    fr: { name: "Soin Anti-Acné", description: "Traitement ciblé et efficace", badge: "Nouveau" },
    ar: { name: "كريم مكافحة حب الشباب", description: "علاج موجه وفعال", badge: "جديد" },
    price: 180,
    originalPrice: 300,
    image: "https://ik.imagekit.io/p8m8ubkzs/new%20cosred/cosred-anti-acne-creme-sage-big-1080_2_11zon.webp",
    category: "soins-peau"
  },
  {
    id: "cosred-deodorant-fruits-rouges",
    fr: { name: "Déodorant Fruits Rouges", description: "Protection fraîcheur 24h", badge: "Nouveau" },
    ar: { name: "مزيل عرق الفواكه الحمراء", description: "حماية انتعاش 24 ساعة", badge: "جديد" },
    price: 130,
    originalPrice: null,
    image: "https://ik.imagekit.io/7hhtukh2m/cosred%202/cosred-deodorant-fruits-rouges-1080_7_11zon.webp?updatedAt=1794434290398",
    category: "deodorants"
  },
  {
    id: "cosred-deodorant-citron-menthe",
    fr: { name: "Déodorant Citron Menthe", description: "Fraîcheur intense et purifiante", badge: "Nouveau" },
    ar: { name: "مزيل عرق الليمون والنعناع", description: "انتعاش قوي ومنقي", badge: "جديد" },
    price: 130,
    originalPrice: null,
    image: "https://ik.imagekit.io/7hhtukh2m/cosred%202/cosred-deodorant-citron-menthe-1080_6_11zon.webp?updatedAt=1794434291264",
    category: "deodorants"
  }
]

const categories = [
  { value: "all", fr: "Tous", ar: "الكل" },
  { value: "pack", fr: "Packs", ar: "مجموعات" },
  { value: "hair-care", fr: "Soins des cheveux", ar: "العناية بالشعر" },
  { value: "soins-peau", fr: "Soins de la peau", ar: "العناية بالبشرة" },
  { value: "deodorants", fr: "Déodorants", ar: "مزيلات العرق" }
]

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [showFilters, setShowFilters] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const gridRef = useRef<HTMLDivElement>(null)
  const { t, isAr } = useLang()

  const filteredProducts = selectedCategory === "all"
    ? products
    : products.filter(p => p.category === selectedCategory)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (gridRef.current) {
      observer.observe(gridRef.current)
    }

    return () => {
      if (gridRef.current) {
        observer.unobserve(gridRef.current)
      }
    }
  }, [])

  // Reset animation when category changes
  useEffect(() => {
    setIsVisible(false)
    const timer = setTimeout(() => setIsVisible(true), 50)
    return () => clearTimeout(timer)
  }, [selectedCategory])

  return (
    <main className={`min-h-screen ${isAr ? 'font-cairo' : ''}`} dir={isAr ? 'rtl' : 'ltr'}>
      <Header />
      
      <div className="pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Header */}
          <div className={`text-center mb-12 ${isAr ? 'text-right' : ''}`}>
            <span className={`text-sm tracking-[0.3em] uppercase text-primary mb-4 block ${isAr ? 'font-cairo normal-case tracking-normal' : ''}`}>
              {t("Notre Collection", "مجموعتنا")}
            </span>
            <h1 className={`text-4xl md:text-5xl lg:text-6xl text-foreground mb-4 text-balance ${isAr ? 'font-cairo' : 'font-serif'}`}>
              {t("Tous nos Produits", "جميع منتجاتنا")}
            </h1>
            <p className={`text-lg text-muted-foreground max-w-md ${isAr ? 'ml-auto' : 'mx-auto'}`}>
              {t(
                "Découvrez notre gamme complète de soins naturels pour la peau et les cheveux.",
                "اكتشفي مجموعتنا الكاملة من عناصر العناية الطبيعية بالبشرة والشعر."
              )}
            </p>
          </div>

          {/* Filter Bar */}
          <div className={`flex items-center justify-between mb-10 pb-6 border-b border-border/50 ${isAr ? 'flex-row-reverse' : ''}`}>
            <button
              type="button"
              onClick={() => setShowFilters(!showFilters)}
              className={`lg:hidden inline-flex items-center gap-2 text-sm text-foreground ${isAr ? 'flex-row-reverse font-cairo' : ''}`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              {t("Filtres", "التصفية")}
            </button>

            {/* Desktop Categories */}
            <div className={`hidden lg:flex items-center gap-2 ${isAr ? 'flex-row-reverse' : ''}`}>
              {categories.map((category) => (
                <button
                  key={category.value}
                  type="button"
                  onClick={() => setSelectedCategory(category.value)}
                  className={`px-3 py-1.5 rounded-full text-xs md:text-sm boty-transition bg-popover ${isAr ? 'font-cairo' : ''} ${
                    selectedCategory === category.value
                      ? "bg-primary text-primary-foreground"
                      : "bg-card text-foreground/70 hover:text-foreground boty-shadow"
                  }`}
                >
                  {isAr ? category.ar : category.fr}
                </button>
              ))}
            </div>

            <span className={`text-sm text-muted-foreground ${isAr ? 'font-cairo' : ''}`}>
              {filteredProducts.length} {isAr ? (filteredProducts.length === 1 ? "منتج" : "منتجات") : (filteredProducts.length === 1 ? "produit" : "produits")}
            </span>
          </div>

          {/* Mobile Filters */}
          {showFilters && (
            <div className="lg:hidden fixed inset-0 z-50 bg-background">
              <div className="p-6">
                <div className={`flex items-center justify-between mb-8 ${isAr ? 'flex-row-reverse' : ''}`}>
                  <h2 className={`text-2xl text-foreground ${isAr ? 'font-cairo' : 'font-serif'}`}>{t("Filtres", "التصفية")}</h2>
                  <button
                    type="button"
                    onClick={() => setShowFilters(false)}
                    className="p-2 text-foreground/70 hover:text-foreground"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="space-y-3">
                  {categories.map((category) => (
                    <button
                      key={category.value}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(category.value)
                        setShowFilters(false)
                      }}
                      className={`w-full px-6 py-4 rounded-2xl boty-transition ${isAr ? 'text-right font-cairo' : 'text-left'} ${
                        selectedCategory === category.value
                          ? "bg-primary text-primary-foreground"
                          : "bg-card text-foreground boty-shadow"
                      }`}
                    >
                      {isAr ? category.ar : category.fr}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Product Grid */}
          <div 
            ref={gridRef}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredProducts.map((product, index) => (
              <ProductCard 
                key={product.id}
                product={product}
                index={index}
                isVisible={isVisible}
              />
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}

function ProductCard({ 
  product, 
  index, 
  isVisible 
}: { 
  product: typeof products[0]
  index: number
  isVisible: boolean
}) {
  const [imageLoaded, setImageLoaded] = useState(false)
  const { t, isAr } = useLang()
  const pname = isAr ? product.ar.name : product.fr.name
  const pdesc = isAr ? product.ar.description : product.fr.description
  const pbadge = isAr ? product.ar.badge : product.fr.badge
  const badgeFR = product.fr.badge

  return (
    <Link
      href={`/product/${product.id}`}
      className={`group transition-all duration-700 ease-out ${
        isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
      }`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <div className="bg-card rounded-3xl overflow-hidden boty-shadow boty-transition group-hover:scale-[1.02]">
        {/* Image */}
        <div className="relative aspect-square bg-muted overflow-hidden">
          {/* Skeleton */}
          <div 
            className={`absolute inset-0 bg-gradient-to-br from-muted via-muted/50 to-muted animate-pulse transition-opacity duration-500 ${
              imageLoaded ? 'opacity-0' : 'opacity-100'
            }`}
          />
          
          <Image
            src={product.image || "/placeholder.svg"}
            alt={pname}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className={`object-cover boty-transition group-hover:scale-105 transition-opacity duration-500 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setImageLoaded(true)}
          />
          {/* Badge */}
          {pbadge && (
            <span
              className={`absolute top-4 ${isAr ? 'right-4' : 'left-4'} px-3 py-1 rounded-full text-xs tracking-wide ${isAr ? 'font-cairo' : ''} ${
                badgeFR === "Promo"
                  ? "bg-destructive/10 text-destructive"
                  : badgeFR === "Nouveau"
                  ? "bg-primary/10 text-primary"
                  : "bg-accent text-accent-foreground"
              }`}
            >
              {pbadge}
            </span>
          )}
          {/* Quick add button */}
          <button
            type="button"
            className={`absolute bottom-4 ${isAr ? 'left-4' : 'right-4'} w-12 h-12 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 boty-transition boty-shadow`}
            onClick={(e) => {
              e.preventDefault()
            }}
            aria-label={t("Ajouter au panier", "أضف إلى السلة")}
          >
            <ShoppingBag className="w-5 h-5 text-foreground" />
          </button>
        </div>

        {/* Info */}
        <div className={`p-6 ${isAr ? 'text-right font-cairo' : ''}`}>
          <h3 className={`text-xl text-foreground mb-1 ${isAr ? 'font-cairo' : 'font-serif'}`}>{pname}</h3>
          <p className="text-sm text-muted-foreground mb-4">{pdesc}</p>
          <div className={`flex items-center gap-2 ${isAr ? 'justify-end flex-row-reverse' : ''}`}>
            <span className="text-lg font-medium text-foreground">{product.price} DH</span>
            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                {product.originalPrice} DH
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}
