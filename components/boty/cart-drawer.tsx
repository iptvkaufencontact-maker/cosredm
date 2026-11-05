"use client"

import { useRef, useState } from "react"
import { Minus, Plus, Trash2, ShoppingBag, User, Phone, MapPin, Building, Check, Loader2, X, ChevronLeft } from "lucide-react"
import Image from "next/image"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer"
import { useCart } from "./cart-context"
import { useLang } from "./lang-context"
import { WhatsAppButton } from "./whatsapp-button"

type Step = "cart" | "checkout" | "success"

export function CartDrawer() {
  const { items, removeItem, updateQuantity, isOpen, setIsOpen, itemCount, subtotal, clearCart } = useCart()
  const { t, isAr } = useLang()

  const [step, setStep] = useState<Step>("cart")
  const [isLoading, setIsLoading] = useState(false)
  const [orderError, setOrderError] = useState<string | null>(null)
  const [orderSummary, setOrderSummary] = useState<{ nom: string; telephone: string } | null>(null)

  const nomRef = useRef<HTMLInputElement>(null)
  const telRef = useRef<HTMLInputElement>(null)
  const adresseRef = useRef<HTMLInputElement>(null)
  const villeRef = useRef<HTMLInputElement>(null)

  const shipping = 0
  const total = subtotal + shipping

  // Reset to cart when drawer closes
  const handleOpenChange = (open: boolean) => {
    setIsOpen(open)
    if (!open) {
      setTimeout(() => {
        setStep("cart")
        setOrderError(null)
      }, 300)
    }
  }

  const handleCheckout = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (isLoading) return
    setOrderError(null)
    setIsLoading(true)

    // Build product label from all cart items
    const produitLabel = items
      .map(item => `${item.name} x${item.quantity}`)
      .join(" | ")

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nom: nomRef.current?.value ?? "",
          telephone: telRef.current?.value ?? "",
          adresse: adresseRef.current?.value ?? "",
          ville: villeRef.current?.value ?? "",
          produit: produitLabel,
          quantite: itemCount,
          prix: total,
          notes: "",
        }),
      })

      const data: { ok: boolean } = await res.json()

      if (data.ok) {
        setOrderSummary({
          nom: nomRef.current?.value ?? "",
          telephone: telRef.current?.value ?? "",
        })
        setStep("success")
        clearCart()
      } else {
        setOrderError(
          isAr
            ? "حدث خطأ أثناء إرسال طلبك. يرجى المحاولة مرة أخرى."
            : "Une erreur est survenue. Veuillez réessayer."
        )
      }
    } catch {
      setOrderError(
        isAr
          ? "تعذر الاتصال بالخادم. تحقق من اتصالك."
          : "Impossible de contacter le serveur. Vérifiez votre connexion."
      )
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Drawer open={isOpen} onOpenChange={handleOpenChange} direction={isAr ? "left" : "right"}>
      <DrawerContent className="h-full w-full sm:max-w-[440px]">

        {/* ── STEP 1 : CART ─────────────────────────────────────── */}
        {step === "cart" && (
          <>
            <DrawerHeader className="border-b border-border/50 p-6 py-2.5">
              <DrawerTitle className={`font-serif text-2xl ${isAr ? 'font-cairo text-right' : ''}`}>{t("Panier", "السلة")}</DrawerTitle>
              <DrawerDescription className={isAr ? 'text-right font-cairo' : ''}>
                {itemCount} {isAr ? (itemCount === 1 ? 'منتج' : 'منتجات') : (itemCount === 1 ? 'article' : 'articles')}
              </DrawerDescription>
            </DrawerHeader>

            <div className={`flex-1 overflow-y-auto p-6 ${isAr ? 'font-cairo' : ''}`}>
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <ShoppingBag className="w-12 h-12 text-muted-foreground/50 mb-4" />
                  <p className="text-muted-foreground">{t("Votre panier est vide", "سلتك فارغة")}</p>
                  <DrawerClose asChild>
                    <button type="button" className="mt-4 text-primary hover:underline text-sm">
                      {t("Continuer vos achats", "مواصلة التسوق")}
                    </button>
                  </DrawerClose>
                </div>
              ) : (
                <div className="space-y-6">
                  {items.map((item) => (
                    <div key={item.id} className={`flex gap-4 ${isAr ? 'flex-row-reverse' : ''}`}>
                      <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-muted">
                        <Image src={item.image || "/placeholder.svg"} alt={item.name} fill sizes="96px" className="object-cover" />
                      </div>
                      <div className={`flex-1 min-w-0 ${isAr ? 'text-right' : ''}`}>
                        <h3 className="font-serif text-base text-foreground mb-1 font-semibold">{item.name}</h3>
                        <p className="text-muted-foreground mb-3 text-sm">{item.description}</p>
                        <div className={`flex items-center gap-3 ${isAr ? 'justify-end flex-row-reverse' : ''}`}>
                          <div className={`flex items-center border border-border rounded-full ${isAr ? 'flex-row-reverse' : ''}`}>
                            <button type="button" onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className={`w-9 h-9 flex items-center justify-center hover:bg-muted boty-transition ${isAr ? 'rounded-r-full' : 'rounded-l-full'}`}>
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-3 text-sm font-medium min-w-[24px] text-center">{item.quantity}</span>
                            <button type="button" onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className={`w-9 h-9 flex items-center justify-center hover:bg-muted boty-transition ${isAr ? 'rounded-l-full' : 'rounded-r-full'}`}>
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            className="w-10 h-10 flex items-center justify-center rounded-full text-muted-foreground hover:text-destructive hover:bg-destructive/10 active:bg-destructive/20 boty-transition"
                            aria-label={t("Supprimer", "حذف")}
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                      <div className={isAr ? 'text-left' : 'text-right'}>
                        <p className="font-medium text-foreground">{item.price * item.quantity} DH</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {items.length > 0 && (
              <DrawerFooter className={`border-t border-border/50 p-6 gap-4 ${isAr ? 'font-cairo text-right' : ''}`}>
                <div className="space-y-2 text-sm">
                  <div className={`flex justify-between text-muted-foreground ${isAr ? 'flex-row-reverse' : ''}`}>
                    <span>{t("Sous-total", "المجموع الفرعي")}</span>
                    <span>{subtotal} DH</span>
                  </div>
                  <div className={`flex justify-between text-muted-foreground ${isAr ? 'flex-row-reverse' : ''}`}>
                    <span>{t("Livraison", "التوصيل")}</span>
                    <span style={{ color: '#28a745' }}>{t("Gratuite", "مجاني")}</span>
                  </div>
                  <div className={`flex justify-between text-base font-bold text-foreground pt-2 border-t border-border/50 ${isAr ? 'flex-row-reverse' : ''}`}>
                    <span>{t("Total", "الإجمالي")}</span>
                    <span>{total} DH</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setStep("checkout")}
                  className="w-full bg-primary text-primary-foreground py-4 rounded-full font-medium hover:bg-primary/90 boty-transition"
                >
                  {t("Passer la commande", "إتمام الطلب")}
                </button>
                <DrawerClose asChild>
                  <button type="button" className="w-full border border-border text-foreground py-4 rounded-full font-medium hover:bg-muted boty-transition">
                    {t("Continuer vos achats", "مواصلة التسوق")}
                  </button>
                </DrawerClose>
              </DrawerFooter>
            )}
          </>
        )}

        {/* ── STEP 2 : CHECKOUT FORM ────────────────────────────── */}
        {step === "checkout" && (
          <>
            <DrawerHeader className="border-b border-border/50 p-6 py-2.5">
              <div className={`flex items-center gap-3 ${isAr ? 'flex-row-reverse' : ''}`}>
                <button type="button" onClick={() => { setStep("cart"); setOrderError(null) }}
                  className="p-1.5 rounded-full hover:bg-muted boty-transition text-muted-foreground hover:text-foreground">
                  <ChevronLeft className={`w-5 h-5 ${isAr ? 'rotate-180' : ''}`} />
                </button>
                <DrawerTitle className={`font-serif text-2xl ${isAr ? 'font-cairo' : ''}`}>
                  {t("Finaliser la commande", "إتمام الطلب")}
                </DrawerTitle>
              </div>
            </DrawerHeader>

            <div className={`flex-1 overflow-y-auto p-6 ${isAr ? 'font-cairo' : ''}`}>
              {/* Order recap */}
              <div className="bg-muted/40 rounded-2xl p-4 mb-6 border border-border/40">
                <p className={`text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2 ${isAr ? 'text-right normal-case tracking-normal' : ''}`}>
                  {t("Votre commande", "طلبك")}
                </p>
                {items.map(item => (
                  <div key={item.id} className={`flex justify-between text-sm py-1 ${isAr ? 'flex-row-reverse' : ''}`}>
                    <span className="text-foreground">{item.name} <span className="text-muted-foreground">x{item.quantity}</span></span>
                    <span className="font-medium">{item.price * item.quantity} DH</span>
                  </div>
                ))}
                <div className={`flex justify-between text-sm font-bold pt-2 mt-1 border-t border-border/40 ${isAr ? 'flex-row-reverse' : ''}`}>
                  <span>{t("Total", "الإجمالي")}</span>
                  <span className="text-primary">{total} DH</span>
                </div>
              </div>

              {/* Form */}
              <form id="checkout-form" onSubmit={handleCheckout} className="space-y-3">
                <div className="relative">
                  <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-3' : 'left-0 pl-3'} flex items-center pointer-events-none`}>
                    <User className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <input ref={nomRef} type="text" required minLength={3}
                    className={`w-full bg-background border border-border/50 rounded-lg ${isAr ? 'pr-10 pl-4 text-right' : 'pl-10 pr-4'} py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm`}
                    placeholder={isAr ? "الاسم الكامل" : "Nom complet"} />
                </div>
                <div className="relative">
                  <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-3' : 'left-0 pl-3'} flex items-center pointer-events-none`}>
                    <Phone className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <input ref={telRef} type="tel" required
                    className={`w-full bg-background border border-border/50 rounded-lg ${isAr ? 'pr-10 pl-4' : 'pl-10 pr-4'} py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm`}
                    placeholder="06XXXXXXXX" dir="ltr" />
                </div>
                <div className="relative">
                  <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-3' : 'left-0 pl-3'} flex items-center pointer-events-none`}>
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <input ref={adresseRef} type="text" required
                    className={`w-full bg-background border border-border/50 rounded-lg ${isAr ? 'pr-10 pl-4 text-right' : 'pl-10 pr-4'} py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm`}
                    placeholder={isAr ? "الحي أو العنوان" : "Quartier / Adresse"} />
                </div>
                <div className="relative">
                  <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-3' : 'left-0 pl-3'} flex items-center pointer-events-none`}>
                    <Building className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <input ref={villeRef} type="text" required
                    className={`w-full bg-background border border-border/50 rounded-lg ${isAr ? 'pr-10 pl-4 text-right' : 'pl-10 pr-4'} py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm`}
                    placeholder={isAr ? "المدينة" : "Ville"} />
                </div>

                {orderError && (
                  <div className={`flex items-start gap-2 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-600 dark:text-red-400 text-sm ${isAr ? 'flex-row-reverse text-right' : ''}`}>
                    <X className="w-4 h-4 mt-0.5 shrink-0" />
                    <span>{orderError}</span>
                  </div>
                )}
              </form>
            </div>

            <DrawerFooter className="border-t border-border/50 p-6">
              <div className={`flex justify-between items-center mb-4 ${isAr ? 'flex-row-reverse font-cairo' : ''}`}>
                <span className="text-sm text-muted-foreground">{t("Paiement à la livraison", "الدفع عند الاستلام")}</span>
                <span className="text-xl font-black text-primary">{total} DH</span>
              </div>
              <button
                type="submit"
                form="checkout-form"
                disabled={isLoading}
                className={`w-full inline-flex items-center justify-center gap-2 py-4 rounded-xl text-lg font-bold boty-transition ${isAr ? 'flex-row-reverse font-cairo' : ''} ${
                  isLoading ? "bg-primary/70 text-primary-foreground cursor-not-allowed" : "bg-primary text-primary-foreground hover:bg-primary/90"
                }`}
              >
                {isLoading ? (
                  <><Loader2 className="w-5 h-5 animate-spin" />{isAr ? "جارٍ الإرسال..." : "Envoi en cours…"}</>
                ) : (
                  isAr ? "تأكيد الطلب الآن" : "Confirmer la commande"
                )}
              </button>
              <WhatsAppButton />
            </DrawerFooter>
          </>
        )}

        {/* ── STEP 3 : SUCCESS ──────────────────────────────────── */}
        {step === "success" && orderSummary && (
          <div className={`flex flex-col items-center justify-center h-full p-8 text-center ${isAr ? 'font-cairo' : ''}`}>
            {/* Checkmark */}
            <div className="mb-6 flex items-center justify-center rounded-full"
              style={{ width: 80, height: 80, background: 'linear-gradient(135deg, var(--primary) 0%, #7cb95a 100%)', boxShadow: '0 8px 24px rgba(74,106,52,0.35)' }}>
              <Check className="w-10 h-10 text-white" strokeWidth={3} />
            </div>

            <h2 className={`text-2xl font-bold text-foreground mb-2 ${isAr ? '' : 'font-serif'}`}>
              {isAr ? 'شكراً لك !' : 'Merci pour votre commande !'}
            </h2>
            <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
              {isAr ? 'تم تسجيل طلبك بنجاح. سيتصل بك فريقنا خلال ' : 'Votre commande a bien été enregistrée. Notre équipe vous contactera dans '}
              <span className="font-bold text-primary">48h</span>
              {isAr ? ' لتأكيد التوصيل.' : ' pour confirmer la livraison.'}
            </p>

            {/* Summary card */}
            <div className="bg-muted/40 rounded-2xl p-4 w-full mb-6 text-left border border-border/40">
              <div className={`flex justify-between py-1.5 text-sm ${isAr ? 'flex-row-reverse' : ''}`}>
                <span className="text-muted-foreground">{isAr ? 'الاسم' : 'Nom'}</span>
                <span className="font-semibold text-foreground">{orderSummary.nom}</span>
              </div>
              <div className={`flex justify-between py-1.5 text-sm ${isAr ? 'flex-row-reverse' : ''}`}>
                <span className="text-muted-foreground">{isAr ? 'الهاتف' : 'Téléphone'}</span>
                <span className="font-semibold text-foreground" dir="ltr">{orderSummary.telephone}</span>
              </div>
              <div className={`flex justify-between py-1.5 text-sm ${isAr ? 'flex-row-reverse' : ''}`}>
                <span className="text-muted-foreground">{isAr ? 'التوصيل' : 'Livraison'}</span>
                <span className="font-semibold" style={{ color: '#28a745' }}>{isAr ? 'مجاني' : 'Gratuite'}</span>
              </div>
            </div>

            <div className={`flex items-center justify-center gap-2 rounded-xl px-4 py-3 mb-8 text-sm font-medium w-full ${isAr ? 'flex-row-reverse' : ''}`}
              style={{ backgroundColor: 'rgba(74,106,52,0.08)', color: 'var(--primary)' }}>
              <span>🚚</span>
              <span>{isAr ? 'التوصيل مجاني في جميع أنحاء المغرب خلال 48 ساعة' : 'Livraison gratuite partout au Maroc sous 48h'}</span>
            </div>

            <DrawerClose asChild>
              <button type="button"
                className="w-full py-3.5 rounded-xl font-bold text-primary-foreground boty-transition"
                style={{ background: 'linear-gradient(135deg, var(--primary) 0%, #7cb95a 100%)' }}>
                {isAr ? 'حسناً، شكراً !' : 'Super, merci !'}
              </button>
            </DrawerClose>
          </div>
        )}

      </DrawerContent>
    </Drawer>
  )
}
