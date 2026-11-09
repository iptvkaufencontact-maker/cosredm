"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { useLang } from "./lang-context"
import { useCart } from "./cart-context"

export function Hero() {
  const { isAr, t } = useLang()
  const { itemCount } = useCart()

  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden boty-grain"
      style={{ backgroundColor: '#1E3D30' }}
    >
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        disablePictureInPicture
        className="absolute inset-0 w-full h-full object-cover"
        style={{ opacity: 0.65 }}
        ref={(el) => { if (el) { el.muted = true; el.defaultMuted = true; } }}
      >
        <source src="https://ik.imagekit.io/p8m8ubkzs/cosred/hero-video-mobile.mp4" type="video/mp4" media="(max-width: 768px)" />
        <source src="https://ik.imagekit.io/p8m8ubkzs/cosred/hero-video.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-gradient-to-br from-[#1E3D30]/50 via-[#1A3528]/30 to-[#132A21]/50 z-[1]" />
      <div className="absolute bottom-0 left-0 right-0 h-[40%] bg-gradient-to-t from-[#132A21]/90 to-transparent z-[2]" />
      <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#CFDFBB]/20 to-transparent z-[2]" />
      <div className="absolute right-8 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#CFDFBB]/20 to-transparent z-[2]" />

      <div className="relative z-10 w-full pt-24">
        <div className="max-w-7xl mx-auto px-10 lg:px-16">
          <div className="flex items-center gap-4 mb-8 animate-blur-in opacity-0" style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>
            <div className="h-px w-12 bg-[#CFDFBB]/50" />
            <span className={`text-xs uppercase tracking-[0.35em] font-medium ${isAr ? 'font-cairo' : 'font-sans'}`} style={{ color: '#CFDFBB' }}>
              {t("Beauté & Soins Naturels", "العناية والجمال الطبيعي")}
            </span>
          </div>

          <div className="max-w-3xl">
            <h1
              className={`leading-[0.95] mb-6 animate-blur-in opacity-0 ${isAr ? 'font-cairo' : 'font-serif'}`}
              style={{ animationDelay: '0.4s', animationFillMode: 'forwards', color: '#CFDFBB' }}
            >
              {isAr ? (
                <>
                  <span className="block text-4xl md:text-5xl lg:text-6xl font-light">جمالك وعنايتك،</span>
                  <span className="block text-4xl md:text-5xl lg:text-6xl font-black" style={{ color: '#fff' }}>في كل يوم.</span>
                </>
              ) : (
                <>
                  <span className="block text-5xl md:text-6xl lg:text-7xl font-normal italic">Beauté & Soins,</span>
                  <span className="block text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight" style={{ color: '#fff' }}>au quotidien.</span>
                </>
              )}
            </h1>

            <p
              className={`text-base md:text-lg leading-relaxed mb-10 max-w-md font-light animate-blur-in opacity-0 ${isAr ? 'font-cairo' : 'font-sans'}`}
              style={{ color: '#CFDFBB', opacity: 0.75, animationDelay: '0.7s', animationFillMode: 'forwards' }}
            >
              {t(
                "Découvrez l'univers de COSRED MAROC pour la peau, les cheveux et la fraîcheur quotidienne. Choisissez ce qui vous convient.",
                "اكتشفي عالم COSRED MAROC للعناية بالبشرة والشعر والانتعاش اليومي، واختاري ما يناسب احتياجاتك."
              )}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 animate-blur-in opacity-0" style={{ animationDelay: '0.9s', animationFillMode: 'forwards' }}>
              <Link
                href="/shop"
                className={`group inline-flex items-center justify-center gap-3 px-8 py-4 text-sm tracking-[0.15em] uppercase font-medium boty-transition boty-shadow ${isAr ? 'font-cairo' : 'font-sans'}`}
                style={{ backgroundColor: '#CFDFBB', color: '#164B37', borderRadius: '2px' }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.backgroundColor = '#fff'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.backgroundColor = '#CFDFBB'}
              >
                {t("Découvrir nos produits", "اكتشفي منتجاتنا")}
                <ArrowRight className={`w-4 h-4 boty-transition ${isAr ? 'group-hover:-translate-x-1 rotate-180' : 'group-hover:translate-x-1'}`} />
              </Link>
              <Link
                href="/#notre-histoire"
                className={`inline-flex items-center justify-center gap-3 px-8 py-4 text-sm tracking-[0.15em] uppercase font-light boty-transition ${isAr ? 'font-cairo' : 'font-sans'}`}
                style={{ color: '#CFDFBB', border: '1px solid rgba(207,223,187,0.35)', borderRadius: '2px' }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.borderColor = 'rgba(207,223,187,0.8)'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.borderColor = 'rgba(207,223,187,0.35)'}
              >
                {t("Notre histoire", "قصتنا")}
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-3 z-10 ${itemCount > 0 ? 'hidden lg:flex' : 'flex'}`}>
        <span className={`text-[10px] tracking-[0.3em] uppercase font-medium ${isAr ? 'font-cairo' : 'font-sans'}`} style={{ color: '#CFDFBB', opacity: 0.6 }}>
          {t("Défiler", "مرري للأسفل")}
        </span>
        <div className="w-px h-14 relative overflow-hidden" style={{ backgroundColor: 'rgba(207,223,187,0.15)' }}>
          <div className="absolute top-0 left-0 w-full bg-gradient-to-b from-[#CFDFBB] to-transparent animate-pulse" style={{ height: '50%' }} />
        </div>
      </div>
    </section>
  )
}
