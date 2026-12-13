import type { MetadataRoute } from 'next'
import { WORLDS } from '@/lib/career'

const SITE = 'https://arnaugarriga.com'

// The classic one-pager, the /play map and one page per world. Side projects live on their own domains.
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return [
    { url: `${SITE}/`, lastModified: now, changeFrequency: 'monthly', priority: 1 },
    { url: `${SITE}/play`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    ...WORLDS.map((w) => ({ url: `${SITE}/play/${w.id}`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 })),
  ]
}
