"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X, ShoppingBag, Search, User } from "lucide-react"
import { CartDrawer } from "./cart-drawer"
import { useCart } from "./cart-context"
import { useLang } from "./lang-context"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { setIsOpen, itemCount } = useCart()
  const { lang, setLang, t, isAr } = useLang()

  const navItems = [
    { fr: "Boutique", ar: "المتجر", href: "/" },
    { fr: "À propos", ar: "من نحن", href: "/" },
    { fr: "Ingrédients", ar: "المكونات", href: "/" },
  ]

  const btnStyle = {
    color: 'rgba(207,223,187,0.65)' as const,
  }
  const btnHoverIn = (e: React.MouseEvent<HTMLElement>) => {
    (e.currentTarget as HTMLElement).style.color = '#CFDFBB'
  }
  const btnHoverOut = (e: React.MouseEvent<HTMLElement>) => {
    (e.currentTarget as HTMLElement).style.color = 'rgba(207,223,187,0.65)'
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-4">
      <nav
        className="max-w-7xl mx-auto px-6 lg:px-8 rounded-sm py-0 my-0 animate-scale-fade-in"
        style={{
          backgroundColor: 'rgba(22, 75, 55, 0.72)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(207, 223, 187, 0.15)',
          boxShadow: '0 8px 40px rgba(13, 46, 34, 0.4)',
        }}
      >
        <div className="flex items-center justify-between h-[68px]">
          {/* Left side (Menu, Lang Toggle, Nav) */}
          <div className="flex items-center gap-4">
            {/* Mobile menu button */}
            <button
              type="button"
              className="lg:hidden p-2 boty-transition"
              style={btnStyle}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={t("Ouvrir le menu", "فتح القائمة")}
              onMouseEnter={btnHoverIn}
              onMouseLeave={btnHoverOut}
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            {/* Desktop Navigation - Left */}
            <div className={`hidden lg:flex items-center gap-10 ${isAr ? 'font-cairo' : ''}`}>
              {navItems.map((item) => (
                <Link
                  key={item.fr}
                  href={item.href}
                  className="text-xs tracking-[0.2em] uppercase font-medium boty-transition"
                  style={btnStyle}
                  onMouseEnter={btnHoverIn}
                  onMouseLeave={btnHoverOut}
                >
                  {isAr ? item.ar : item.fr}
                </Link>
              ))}
            </div>
          </div>

          {/* Logo */}
          <Link href="/" className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center">
            <Image
              src="https://ik.imagekit.io/p8m8ubkzs/new%20cosred/cosred-logo_9_11zon.webp"
              alt="COSRED Maroc"
              width={140}
              height={48}
              className="object-contain"
              priority
            />
          </Link>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {/* AR / FR Toggle (Desktop only) */}
            <button
              type="button"
              onClick={() => setLang(isAr ? "fr" : "ar")}
              className="hidden lg:flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] font-bold tracking-wider boty-transition border"
              style={{
                color: '#CFDFBB',
                borderColor: 'rgba(207,223,187,0.35)',
                background: 'rgba(207,223,187,0.08)',
                fontFamily: isAr ? 'var(--font-cairo)' : undefined,
              }}
              aria-label={t("Changer de langue", "تغيير اللغة")}
            >
              {isAr ? "FR" : "ع"}
            </button>
            <button
              type="button"
              className="p-2 boty-transition"
              style={btnStyle}
              aria-label={t("Rechercher", "بحث")}
              onMouseEnter={btnHoverIn}
              onMouseLeave={btnHoverOut}
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.5} />
            </button>

            <Link
              href="/account"
              className="hidden sm:block p-2 boty-transition"
              style={btnStyle}
              aria-label={t("Compte", "الحساب")}
              onMouseEnter={btnHoverIn}
              onMouseLeave={btnHoverOut}
            >
              <User className="w-[18px] h-[18px]" strokeWidth={1.5} />
            </Link>

            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="relative p-2 boty-transition"
              style={btnStyle}
              aria-label={t("Panier", "السلة")}
              onMouseEnter={btnHoverIn}
              onMouseLeave={btnHoverOut}
            >
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.5} />
              {itemCount > 0 && (
                <span
                  className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 text-[10px] flex items-center justify-center rounded-full font-bold animate-bounce"
                  style={{ backgroundColor: '#CFDFBB', color: '#164B37' }}
                >
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>

        <CartDrawer />

        {/* Mobile Navigation */}
        <div
          className={`lg:hidden overflow-hidden boty-transition ${
            isMenuOpen ? "max-h-80 pb-6" : "max-h-0"
          }`}
        >
          <div
            className="flex flex-col gap-5 pt-5"
            style={{ borderTop: '1px solid rgba(207,223,187,0.15)' }}
          >
            {navItems.map((item) => (
              <Link
                key={item.fr}
                href={item.href}
                className={`text-center text-xs tracking-[0.2em] uppercase font-medium boty-transition ${isAr ? 'font-cairo' : ''}`}
                style={btnStyle}
                onMouseEnter={btnHoverIn}
                onMouseLeave={btnHoverOut}
                onClick={() => setIsMenuOpen(false)}
              >
                {isAr ? item.ar : item.fr}
              </Link>
            ))}
            {/* Mobile lang toggle */}
            <button
              type="button"
              onClick={() => setLang(isAr ? "fr" : "ar")}
              className={`text-center text-xs tracking-[0.2em] uppercase font-medium boty-transition ${isAr ? 'font-cairo' : ''}`}
              style={btnStyle}
            >
              {isAr ? "🇫🇷 Français" : "🇲🇦 العربية"}
            </button>
          </div>
        </div>
      </nav>


      {/* ── Mobile Floating Cart Bar ── */}
      {itemCount > 0 && (
        <div
          className="lg:hidden fixed bottom-5 left-4 right-4 z-50"
          style={{ animation: 'slideUpCart 0.4s cubic-bezier(0.34,1.56,0.64,1) both' }}
        >
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className={`w-full flex items-center justify-between px-5 py-4 rounded-2xl shadow-2xl boty-transition active:scale-95 ${isAr ? 'flex-row-reverse font-cairo' : ''}`}
            style={{
              backgroundColor: '#164B37',
              border: '1px solid rgba(207,223,187,0.3)',
              boxShadow: '0 8px 32px rgba(13,46,34,0.55)',
            }}
          >
            {/* Left: icon + count */}
            <div className={`flex items-center gap-3 ${isAr ? 'flex-row-reverse' : ''}`}>
              <div className="relative">
                <ShoppingBag className="w-5 h-5" style={{ color: '#CFDFBB' }} strokeWidth={1.8} />
                <span
                  className="absolute -top-2 -right-2 min-w-[18px] h-[18px] px-1 text-[10px] flex items-center justify-center rounded-full font-bold"
                  style={{ backgroundColor: '#CFDFBB', color: '#164B37' }}
                >
                  {itemCount}
                </span>
              </div>
              <span className="text-sm font-semibold" style={{ color: '#CFDFBB' }}>
                {t(`${itemCount} article${itemCount > 1 ? 's' : ''} dans le panier`, `${itemCount} منتج في السلة`)}
              </span>
            </div>

            {/* Right: CTA */}
            <span
              className="text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-xl"
              style={{ backgroundColor: '#CFDFBB', color: '#164B37' }}
            >
              {t('Voir', 'عرض')}
            </span>
          </button>
        </div>
      )}

      <style>{`
        @keyframes slideUpCart {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </header>
  )
}
