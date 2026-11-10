"use client"

import Link from "next/link"
import Image from "next/image"
import { Instagram, Facebook } from "lucide-react"
import { useLang } from "./lang-context"

const footerLinks = {
  shop: {
    fr: { title: "Boutique" },
    ar: { title: "المتجر" },
    items: [
      { fr: "Tous les produits", ar: "جميع المنتجات", href: "/shop" },
      { fr: "Soins des cheveux", ar: "العناية بالشعر", href: "/shop" },
      { fr: "Soins de la peau", ar: "العناية بالبشرة", href: "/shop" },
      { fr: "Déodorants", ar: "مزيلات العرق", href: "/shop" },
      { fr: "Packs", ar: "مجموعات", href: "/shop" }
    ]
  },
  about: {
    fr: { title: "À propos" },
    ar: { title: "من نحن" },
    items: [
      { fr: "Notre Histoire", ar: "قصتنا", href: "/#notre-histoire" },
      { fr: "Ingrédients", ar: "المكونات", href: "/" },
      { fr: "Durabilité", ar: "الاستدامة", href: "/" },
      { fr: "Presse", ar: "الصحافة", href: "/" }
    ]
  },
  support: {
    fr: { title: "Support" },
    ar: { title: "الدعم" },
    items: [
      { fr: "Contactez-nous", ar: "اتصل بنا", href: "/" },
      { fr: "FAQ", ar: "الأسئلة الشائعة", href: "/" },
      { fr: "Livraison", ar: "التوصيل", href: "/" },
      { fr: "Retours", ar: "الإرجاع", href: "/" }
    ]
  }
}

export function Footer() {
  const { t, isAr } = useLang()
  return (
    <footer className="pt-20 pb-10 relative overflow-hidden" style={{ backgroundColor: '#164B37' }}>
      {/* Giant Background Text */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 pointer-events-none select-none z-0">
        <span style={{
            fontFamily: 'var(--font-cormorant)',
            fontSize: 'clamp(120px, 25vw, 400px)',
            color: 'rgba(207,223,187,0.08)',
            fontWeight: 600,
            letterSpacing: '0.15em',
            whiteSpace: 'nowrap',
            lineHeight: 1,
            display: 'block',
          }}>
          COSRED
        </span>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="mb-4">
              <Image
                src="https://ik.imagekit.io/p8m8ubkzs/new%20cosred/cosred-logo_9_11zon.webp"
                alt="COSRED Maroc"
                width={140}
                height={48}
                className="object-contain"
              />
            </div>
            <p className={`text-sm leading-relaxed mb-6 ${isAr ? 'font-cairo' : ''}`} style={{ color: 'rgba(207,223,187,0.6)' }}>
              {t(
                "COSRED MAROC — Beauté naturelle et soins personnels qui vous ressemblent.",
                "COSRED MAROC — عناية متكاملة، وجمال يعكسك."
              )}
            </p>
            <div className="flex gap-4">
              {[
                { Icon: Instagram, label: 'Instagram', href: 'https://www.instagram.com/cosred.maroc/' },
                { Icon: Facebook, label: 'Facebook', href: 'https://web.facebook.com/profile.php?id=61569965529599' },
              ].map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-sm flex items-center justify-center boty-transition"
                  style={{ border: '1px solid rgba(207,223,187,0.25)', color: 'rgba(207,223,187,0.6)' }}
                  aria-label={label}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#CFDFBB'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(207,223,187,0.7)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(207,223,187,0.6)'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(207,223,187,0.25)'; }}
                >
                  <Icon className="w-3.5 h-3.5" strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className={`font-sans text-xs tracking-[0.2em] uppercase font-medium mb-4 ${isAr ? 'font-cairo' : ''}`} style={{ color: '#CFDFBB' }}>{isAr ? footerLinks.shop.ar.title : footerLinks.shop.fr.title}</h3>
            <ul className="space-y-3">
              {footerLinks.shop.items.map((link) => (
                <li key={link.fr}>
                  <Link
                    href={link.href}
                    className={`text-sm boty-transition ${isAr ? 'font-cairo' : ''}`}
                    style={{ color: 'rgba(207,223,187,0.55)' }}
                    onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = '#CFDFBB'}
                    onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = 'rgba(207,223,187,0.55)'}
                  >
                    {isAr ? link.ar : link.fr}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About Links */}
          <div>
            <h3 className={`font-sans text-xs tracking-[0.2em] uppercase font-medium mb-4 ${isAr ? 'font-cairo' : ''}`} style={{ color: '#CFDFBB' }}>{isAr ? footerLinks.about.ar.title : footerLinks.about.fr.title}</h3>
            <ul className="space-y-3">
              {footerLinks.about.items.map((link) => (
                <li key={link.fr}>
                  <Link
                    href={link.href}
                    className={`text-sm boty-transition ${isAr ? 'font-cairo' : ''}`}
                    style={{ color: 'rgba(207,223,187,0.55)' }}
                    onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = '#CFDFBB'}
                    onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = 'rgba(207,223,187,0.55)'}
                  >
                    {isAr ? link.ar : link.fr}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className={`font-sans text-xs tracking-[0.2em] uppercase font-medium mb-4 ${isAr ? 'font-cairo' : ''}`} style={{ color: '#CFDFBB' }}>{isAr ? footerLinks.support.ar.title : footerLinks.support.fr.title}</h3>
            <ul className="space-y-3">
              {footerLinks.support.items.map((link) => (
                <li key={link.fr}>
                  <Link
                    href={link.href}
                    className={`text-sm boty-transition ${isAr ? 'font-cairo' : ''}`}
                    style={{ color: 'rgba(207,223,187,0.55)' }}
                    onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = '#CFDFBB'}
                    onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = 'rgba(207,223,187,0.55)'}
                  >
                    {isAr ? link.ar : link.fr}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10" style={{ borderTop: '1px solid rgba(207,223,187,0.12)' }}>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className={`text-xs tracking-wide ${isAr ? 'font-cairo' : ''}`} style={{ color: 'rgba(207,223,187,0.4)' }}>
              © {new Date().getFullYear()} COSRED. {isAr ? "جميع الحقوق محفوظة." : "Tous droits réservés."}
            </p>
            <div className="flex gap-6">
              {[
                { fr: 'Politique de Confidentialité', ar: 'سياسة الخصوصية' },
                { fr: 'Conditions Générales', ar: 'شروط الاستخدام' }
              ].map(item => (
                <Link key={item.fr} href="/" className={`text-xs tracking-wide boty-transition ${isAr ? 'font-cairo' : ''}`} style={{ color: 'rgba(207,223,187,0.4)' }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = 'rgba(207,223,187,0.8)'}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = 'rgba(207,223,187,0.4)'}
                >
                  {isAr ? item.ar : item.fr}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
