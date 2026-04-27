import { MetadataRoute } from 'next'
import { getAllProducts, getAllCollections } from '@/lib/shopify'
import { MODELS_LIST } from '@/lib/models.utils'

const BASE_URL = 'https://attipas.mu'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date()

  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${BASE_URL}/models`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE_URL}/collections/all-products`, lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    { url: `${BASE_URL}/collections/on-sales-items`, lastModified: now, changeFrequency: 'daily', priority: 0.8 },
    { url: `${BASE_URL}/search`, lastModified: now, changeFrequency: 'daily', priority: 0.5 },
    { url: `${BASE_URL}/size-guide`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/store-location`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/faq`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/science/seven-point-system`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/science/avoid-fake-shoe-socks`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/science/health-expert`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/terms-and-conditions`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BASE_URL}/return-policy`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
  ]

  const modelPages: MetadataRoute.Sitemap = MODELS_LIST.map(model => ({
    url: `${BASE_URL}/models/${model.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  let collectionPages: MetadataRoute.Sitemap = []
  try {
    const collections = await getAllCollections()
    collectionPages = collections.map(collection => ({
      url: `${BASE_URL}/collections/${collection.handle}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    }))
  } catch (error) {
    console.error('Sitemap: Failed to fetch collections', error)
  }

  let productPages: MetadataRoute.Sitemap = []
  try {
    const products = await getAllProducts()
    productPages = products.map(product => ({
      url: `${BASE_URL}/products/${product.handle}`,
      lastModified: new Date(product.updatedAt),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    }))
  } catch (error) {
    console.error('Sitemap: Failed to fetch products', error)
  }

  return [...staticPages, ...modelPages, ...collectionPages, ...productPages]
}
