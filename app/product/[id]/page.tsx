"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { useParams } from "next/navigation"
import { ChevronLeft, Minus, Plus, ChevronDown, Leaf, Heart, Award, Recycle, Star, Check, User, Phone, MapPin, Building, X, ShoppingCart, Loader2 } from "lucide-react"
import { Header } from "@/components/boty/header"
import { Footer } from "@/components/boty/footer"
import { useLang } from "@/components/boty/lang-context"
import { WhatsAppButton } from "@/components/boty/whatsapp-button"

const products: Record<string, {
  id: string
  name: string
  tagline: string
  description: string
  price: number
  originalPrice: number | null
  image: string
  sizes: string[]
  details: string
  howToUse: string
  ingredients: string
  delivery: string
}> = {
  "cosred-pack-complet": {
    id: "cosred-pack-complet",
    name: "Pack Anti-Chute Complet + Sérum Nutrition Cadeau",
    tagline: "Le rituel complet contre la chute des cheveux",
    description: "Un pack tout-en-un qui combine notre Shampo, Huile et Masque Anti-Chute, avec un Sérum Nutrition Cheveux en cadeau. Une solution complète pour fortifier, nourrir et régénérer vos cheveux dès la première utilisation.",
    price: 290,
    originalPrice: null,
    image: "https://ik.imagekit.io/p8m8ubkzs/new%20cosred/Gamme%20capillaire%20COsRED%20Maroc%20au%20naturel.png",
    sizes: ["Pack x3"],
    details: "Ce pack contient : 1 Shampo Anti-Chute (200ml) + 1 Huile Anti-Chute (50ml) + 1 Masque Capillaire (200ml) + 1 Sérum Nutrition Cheveux en cadeau. Formulé avec des ingrédients 100% naturels, ce trio agit en synergie pour stopper la chute, renforcer les racines et redonner éclat et vitalité à vos cheveux. Résultats visibles dès 4 semaines d'utilisation.",
    howToUse: "1. Appliquer le Shampo sur cheveux mouillés, masser et rincer. 2. Appliquer l'Huile sur le cuir chevelu, masser et laisser poser 30 min. 3. Appliquer le Masque après shampooing, laisser poser 10-15 min et rincer. Utiliser 2 à 3 fois par semaine pour de meilleurs résultats.",
    ingredients: "Shampo : Aqua, Coco-Glucoside, Argan Oil, Rosemary Extract. Huile : Argania Spinosa Kernel Oil, Ricinus Communis Oil, Rosmarinus Officinalis Oil. Masque : Aqua, Butyrospermum Parkii Butter, Argan Oil, Keratin, Panthenol.",
    delivery: "Livraison gratuite au Maroc. Toutes les commandes sont expédiées dans un délai de 1 à 2 jours ouvrables. Retours acceptés dans les 7 jours si le produit est non ouvert."
  },
  "cosred-masque": {
    id: "cosred-masque",
    name: "Masque Capillaire",
    tagline: "Soin profond et réparation intense",
    description: "Un masque capillaire riche et nourrissant, formulé pour réparer les cheveux abîmés, renforcer les fibres capillaires et apporter une hydratation intense du cuir chevelu jusqu'aux pointes.",
    price: 180,
    originalPrice: null,
    image: "https://ik.imagekit.io/7hhtukh2m/cosred%202/prd%203%20mask_16_11zon.webp?updatedAt=1794434291486",
    sizes: ["200ml"],
    details: "Le Masque Capillaire COSRED est enrichi en beurre de karité, huile d'argan et kératine végétale. Il pénètre au cœur de la fibre capillaire pour réparer les dommages, réduire la casse et apporter force et brillance. Convient à tous types de cheveux, particulièrement les cheveux secs, cassants ou traités chimiquement.",
    howToUse: "Après le shampooing, appliquer généreusement sur les cheveux humides en insistant sur les longueurs et les pointes. Laisser poser 10 à 15 minutes. Rincer abondamment. Utiliser 1 à 2 fois par semaine.",
    ingredients: "Aqua, Butyrospermum Parkii Butter, Argania Spinosa Kernel Oil, Hydrolyzed Keratin, Panthenol, Glycerin, Cetearyl Alcohol, Behentrimonium Chloride, Rosmarinus Officinalis Leaf Extract, Tocopherol.",
    delivery: "Livraison gratuite au Maroc. Toutes les commandes sont expédiées dans un délai de 1 à 2 jours ouvrables. Retours acceptés dans les 7 jours si le produit est non ouvert."
  },
  "cosred-shampo": {
    id: "cosred-shampo",
    name: "Shampo Anti-Chute",
    tagline: "Nettoie en douceur et fortifie les racines",
    description: "Un shampooing doux et efficace, spécialement formulé pour lutter contre la chute des cheveux. Il nettoie le cuir chevelu en profondeur tout en renforçant les racines et en stimulant la croissance capillaire.",
    price: 180,
    originalPrice: null,
    image: "https://ik.imagekit.io/7hhtukh2m/cosred%202/prd%202%20champo_15_11zon.webp?updatedAt=1794434289003",
    sizes: ["200ml"],
    details: "Le Shampo Anti-Chute COSRED est enrichi en extraits de romarin, huile de ricin et biotine. Il stimule la microcirculation du cuir chevelu, renforce les bulbes pileux et réduit la chute dès les premières utilisations. Sa formule douce, sans sulfates agressifs, convient à tous les types de cheveux et peut être utilisée quotidiennement.",
    howToUse: "Appliquer sur cheveux mouillés, masser doucement le cuir chevelu pendant 2 à 3 minutes pour activer la circulation. Rincer abondamment. Répéter si nécessaire. Peut être utilisé quotidiennement.",
    ingredients: "Aqua, Coco-Glucoside, Glycerin, Rosmarinus Officinalis Leaf Extract, Ricinus Communis Seed Oil, Biotin, Caffeine, Niacinamide, Panthenol, Aloe Barbadensis Leaf Juice, Citric Acid, Potassium Sorbate.",
    delivery: "Livraison gratuite au Maroc. Toutes les commandes sont expédiées dans un délai de 1 à 2 jours ouvrables. Retours acceptés dans les 7 jours si le produit est non ouvert."
  },
  "cosred-huile-anti-chute": {
    id: "cosred-huile-anti-chute",
    name: "HUILE Anti-Chute",
    tagline: "Hydratante, Fortifiante, Nourrissante",
    description: "Une huile capillaire précieuse, 100% naturelle, qui nourrit en profondeur le cuir chevelu, renforce les racines et prévient la chute des cheveux. Formulée avec les meilleurs extraits botaniques du Maroc.",
    price: 180,
    originalPrice: null,
    image: "https://ik.imagekit.io/7hhtukh2m/cosred%202/imag%20prd%201_17_11zon.webp?updatedAt=1794434289120",
    sizes: ["50ml"],
    details: "L'Huile Anti-Chute COSRED combine l'huile d'argan marocaine, l'huile de ricin et l'huile essentielle de romarin pour un soin capillaire complet. Elle pénètre rapidement sans alourdir les cheveux, stimule la croissance capillaire et apporte brillance et souplesse. Idéale pour les massages du cuir chevelu avant chaque shampooing.",
    howToUse: "Verser quelques gouttes dans la paume, frotter les mains et masser doucement le cuir chevelu en mouvements circulaires pendant 5 minutes. Laisser poser au minimum 30 minutes (ou toute une nuit pour un soin intensif). Rincer avec le Shampo Anti-Chute COSRED.",
    ingredients: "Argania Spinosa Kernel Oil, Ricinus Communis Seed Oil, Rosmarinus Officinalis Leaf Oil, Lavandula Angustifolia Oil, Tocopherol (Vitamin E), Cedrus Atlantica Bark Oil, Thymus Vulgaris Oil.",
    delivery: "Livraison gratuite au Maroc. Toutes les commandes sont expédiées dans un délai de 1 à 2 jours ouvrables. Retours acceptés dans les 7 jours si le produit est non ouvert."
  },
  "cosred-anti-acne": {
    id: "cosred-anti-acne",
    name: "Soin Anti-Acné",
    tagline: "Traitement ciblé et efficace pour une peau nette",
    description: "Une crème purifiante et apaisante qui cible les imperfections, réduit les rougeurs et prévient l'apparition de nouveaux boutons sans assécher la peau.",
    price: 180,
    originalPrice: 300,
    image: "https://ik.imagekit.io/p8m8ubkzs/new%20cosred/cosred-anti-acne-creme-sage-big-1080_2_11zon.webp",
    sizes: ["50ml"],
    details: "Le Soin Anti-Acné COSRED est formulé avec de l'acide salicylique naturel, de l'huile d'arbre à thé et de l'extrait de sauge. Il désobstrue les pores, régule l'excès de sébum et favorise la cicatrisation. Résultat : un grain de peau affiné et un teint unifié.",
    howToUse: "Appliquer matin et soir sur une peau préalablement nettoyée. Masser doucement sur l'ensemble du visage en insistant sur les zones à imperfections. Peut être utilisé sous le maquillage.",
    ingredients: "Aqua, Salicylic Acid (Natural), Melaleuca Alternifolia Leaf Oil, Salvia Officinalis Extract, Niacinamide, Zinc PCA, Aloe Barbadensis Leaf Juice, Glycerin.",
    delivery: "Livraison gratuite au Maroc. Toutes les commandes sont expédiées dans un délai de 1 à 2 jours ouvrables. Retours acceptés dans les 7 jours si le produit est non ouvert."
  },
  "cosred-deodorant-fruits-rouges": {
    id: "cosred-deodorant-fruits-rouges",
    name: "Déodorant Fruits Rouges",
    tagline: "Protection fraîcheur 24h au parfum fruité",
    description: "Un déodorant 100% naturel sans sels d'aluminium, qui neutralise efficacement les odeurs tout en laissant un parfum gourmand et rafraîchissant de fruits rouges.",
    price: 180,
    originalPrice: null,
    image: "https://ik.imagekit.io/7hhtukh2m/cosred%202/cosred-deodorant-fruits-rouges-1080_7_11zon.webp?updatedAt=1794434290398",
    sizes: ["50ml"],
    details: "Formulé avec du bicarbonate de soude naturel, de l'amidon de maïs et des huiles essentielles, ce déodorant absorbe l'humidité et empêche le développement des bactéries responsables des mauvaises odeurs. Sa texture fondante ne laisse aucune trace blanche.",
    howToUse: "Appliquer une noisette de produit sur des aisselles propres et sèches. Masser doucement jusqu'à absorption complète.",
    ingredients: "Cocos Nucifera Oil, Sodium Bicarbonate, Zea Mays Starch, Butyrospermum Parkii Butter, Berry Extract Parfum (Natural), Tocopherol.",
    delivery: "Livraison gratuite au Maroc. Toutes les commandes sont expédiées dans un délai de 1 à 2 jours ouvrables. Retours acceptés dans les 7 jours si le produit est non ouvert."
  },
  "cosred-deodorant-citron-menthe": {
    id: "cosred-deodorant-citron-menthe",
    name: "Déodorant Citron Menthe",
    tagline: "Fraîcheur intense et purifiante",
    description: "Un déodorant naturel formulé sans sels d'aluminium pour une protection longue durée. Son parfum pétillant de citron et de menthe apporte une sensation de fraîcheur immédiate.",
    price: 180,
    originalPrice: null,
    image: "https://ik.imagekit.io/7hhtukh2m/cosred%202/cosred-deodorant-citron-menthe-1080_6_11zon.webp?updatedAt=1794434291264",
    sizes: ["50ml"],
    details: "Ce déodorant solide fond au contact de la peau. Il est enrichi en huiles essentielles de citron purifiant et de menthe poivrée rafraîchissante. Une formule saine et efficace pour toute la journée, tout en respectant le processus naturel de transpiration.",
    howToUse: "Prélever une petite quantité et appliquer sur les aisselles. Masser délicatement pour faire pénétrer.",
    ingredients: "Cocos Nucifera Oil, Sodium Bicarbonate, Zea Mays Starch, Butyrospermum Parkii Butter, Citrus Limon Peel Oil, Mentha Piperita Oil, Tocopherol.",
    delivery: "Livraison gratuite au Maroc. Toutes les commandes sont expédiées dans un délai de 1 à 2 jours ouvrables. Retours acceptés dans les 7 jours si le produit est non ouvert."
  },
  "cosred-deodorants-sage-duo": {
    id: "cosred-deodorants-sage-duo",
    name: "Déodorant Sage Duo",
    tagline: "Le duo naturel à la sauge pour une fraîcheur durable",
    description: "Un pack duo de déodorants naturels 100% sans sels d'aluminium, enrichis à l'huile essentielle de sauge purifiante. Protège efficacement contre les mauvaises odeurs tout en prenant soin de votre peau.",
    price: 350,
    originalPrice: null,
    image: "https://ik.imagekit.io/7hhtukh2m/cosred%202/cosred-deodorants-sage-duo-1080_8_11zon.webp?updatedAt=1794434291016",
    sizes: ["Duo x2"],
    details: "Ce pack duo contient 2 déodorants naturels à la sauge. Formulés avec du bicarbonate de soude naturel, de l'amidon de maïs et de l'huile essentielle de sauge, ils absorbent l'humidité et neutralisent les bactéries responsables des mauvaises odeurs. Texture fondante, sans traces blanches. Idéal pour toute la famille.",
    howToUse: "Appliquer une noisette de produit sur des aisselles propres et sèches. Masser doucement jusqu'à absorption complète. Utiliser matin et soir pour une protection optimale.",
    ingredients: "Cocos Nucifera Oil, Sodium Bicarbonate, Zea Mays Starch, Butyrospermum Parkii Butter, Salvia Officinalis (Sage) Oil, Tocopherol.",
    delivery: "Livraison gratuite au Maroc. Toutes les commandes sont expédiées dans un délai de 1 à 2 jours ouvrables. Retours acceptés dans les 7 jours si le produit est non ouvert."
  },
  "cosred-pack-ouverture-peau": {
    id: "cosred-pack-ouverture-peau",
    name: "Pack Ouverture de Peau",
    tagline: "Le kit complet pour une peau claire et lumineuse",
    description: "Un pack complet d'ouverture de peau qui nettoie en profondeur, élimine les cellules mortes et unifie le teint. Une routine complète pour révéler une peau nette, douce et éclatante dès les premières utilisations.",
    price: 280,
    originalPrice: 350,
    image: "https://ik.imagekit.io/p8m8ubkzs/new%20cosred/pack%20lbechra_14_11zon.webp",
    sizes: ["Pack x3"],
    details: "Ce pack contient un ensemble complet de soins pour l'ouverture et l'éclaircissement de la peau : une crème ouvrante, un gommage exfoliant doux et un savon clarifiant. Formulés avec des ingrédients 100% naturels, ils agissent en synergie pour débarrasser la peau des impuretés, éliminer les cellules mortes et uniformiser le teint. Convient à toutes les zones du corps et du visage. Résultats visibles dès 2 semaines d'utilisation.",
    howToUse: "1. Nettoyer la peau à l'eau tiède. 2. Appliquer le gommage une fois par semaine en massant doucement afin d'éliminer les cellules mortes. 3. Appliquer la crème ouvrante sur les zones concernées en massant jusqu'à absorption complète. 4. Utiliser le savon clarifiant matin et soir. Protéger impérativement la peau du soleil pendant le traitement.",
    ingredients: "Aqua, Butyrospermum Parkii Butter, Glycerin, Argania Spinosa Kernel Oil, Sodium Bicarbonate, Zea Mays Starch, Citrus Limon Peel Oil, Carica Papaya Extract, Niacinamide, Panthenol, Tocopherol.",
    delivery: "Livraison gratuite au Maroc. Toutes les commandes sont expédiées dans un délai de 1 à 2 jours ouvrables. Retours acceptés dans les 7 jours si le produit est non ouvert."
  }
}

const bundleOffers: Record<string, { bundle2: number; savings: number }> = {
  "cosred-pack-complet": { bundle2: 550, savings: 30 },
  "cosred-anti-acne": { bundle2: 350, savings: 10 },
  "cosred-pack-ouverture-peau": { bundle2: 550, savings: 10 }
}

const benefits = [
  { icon: Leaf, label: { fr: "100% Naturel", ar: "100٪ طبيعي" } },
  { icon: Heart, label: { fr: "Sans Cruauté", ar: "بدون قسوة" } },
  { icon: Recycle, label: { fr: "Éco-Responsable", ar: "صديق للبيئة" } },
  { icon: Award, label: { fr: "Approuvé par des Experts", ar: "موثوق من الخبراء" } }
]

type AccordionSection = "details" | "howToUse" | "ingredients" | "delivery"

export default function ProductPage() {
  const params = useParams()
  const productId = params.id as string
  const product = products[productId] || products["cosred-pack-complet"]
  const { t, isAr } = useLang()

  const [selectedSize, setSelectedSize] = useState(product.sizes[0])
  const [quantity, setQuantity] = useState(1)
  const [openAccordion, setOpenAccordion] = useState<AccordionSection | null>("details")
  const [isAdded, setIsAdded] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [orderError, setOrderError] = useState<string | null>(null)
  const [showPopup, setShowPopup] = useState(false)
  const [orderSummary, setOrderSummary] = useState<{ nom: string; telephone: string } | null>(null)

  const nomRef = useRef<HTMLInputElement>(null)
  const telRef = useRef<HTMLInputElement>(null)
  const adresseRef = useRef<HTMLInputElement>(null)
  const villeRef = useRef<HTMLInputElement>(null)

  const bundle = bundleOffers[productId] ?? null
  const orderTotal = bundle
    ? Math.floor(quantity / 2) * bundle.bundle2 + (quantity % 2) * product.price
    : product.price * quantity

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [productId])

  const toggleAccordion = (section: AccordionSection) => {
    setOpenAccordion(openAccordion === section ? null : section)
  }

  const handleOrderSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (isLoading || isAdded) return

    setOrderError(null)
    setIsLoading(true)

    const produitLabel = `${isAr ? arData.name : product.name} — ${selectedSize}`
    const totalPrice = orderTotal

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nom: nomRef.current?.value ?? '',
          telephone: telRef.current?.value ?? '',
          adresse: adresseRef.current?.value ?? '',
          ville: villeRef.current?.value ?? '',
          produit: produitLabel,
          quantite: quantity,
          prix: totalPrice,
          notes: '',
        }),
      })

      const data: { ok: boolean; id?: number | string; error?: string } = await res.json()

      if (data.ok) {
        setIsAdded(true)
        setOrderSummary({
          nom: nomRef.current?.value ?? '',
          telephone: telRef.current?.value ?? '',
        })
        setShowPopup(true)
      } else {
        setOrderError(
          isAr
            ? 'حدث خطأ أثناء إرسال طلبك. يرجى المحاولة مرة أخرى.'
            : 'Une erreur est survenue lors de l\'envoi de votre commande. Veuillez réessayer.'
        )
      }
    } catch {
      setOrderError(
        isAr
          ? 'تعذر الاتصال بالخادم. يرجى التحقق من اتصالك بالإنترنت والمحاولة مرة أخرى.'
          : 'Impossible de contacter le serveur. Vérifiez votre connexion et réessayez.'
      )
    } finally {
      setIsLoading(false)
    }
  }

  const accordionItems: { key: AccordionSection; title: { fr: string; ar: string }; content: string }[] = [
    { key: "details", title: { fr: "Détails", ar: "التفاصيل" }, content: product.details },
    { key: "howToUse", title: { fr: "Mode d'emploi", ar: "طريقة الاستخدام" }, content: product.howToUse },
    { key: "ingredients", title: { fr: "Ingrédients", ar: "المكونات" }, content: product.ingredients },
    { key: "delivery", title: { fr: "Livraison & Retours", ar: "التوصيل والإرجاع" }, content: product.delivery }
  ]

  const productAR: Record<string, { name: string; tagline: string; description: string; details: string; howToUse: string; ingredients: string; delivery: string }> = {
    "cosred-pack-complet": {
      name: "باقة مكافحة التساقط الكاملة + سيروم تغذية الشعر هدية",
      tagline: "الروتين الكامل لمكافحة تساقط الشعر",
      description: "باقة كل في واحد تجمع بين شامبو وزيت وقناع مضاد للتساقط، مع سيروم تغذية الشعر هدية. حل متكامل لتقوية وتغذية وتجديد شعرك منذ أول استخدام.",
      details: "تحتوي هذه الباقة على: 1 شامبو مضاد للتساقط (200 مل) + 1 زيت مضاد للتساقط (50 مل) + 1 قناع للشعر (200 مل) + 1 سيروم تغذية الشعر هدية. مصممة بمكونات طبيعية 100٪، يعمل هذا الثلاثي بتناغم لوقف التساقط، تقوية الجذور وإعادة اللمعان والحيوية لشعرك. نتائج واضحة منذ 4 أسابيع من الاستخدام.",
      howToUse: "1. ضعي الشامبو على الشعر المبلل، دلكي واشطفي. 2. ضعي الزيت على فروة الرأس، دلكي واتركيه 30 دقيقة. 3. ضعي القناع بعد الشامبو، اتركيه 10-15 دقيقة واشطفي. استخدمي 2 إلى 3 مرات في الأسبوع لنتائج أفضل.",
      ingredients: "الشامبو : ماء، كوكو غلوكوسيد، زيت الأرغان، مستخلص إكليل الجبل. الزيت : زيت نواة الأرغان، زيت الخروع، زيت إكليل الجبل. القناع : ماء، زبدة الشيا، زيت الأرغان، كيراتين، بانثينول.",
      delivery: "توصيل مجاني بالمغرب. جميع الطلبات تشحن خلال 1 إلى 2 أيام عمل. الإرجاع مقبول خلال 7 أيام إذا كان المنتج غير مفتوح."
    },
    "cosred-masque": {
      name: "قناع للشعر",
      tagline: "عناية عميقة وإصلاح مكثف",
      description: "قناع شعر غني ومغذٍ، مصمم لإصلاح الشعر التالف، تقوية ألياف الشعر وإعطاء ترطيب عميق من فروة الرأس حتى الأطراف.",
      details: "قناع الشعر COSRED غني بزبدة الشيا وزيت الأرغان والكيراتين النباتي. يخترق قلب ألياف الشعر لإصلاح التلف، تقليل التقصف وإعطاء القوة واللمعان. يناسب كل أنواع الشعر، خاصة الشعر الجاف، الهش أو المعالج كيميائياً.",
      howToUse: "بعد الشامبو، ضعي بوفرة على الشعر الرطب مع التركيز على الأطوال والأطراف. اتركيه 10 إلى 15 دقيقة. اشطفي جيداً. استخدمي مرة أو مرتين في الأسبوع.",
      ingredients: "ماء، زبدة الشيا، زيت نواة الأرغان، كيراتين متحلل مائوياً، بانثينول، جليسرين، كيتياريل الكحول، كلوريد بهنتريمونيوم، مستخلص أوراق إكليل الجبل، توكوفيرول.",
      delivery: "توصيل مجاني بالمغرب. جميع الطلبات تشحن خلال 1 إلى 2 أيام عمل. الإرجاع مقبول خلال 7 أيام إذا كان المنتج غير مفتوح."
    },
    "cosred-shampo": {
      name: "شامبو مضاد للتساقط",
      tagline: "ينظف بلطف ويقوي الجذور",
      description: "شامبو لطيف وفعال، مصمم خصيصاً لمكافحة تساقط الشعر. ينظف فروة الرأس بعمق مع تقوية الجذور وتحفيز نمو الشعر.",
      details: "شامبو مضاد للتساقط COSRED غني بمستخلصات إكليل الجبل وزيت الخروع والبيوتين. يحفز الدورة الدموية بفروة الرأس، يقوي بصيلات الشعر ويقلل التساقط منذ الاستخدامات الأولى. تركيبته اللطيفة، خالية من الكبريتات القاسية، تناسب كل أنواع الشعر ويمكن استخدامها يومياً.",
      howToUse: "ضعي على الشعر المبلل، دلكي فروة الرأس بلطف لمدة 2 إلى 3 دقائق لتفعيل الدورة الدموية. اشطفي جيداً. كرري إذا لزم الأمر. يمكن استخدامه يومياً.",
      ingredients: "ماء، كوكو غلوكوسيد، جليسرين، مستخلص أوراق إكليل الجبل، زيت بذور الخروع، بيوتين، كافيين، نياسيناميد، بانثينول، عصارة أوراق الألوفيرا، حمض الستريك، بوتاسيوم سوربات.",
      delivery: "توصيل مجاني بالمغرب. جميع الطلبات تشحن خلال 1 إلى 2 أيام عمل. الإرجاع مقبول خلال 7 أيام إذا كان المنتج غير مفتوح."
    },
    "cosred-huile-anti-chute": {
      name: "زيت مضاد للتساقط",
      tagline: "مرطب، مقوٍ، مغذي",
      description: "زيت شعر ثمين، طبيعي 100٪، يغذي فروة الرأس بعمق، يقوي الجذور ويمنع تساقط الشعر. مصمم بأفضل المستخلصات النباتية المغربية.",
      details: "زيت مضاد للتساقط COSRED يجمع بين زيت الأرغان المغربي، زيت الخروع وزيت إكليل الجبل العطري لعناية شعر متكاملة. يخترق بسرعة دون إثقال الشعر، يحفز نمو الشعر ويعطي بريقاً ومرونة. مثالي لتدليك فروة الرأس قبل كل شامبو.",
      howToUse: "صبحي بضع قطرات في راحة اليد، افركي يديك ودلكي فروة الرأس بلطف بحركات دائرية لمدة 5 دقائق. اتركيه لمدة لا تقل عن 30 دقيقة (أو طوال الليل كعناية مكثفة). اشطفي بشامبو مضاد للتساقط COSRED.",
      ingredients: "زيت نواة الأرغان، زيت بذور الخروع، زيت أوراق إكليل الجبل، زيت الخزامى، توكوفيرول (فيتامين E)، زيت لحاء الأرز الأطلسي، زيت الزعتر.",
      delivery: "توصيل مجاني بالمغرب. جميع الطلبات تشحن خلال 1 إلى 2 أيام عمل. الإرجاع مقبول خلال 7 أيام إذا كان المنتج غير مفتوح."
    },
    "cosred-anti-acne": {
      name: "كريم مكافحة حب الشباب",
      tagline: "علاج موجه وفعال لبشرة نقية",
      description: "كريم منقي ومهدئ يستهدف العيوب، يقلل الاحمرار ويمنع ظهور حبوب جديدة دون تجفيف البشرة.",
      details: "كريم مكافحة حب الشباب COSRED مصمم بحمض الساليسيليك الطبيعي، زيت شجرة الشاي ومستخلص الميرمية. ينقي المسام، ينظم فائض الزيوت ويسرع التجدد. النتيجة: ملمس بشرة أنعم ولون متجانس.",
      howToUse: "ضعي صباحاً ومساءً على بشرة نظيفة مسبقاً. دلكي بلطف على كامل الوجه مع التركيز على المناطق التي تحتوي على عيوب. يمكن استخدامه تحت المكياج.",
      ingredients: "ماء، حمض الساليسيليك (طبيعي)، زيت أوراق شجرة الشاي، مستخلص الميرمية، نياسيناميد، زنك PCA، عصارة أوراق الألوفيرا، جليسرين.",
      delivery: "توصيل مجاني بالمغرب. جميع الطلبات تشحن خلال 1 إلى 2 أيام عمل. الإرجاع مقبول خلال 7 أيام إذا كان المنتج غير مفتوح."
    },
    "cosred-deodorant-fruits-rouges": {
      name: "مزيل عرق الفواكه الحمراء",
      tagline: "حماية انتعاش 24 ساعة برائحة الفواكه",
      description: "مزيل عرق طبيعي 100٪ خالٍ من أملاح الألومينيوم، يوازي الروائح بفعالية مع ترك رائحة لذيذة ومنعشة من الفواكه الحمراء.",
      details: "مصمم ببيكربونات الصودا الطبيعية ونشا الذرة والزيوت العطرية، هذا المزيل للعرق يمتص الرطوبة ويمنع تكاثر البكتيريا المسببة للروائح الكريهة. ملمسه الذائب لا يترك أي أثر أبيض.",
      howToUse: "ضعي حبة كستناء من المنتج على إبطين نظيفين وجافين. دلكي بلطف حتى الامتصاص الكامل.",
      ingredients: "زيت جوز الهند، بيكربونات الصودا، نشا الذرة، زبدة الشيا، عطر مستخلص التوت (طبيعي)، توكوفيرول.",
      delivery: "توصيل مجاني بالمغرب. جميع الطلبات تشحن خلال 1 إلى 2 أيام عمل. الإرجاع مقبول خلال 7 أيام إذا كان المنتج غير مفتوح."
    },
    "cosred-deodorant-citron-menthe": {
      name: "مزيل عرق الليمون والنعناع",
      tagline: "انتعاش قوي ومنقي",
      description: "مزيل عرق طبيعي خالٍ من أملاح الألومينيوم لحماية طويلة الأمد. رائحته الفواحة من الليمون والنعناع تعطي إحساس فوري بالانتعاش.",
      details: "هذا المزيل الصلب يذوب عند ملامسة البشرة. غني بالزيوت العطرية من الليمون المنقي والنعناع الفلفلي المنعش. صيغة صحية وفعالة طوال اليوم، مع احترام العملية الطبيعية للتعرق.",
      howToUse: "خذ كمية صغيرة وضعيها على الإبطين. دلكي بلطف لامتصاصه.",
      ingredients: "زيت جوز الهند، بيكربونات الصودا، نشا الذرة، زبدة الشيا، زيت قشور الليمون، زيت النعناع الفلفلي، توكوفيرول.",
      delivery: "توصيل مجاني بالمغرب. جميع الطلبات تشحن خلال 1 إلى 2 أيام عمل. الإرجاع مقبول خلال 7 أيام إذا كان المنتج غير مفتوح."
    },
    "cosred-deodorants-sage-duo": {
      name: "ثنائي مزيل العرق بالمريمية",
      tagline: "الثنائي الطبيعي بالمريمية لانتعاش دائم",
      description: "باقة ثنائية من مزيلات العرق الطبيعية 100٪ الخالية من أملاح الألومينيوم، مُعززة بزيت المريمية المنقي. تحمي بفعالية من الروائح الكريهة مع العناية ببشرتك.",
      details: "تحتوي هذه الباقة الثنائية على مزيلَي عرق طبيعيَّين بالمريمية. مصاغَان ببيكربونات الصودا الطبيعية ونشا الذرة وزيت المريمية العطري، يمتصان الرطوبة ويحيّدان البكتيريا المسببة للروائح. ملمس ناعم لا يترك آثاراً بيضاء. مثالي للعائلة بأكملها.",
      howToUse: "ضعي حبة كستناء من المنتج على إبطين نظيفين وجافين. دلكي بلطف حتى الامتصاص الكامل. استخدمي صباحاً ومساءً لحماية مثالية.",
      ingredients: "زيت جوز الهند، بيكربونات الصودا، نشا الذرة، زبدة الشيا، زيت المريمية العطري، توكوفيرول.",
      delivery: "توصيل مجاني بالمغرب. جميع الطلبات تشحن خلال 1 إلى 2 أيام عمل. الإرجاع مقبول خلال 7 أيام إذا كان المنتج غير مفتوح."
    },
    "cosred-pack-ouverture-peau": {
      name: "باقة تفتيح البشرة",
      tagline: "الطقم الكامل لبشرة صافية ومشرقة",
      description: "باقة كاملة لتفتيح البشرة تنظف بعمق، تزيل الخلايا الميتة وتوحّد لون البشرة. روتين متكامل ليكشف عن بشرة نقية، ناعمة ومتألقة منذ أول استخدام.",
      details: "تحتوي هذه الباقة على طقم كامل من العناية لتفتيح وتوضيح البشرة : كريم مفتّح، مقشّر لطيف وصابون موحّد للون. مصممة بمكونات طبيعية 100٪، تعمل بتناغم لتنظيف البشرة من الشوائب، إزالة الخلايا الميتة وتوحيد لون البشرة. تناسب جميع مناطق الجسم والوجه. نتائج واضحة منذ أسبوعين من الاستخدام.",
      howToUse: "1. نظفي البشرة بالماء الفاتر. 2. ضعي المقشّر مرة في الأسبوع مع التدليك بلطف لإزالة الخلايا الميتة. 3. ضعي الكريم المفتّح على المناطق المعنية مع التدليك حتى الامتصاص الكامل. 4. استخدمي الصابون الموحّد صباحاً ومساءً. احرصي على حماية البشرة من الشمس أثناء العلاج.",
      ingredients: "ماء، زبدة الشيا، جليسرين، زيت نواة الأرغان، بيكربونات الصودا، نشا الذرة، زيت قشور الليمون، مستخلص البابايا، نياسيناميد، بانثينول، توكوفيرول.",
      delivery: "توصيل مجاني بالمغرب. جميع الطلبات تشحن خلال 1 إلى 2 أيام عمل. الإرجاع مقبول خلال 7 أيام إذا كان المنتج غير مفتوح."
    }
  }

  const arData = productAR[productId] || productAR["cosred-pack-complet"]

  return (
    <main className={`min-h-screen ${isAr ? 'font-cairo' : ''}`} dir={isAr ? 'rtl' : 'ltr'}>
      <Header />

      {/* ── Order Success Popup ───────────────────────────────────────── */}
      {showPopup && orderSummary && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          style={{ backdropFilter: 'blur(8px)', backgroundColor: 'rgba(0,0,0,0.55)' }}
          onClick={() => setShowPopup(false)}
        >
          <div
            className="relative bg-card rounded-3xl w-full max-w-md overflow-hidden boty-shadow"
            style={{ animation: 'popupIn 0.4s cubic-bezier(0.34,1.56,0.64,1) both' }}
            onClick={e => e.stopPropagation()}
          >
            {/* Green header strip */}
            <div className="h-2 w-full" style={{ background: 'linear-gradient(90deg, var(--primary), #7cb95a)' }} />

            <div className="p-8 text-center">
              {/* Checkmark icon */}
              <div
                className="mx-auto mb-5 flex items-center justify-center rounded-full"
                style={{
                  width: 72, height: 72,
                  background: 'linear-gradient(135deg, var(--primary) 0%, #7cb95a 100%)',
                  boxShadow: '0 8px 24px rgba(74,106,52,0.35)'
                }}
              >
                <Check className="w-9 h-9 text-white" strokeWidth={3} />
              </div>

              {/* Title */}
              <h2 className={`text-2xl font-bold text-foreground mb-2 ${isAr ? 'font-cairo' : 'font-serif'}`}>
                {isAr ? 'شكراً لك !' : 'Merci pour votre commande !'}
              </h2>

              {/* Main message */}
              <p className={`text-muted-foreground text-sm mb-6 leading-relaxed ${isAr ? 'font-cairo' : ''}`}>
                {isAr
                  ? 'تم تسجيل طلبك بنجاح. سيتصل بك فريقنا خلال'
                  : 'Votre commande a bien été enregistrée. Notre équipe vous contactera dans'}
                {' '}
                <span className="font-bold text-primary">48h</span>
                {' '}
                {isAr ? 'لتأكيد التوصيل.' : 'pour confirmer la livraison.'}
              </p>

              {/* Order summary card */}
              <div className="bg-background rounded-2xl p-4 mb-6 text-left border border-border/40">
                <p className={`text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3 ${isAr ? 'font-cairo text-right normal-case tracking-normal' : ''}`}>
                  {isAr ? 'تفاصيل طلبك' : 'Récapitulatif de votre commande'}
                </p>
                <div className="space-y-2">
                  <div className={`flex items-center justify-between gap-2 ${isAr ? 'flex-row-reverse' : ''}`}>
                    <span className={`text-xs text-muted-foreground ${isAr ? 'font-cairo' : ''}`}>{isAr ? 'الاسم' : 'Nom'}</span>
                    <span className="text-sm font-semibold text-foreground">{orderSummary.nom}</span>
                  </div>
                  <div className={`flex items-center justify-between gap-2 ${isAr ? 'flex-row-reverse' : ''}`}>
                    <span className={`text-xs text-muted-foreground ${isAr ? 'font-cairo' : ''}`}>{isAr ? 'الهاتف' : 'Téléphone'}</span>
                    <span className="text-sm font-semibold text-foreground" dir="ltr">{orderSummary.telephone}</span>
                  </div>
                  <div className={`flex items-center justify-between gap-2 ${isAr ? 'flex-row-reverse' : ''}`}>
                    <span className={`text-xs text-muted-foreground ${isAr ? 'font-cairo' : ''}`}>{isAr ? 'التوصيل' : 'Livraison'}</span>
                    <span className="text-sm font-semibold" style={{ color: '#28a745' }}>{isAr ? 'مجاني' : 'Gratuite'}</span>
                  </div>
                </div>
              </div>

              {/* Delivery badge */}
              <div
                className={`flex items-center justify-center gap-2 rounded-xl px-4 py-3 mb-6 text-sm font-medium ${isAr ? 'flex-row-reverse font-cairo' : ''}`}
                style={{ backgroundColor: 'rgba(74,106,52,0.08)', color: 'var(--primary)' }}
              >
                <span>🚚</span>
                <span>{isAr ? 'التوصيل مجاني في جميع أنحاء المغرب خلال 48 ساعة' : 'Livraison gratuite partout au Maroc sous 48h'}</span>
              </div>

              {/* Close button */}
              <button
                type="button"
                onClick={() => setShowPopup(false)}
                className={`w-full py-3.5 rounded-xl font-bold text-primary-foreground boty-transition ${isAr ? 'font-cairo' : ''}`}
                style={{ background: 'linear-gradient(135deg, var(--primary) 0%, #7cb95a 100%)' }}
              >
                {isAr ? 'حسناً، شكراً !' : 'Super, merci !'}
              </button>
            </div>
          </div>

          <style>{`
            @keyframes popupIn {
              from { opacity: 0; transform: scale(0.85) translateY(20px); }
              to   { opacity: 1; transform: scale(1) translateY(0); }
            }
          `}</style>
        </div>
      )}
      
      <div className="pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Back Link */}
          <Link
            href="/shop"
            className={`inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground boty-transition mb-8 ${isAr ? 'flex-row-reverse' : ''}`}
          >
            <ChevronLeft className={`w-4 h-4 boty-transition ${isAr ? 'rotate-180' : ''}`} />
            {t("Retour à la boutique", "العودة إلى المتجر")}
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Product Image */}
            <div className="relative aspect-square rounded-3xl overflow-hidden bg-card boty-shadow">
              <Image
                src={product.image || "/placeholder.svg"}
                alt={isAr ? arData.name : product.name}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
                priority
              />
            </div>

            {/* Product Info */}
            <div className={`flex flex-col ${isAr ? 'text-right' : ''}`}>
              {/* Header */}
              <div className="mb-6">
                <span className={`text-sm tracking-[0.3em] uppercase text-primary mb-2 block ${isAr ? 'font-cairo normal-case tracking-normal' : ''}`}>
                  {t("COSRED Soins", "كوسريد للعناية")}
                </span>
                <h1 className={`text-4xl md:text-5xl text-foreground mb-3 ${isAr ? 'font-cairo' : 'font-serif'}`}>
                  {isAr ? arData.name : product.name}
                </h1>
                <p className={`text-lg text-muted-foreground ${isAr ? 'font-cairo' : ''} mb-6 ${isAr ? '' : 'italic'}`}>
                  {isAr ? arData.tagline : product.tagline}
                </p>

                {/* Stars */}
                <div className={`flex items-center gap-2 mb-4 ${isAr ? 'justify-end flex-row-reverse' : ''}`}>
                  <div className={`flex ${isAr ? 'flex-row-reverse' : ''}`}>
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4" style={{ fill: '#FBBF24', color: '#FBBF24' }} />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {t("(128 avis)", "(128 تقييم)")}
                  </span>
                </div>

                {/* Price Block */}
                <div className="flex flex-col gap-3 mb-8">
                  <div className="flex gap-2 mb-1">
                    <span className={`bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full flex items-center gap-1 ${isAr ? 'font-cairo normal-case tracking-normal' : ''}`}>
                      <Leaf className="w-3 h-3" /> {t("Formule naturelle", "صيغة طبيعية")}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 flex-wrap">
                    {isAr ? (
                      <>
                        <span className="text-4xl font-black text-primary leading-none">
                          {product.price.toFixed(2)} درهم
                        </span>
                        {product.originalPrice && (
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold font-cairo"
                            style={{ backgroundColor: 'rgba(74,106,52,0.12)', color: 'var(--primary)' }}>
                            سعر مخفض
                          </span>
                        )}
                        {product.originalPrice && (
                          <span className="text-xl text-muted-foreground line-through decoration-muted-foreground/60 decoration-2">
                            {product.originalPrice.toFixed(2)} درهم
                          </span>
                        )}
                      </>
                    ) : (
                      <>
                        {product.originalPrice && (
                          <span className="text-xl text-muted-foreground line-through decoration-muted-foreground/60 decoration-2">
                            {product.originalPrice.toFixed(2)} DH
                          </span>
                        )}
                        {product.originalPrice && (
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide"
                            style={{ backgroundColor: 'rgba(74,106,52,0.12)', color: 'var(--primary)' }}>
                            Prix soldé
                          </span>
                        )}
                        <span className="text-4xl font-black text-primary leading-none">
                          {product.price.toFixed(2)} DH
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>



              {/* Options de Livraison */}
              <div className={`mb-8 p-5 border border-border/50 rounded-2xl bg-card flex justify-between items-center boty-shadow ${isAr ? 'flex-row-reverse' : ''}`}>
                <div className={isAr ? 'text-right' : ''}>
                  <h4 className={`font-bold text-foreground text-sm uppercase tracking-wide mb-1 ${isAr ? 'font-cairo normal-case tracking-normal' : ''}`}>{t("Options de livraison", "خيارات التوصيل")}</h4>
                  <p className="text-sm text-muted-foreground">{t("Livraison partout au Maroc", "توصيل في جميع أنحاء المغرب")}</p>
                </div>
                <span className="text-[#28a745] font-bold text-sm bg-[#28a745]/10 px-4 py-1.5 rounded-full tracking-wide">
                  {t("Gratuit", "مجاني")}
                </span>
              </div>

              {/* Checkout Form Directly on Page */}
              <div className={`mb-10 bg-card border border-border/50 rounded-3xl overflow-hidden boty-shadow ${isAr ? 'font-cairo' : ''}`}>
                <div className={`px-6 py-4 border-b border-border/50 bg-muted/30 ${isAr ? 'text-right' : 'text-left'}`}>
                  <h3 className="font-bold text-lg text-foreground">{isAr ? "إتمام الطلب" : "Finaliser la commande"}</h3>
                </div>
                <div className="p-6">
                  <form className="space-y-4" onSubmit={handleOrderSubmit}>
                    {bundle && (
                      <div className={`rounded-2xl border border-primary/30 bg-primary/5 p-4 ${isAr ? 'text-right' : 'text-left'}`}>
                        <p className={`text-xs font-bold uppercase tracking-wide text-primary mb-3 ${isAr ? 'font-cairo normal-case tracking-normal' : ''}`}>
                          {isAr ? "عرض خاص — وفّر أكثر مع وحدتين" : "Offre spéciale — Économisez plus avec 2 unités"}
                        </p>
                        <div className="grid grid-cols-2 gap-3">
                          <button
                            type="button"
                            onClick={() => setQuantity(1)}
                            className={`rounded-xl border-2 px-2 py-3 text-center boty-transition ${quantity === 1 ? 'border-primary' : 'border-border/50 hover:border-primary/40'} ${isAr ? 'font-cairo' : ''}`}
                            style={quantity === 1 ? { backgroundColor: 'rgba(74,106,52,0.08)' } : undefined}
                          >
                            <span className="block text-sm font-semibold text-foreground">{isAr ? "وحدة واحدة" : "1 unité"}</span>
                            <span className="block text-xl font-black" style={{ color: 'var(--primary)' }}>{product.price} DH</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setQuantity(2)}
                            className={`rounded-xl border-2 px-2 py-3 text-center boty-transition ${quantity === 2 ? 'border-primary' : 'border-border/50 hover:border-primary/40'} ${isAr ? 'font-cairo' : ''}`}
                            style={quantity === 2 ? { backgroundColor: 'rgba(74,106,52,0.08)' } : undefined}
                          >
                            <span className="block text-sm font-semibold text-foreground">{isAr ? "وحدتان" : "2 unités"}</span>
                            <span className="block text-xl font-black" style={{ color: 'var(--primary)' }}>{bundle.bundle2} DH</span>
                            <span className="mt-1 inline-block rounded-full px-2 py-0.5 text-[10px] font-bold text-primary-foreground" style={{ backgroundColor: 'var(--primary)' }}>
                              {isAr ? `وفّر ${bundle.savings} درهم` : `Économisez ${bundle.savings} DH`}
                            </span>
                          </button>
                        </div>
                      </div>
                    )}
                    <div className="relative">
                      <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-3' : 'left-0 pl-3'} flex items-center pointer-events-none`}>
                        <User className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <input ref={nomRef} type="text" required minLength={3} className={`w-full bg-background border border-border/50 rounded-lg ${isAr ? 'pr-10 pl-4 text-right' : 'pl-10 pr-4 text-left'} py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm`} placeholder={isAr ? "الاسم الكامل" : "Nom complet"} />
                    </div>
                    <div className="relative">
                      <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-3' : 'left-0 pl-3'} flex items-center pointer-events-none`}>
                        <Phone className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <input ref={telRef} type="tel" required className={`w-full bg-background border border-border/50 rounded-lg ${isAr ? 'pr-10 pl-4' : 'pl-10 pr-4'} py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm`} placeholder="06XXXXXXXX" dir="ltr" />
                    </div>
                    <div className="relative">
                      <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-3' : 'left-0 pl-3'} flex items-center pointer-events-none`}>
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <input ref={adresseRef} type="text" required className={`w-full bg-background border border-border/50 rounded-lg ${isAr ? 'pr-10 pl-4 text-right' : 'pl-10 pr-4 text-left'} py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm`} placeholder={isAr ? "الحي أو العنوان" : "Quartier / Adresse"} />
                    </div>
                    <div className="relative">
                      <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-3' : 'left-0 pl-3'} flex items-center pointer-events-none`}>
                        <Building className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <input ref={villeRef} type="text" required className={`w-full bg-background border border-border/50 rounded-lg ${isAr ? 'pr-10 pl-4 text-right' : 'pl-10 pr-4 text-left'} py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm`} placeholder={isAr ? "المدينة" : "Ville"} />
                    </div>

                    {orderError && (
                      <div className={`flex items-start gap-2 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-600 dark:text-red-400 text-sm ${isAr ? 'flex-row-reverse text-right font-cairo' : ''}`}>
                        <X className="w-4 h-4 mt-0.5 shrink-0" />
                        <span>{orderError}</span>
                      </div>
                    )}

                    <div className={`mt-6 pt-6 border-t border-border/50 ${isAr ? 'text-right' : ''}`}>
                      <div className={`flex justify-between items-center mb-6 ${isAr ? 'flex-row-reverse' : ''}`}>
                        <span className="text-foreground font-bold text-lg">{isAr ? "المجموع (الدفع عند الاستلام)" : "Total (Paiement à la livraison)"}</span>
                        <span className="text-2xl font-black text-primary">{orderTotal.toFixed(2)} {isAr ? 'درهم' : 'DH'}</span>
                      </div>
                      <button
                        type="submit"
                        disabled={isLoading || isAdded}
                        className={`w-full inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-lg font-bold tracking-wide boty-transition boty-shadow ${isAr ? 'flex-row-reverse font-cairo' : ''} ${
                          isAdded
                            ? "bg-[#28a745] text-white"
                            : isLoading
                            ? "bg-primary/70 text-primary-foreground cursor-not-allowed"
                            : "bg-primary text-primary-foreground hover:bg-primary/90"
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-6 h-6" />
                            {isAr ? "تم تسجيل طلبك بنجاح" : "Commande enregistrée !"}
                          </>
                        ) : isLoading ? (
                          <>
                            <Loader2 className="w-5 h-5 animate-spin" />
                            {isAr ? "جارٍ الإرسال..." : "Envoi en cours…"}
                          </>
                        ) : (
                          isAr ? "تأكيد الطلب الآن" : "Confirmer la commande"
                        )}
                      </button>
                      <WhatsAppButton />
                    </div>
                  </form>
                </div>
              </div>

              {/* Rating & Description */}
              <div className="mb-8">
                <p className={`text-foreground/80 leading-relaxed ${isAr ? 'font-cairo' : ''}`}>
                  {isAr ? arData.description : product.description}
                </p>
              </div>

              {/* Size Selector */}
              <div className="mb-6">
                <label className={`text-sm font-medium text-foreground mb-3 block ${isAr ? 'font-cairo text-right' : ''}`}>{t("Format", "الحجم")}</label>
                <div className={`flex gap-3 ${isAr ? 'flex-row-reverse' : ''}`}>
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`px-6 py-3 rounded-full text-sm boty-transition boty-shadow ${
                        selectedSize === size
                          ? "bg-primary text-primary-foreground"
                          : "bg-card text-foreground hover:bg-card/80"
                      } ${isAr ? 'font-cairo' : ''}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity Selector */}
              <div className="mb-8">
                <label className={`text-sm font-medium text-foreground mb-3 block ${isAr ? 'font-cairo text-right' : ''}`}>{t("Quantité", "الكمية")}</label>
                <div className={`inline-flex items-center gap-4 bg-card rounded-full px-2 py-2 boty-shadow ${isAr ? 'flex-row-reverse' : ''}`}>
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 rounded-full bg-background flex items-center justify-center text-foreground/60 hover:text-foreground boty-transition"
                    aria-label={t("Diminuer la quantité", "تقليل الكمية")}
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center font-medium text-foreground">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 rounded-full bg-background flex items-center justify-center text-foreground/60 hover:text-foreground boty-transition"
                    aria-label={t("Augmenter la quantité", "زيادة الكمية")}
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Benefits */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
                {benefits.map((benefit) => (
                  <div
                    key={benefit.label.fr}
                    className="flex flex-col items-center gap-2 p-4 boty-shadow bg-transparent shadow-none rounded-md"
                  >
                    <benefit.icon className="w-5 h-5 text-primary" />
                    <span className={`text-xs text-muted-foreground text-center ${isAr ? 'font-cairo' : ''}`}>{isAr ? benefit.label.ar : benefit.label.fr}</span>
                  </div>
                ))}
              </div>

              {/* Accordion */}
              <div className={`border-t border-border/50 ${isAr ? 'font-cairo' : ''}`}>
                {accordionItems.map((item) => (
                  <div key={item.key} className="border-b border-border/50">
                    <button
                      type="button"
                      onClick={() => toggleAccordion(item.key)}
                      className={`w-full flex items-center justify-between py-5 ${isAr ? 'text-right flex-row-reverse' : 'text-left'}`}
                    >
                      <span className={`font-medium text-foreground ${isAr ? 'font-cairo' : ''}`}>{isAr ? item.title.ar : item.title.fr}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-muted-foreground boty-transition ${
                          openAccordion === item.key ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <div
                      className={`overflow-hidden boty-transition ${
                        openAccordion === item.key ? "max-h-[500px] pb-5" : "max-h-0"
                      }`}
                    >
                      <p className={`text-sm text-muted-foreground leading-relaxed ${isAr ? 'text-right font-cairo' : ''}`}>
                        {isAr ? arData[item.key] : item.content}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* ── Vous aimerez aussi ─────────────────────────────────── */}
      {(() => {
        const otherProducts = Object.values(products).filter(p => p.id !== productId).slice(0, 4)
        if (otherProducts.length === 0) return null
        return (
          <section className={`py-16 bg-card ${isAr ? 'font-cairo' : ''}`}>
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
              {/* Title */}
              <div className={`mb-10 ${isAr ? 'text-right' : ''}`}>
                <span className={`text-xs tracking-[0.3em] uppercase text-primary mb-2 block ${isAr ? 'normal-case tracking-normal' : ''}`}>
                  {t("Découvrez aussi", "اكتشفي أيضاً")}
                </span>
                <h2 className={`text-3xl md:text-4xl text-foreground ${isAr ? 'font-cairo' : 'font-serif'}`}>
                  {t("Vous aimerez aussi", "قد يعجبك أيضاً")}
                </h2>
              </div>

              {/* Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                {otherProducts.map((p) => {
                  const pName = isAr
                    ? (productAR[p.id]?.name ?? p.name)
                    : p.name
                  return (
                    <Link
                      key={p.id}
                      href={`/product/${p.id}`}
                      className="group block"
                    >
                      <div className="bg-background rounded-2xl overflow-hidden boty-shadow boty-transition group-hover:scale-[1.02]">
                        {/* Image */}
                        <div className="relative aspect-square overflow-hidden bg-muted">
                          <Image
                            src={p.image || "/placeholder.svg"}
                            alt={pName}
                            fill
                            sizes="(min-width: 768px) 25vw, 50vw"
                            className="object-cover boty-transition group-hover:scale-105"
                          />
                          {p.originalPrice && (
                            <span
                              className={`absolute top-3 ${isAr ? 'right-3' : 'left-3'} px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide`}
                              style={{ backgroundColor: 'rgba(74,106,52,0.12)', color: 'var(--primary)' }}
                            >
                              {t("Promo", "عرض")}
                            </span>
                          )}
                        </div>
                        {/* Info */}
                        <div className={`p-4 ${isAr ? 'text-right' : ''}`}>
                          <h3 className={`text-sm font-semibold text-foreground mb-2 line-clamp-2 leading-snug ${isAr ? 'font-cairo' : 'font-serif'}`}>
                            {pName}
                          </h3>
                          <div className="flex items-center gap-2 flex-wrap">
                            {p.originalPrice && (
                              <span className="text-xs text-muted-foreground line-through">{p.originalPrice} DH</span>
                            )}
                            <span className="text-sm font-bold" style={{ color: 'var(--primary)' }}>
                              {p.price} DH
                            </span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  )
                })}
              </div>
            </div>
          </section>
        )
      })()}

      <Footer />
    </main>
  )
}
