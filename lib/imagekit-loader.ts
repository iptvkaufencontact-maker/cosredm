type ImageLoaderProps = {
  src: string
  width: number
  quality?: number
}

/**
 * Loader d'image Next.js personnalisé pour ImageKit.
 *
 * Chaque image reçoit trois transformations ImageKit :
 *   - f-auto : meilleur format supporté par le visiteur (AVIF > WebP > JPEG)
 *   - q-75   : qualité 75 (poids réduit, rendu visuel équivalent)
 *   - w-<px> : largeur réellement utile à l'écran (via srcSet / sizes)
 *
 * Résultat : on ne télécharge jamais une image plus grande que nécessaire,
 * ce qui réduit fortement la bande passante consommée sur ImageKit.
 *
 * Les paramètres déjà présents dans l'URL (ex. ?updatedAt=...) sont conservés
 * et une transformation existante (tr=) n'est jamais écrasée.
 */
export default function imagekitLoader({ src, width, quality }: ImageLoaderProps): string {
  // Les fichiers locaux (/public, data:, blob:) ne passent pas par ImageKit.
  if (!/^https?:\/\//i.test(src)) {
    return src
  }

  const q = quality ?? 75
  const transformation = `tr=w-${width},q-${q},f-auto`

  const [path, search] = src.split('?')

  if (!search) {
    return `${path}?${transformation}`
  }

  // Ne jamais corrompre / dupliquer une transformation déjà présente.
  if (/(^|&)tr=/.test(search)) {
    return src
  }

  return `${path}?${search}&${transformation}`
}
