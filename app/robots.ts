import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    // Everyone, AI crawlers included, may read everything. /llms.txt has the whole career as text.
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: 'https://arnaugarriga.com/sitemap.xml',
    host: 'https://arnaugarriga.com',
  }
}
