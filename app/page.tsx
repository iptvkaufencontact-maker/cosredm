"use client"

import { useRef } from "react"
import { Header } from "@/components/boty/header"
import { Hero } from "@/components/boty/hero"
import { TrustBadges } from "@/components/boty/trust-badges"
import { FeatureSection } from "@/components/boty/feature-section"
import { ProductGrid, type ProductGridHandle } from "@/components/boty/product-grid"
import { DeodorantPromo } from "@/components/boty/deodorant-promo"
import { StatsBar } from "@/components/boty/stats-bar"
import { AntiAcnePromo } from "@/components/boty/anti-acne-promo"
import { HairCarePromo } from "@/components/boty/hair-care-promo"
import { OuverturePeauPromo } from "@/components/boty/ouverture-peau-promo"
import { Transformations } from "@/components/boty/transformations"
import { TrustBar } from "@/components/boty/trust-bar"
import { Footer } from "@/components/boty/footer"
import { useLang } from "@/components/boty/lang-context"

export default function HomePage() {
  const productGridRef = useRef<ProductGridHandle>(null)
  const { isAr } = useLang()

  return (
    <main className={isAr ? "lang-ar" : ""} dir={isAr ? "rtl" : "ltr"}>
      <Header />
      <Hero />
      <TrustBadges />
      <ProductGrid ref={productGridRef} />
      <FeatureSection />
      <StatsBar />
      <DeodorantPromo onDiscoverClick={() => productGridRef.current?.scrollAndSelect("deodorants")} />
      <AntiAcnePromo onDiscoverClick={() => productGridRef.current?.scrollAndSelect("soins-peau")} />
      <HairCarePromo onDiscoverClick={() => productGridRef.current?.scrollAndSelect("hair-care")} />
      <OuverturePeauPromo onDiscoverClick={() => productGridRef.current?.scrollAndSelect("soins-peau")} />
      <Transformations />
      <TrustBar />
      <Footer />
    </main>
  )
}
