/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    // Les images sont déjà pré-optimisées en petits fichiers WebP : on les sert
    // directement depuis /public. On évite ainsi l'optimisation à la volée de
    // Next.js (jusqu'à ~3,6 s par image sur un cache froid) pour un affichage
    // immédiat, sans aucun surcoût serveur.
    unoptimized: true,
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
