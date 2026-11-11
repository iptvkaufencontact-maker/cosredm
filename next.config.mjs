/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    // Loader personnalisé : les images distantes (ImageKit) reçoivent à la volée
    // des transformations (f-auto, q-75, w-<largeur>). Next.js n'optimise plus
    // lui-même ni ne met en cache : il sélectionne simplement la largeur adaptée
    // au viewport/DPR via srcSet, et l'URL finale est signée par ImageKit.
    loader: 'custom',
    loaderFile: './lib/imagekit-loader.ts',
    // Largeurs disponibles pour les images "plein cadre" (width/height ou fill) :
    // 3 paliers suffisent (mobile 300, tablette 600, desktop 1200).
    deviceSizes: [300, 600, 1200],
    // Largeurs pour les petites images (logos, vignettes, icônes).
    imageSizes: [64, 96, 128, 256],
  },
  // Long-lived caching for static media served from /public on Vercel.
  async headers() {
    return [
      {
        source: '/:all*(svg|jpg|jpeg|png|webp|avif|mp4|woff2)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=2592000, stale-while-revalidate=86400',
          },
        ],
      },
    ]
  },
}

export default nextConfig
