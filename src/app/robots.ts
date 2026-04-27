import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/cart', '/account', '/api/'],
      },
    ],
    sitemap: 'https://attipas.mu/sitemap.xml',
  }
}
