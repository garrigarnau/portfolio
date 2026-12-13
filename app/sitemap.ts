import type { MetadataRoute } from 'next'
import { WORLDS } from '@/lib/career'

const SITE = 'https://arnaugarriga.com'

// The map homepage, the classic one-pager and one page per island. Side projects live on their own domains.
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return [
    { url: `${SITE}/`, lastModified: now, changeFrequency: 'monthly', priority: 1 },
    { url: `${SITE}/classic`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    ...WORLDS.map((w) => ({ url: `${SITE}/play/${w.id}`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 })),
  ]
}
