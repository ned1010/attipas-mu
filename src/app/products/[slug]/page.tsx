import { Metadata } from 'next'
import { getProductByHandle, getAllProducts } from '@/lib/shopify'
import ProductClient from './ProductClient'

interface ProductPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params
  const product = await getProductByHandle(slug)

  if (!product) {
    return { title: 'Product Not Found' }
  }

  const title = product.title
  const description = product.description
    ? product.description.slice(0, 160)
    : 'Premium baby footwear designed for healthy foot development. Shop Attipas in Mauritius.'
  const image = product.images.edges[0]?.node.url

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'website',
      images: image
        ? [{ url: image, width: 800, height: 800, alt: product.title }]
        : [],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: image ? [image] : [],
    },
    alternates: {
      canonical: `/products/${slug}`,
    },
  }
}

export async function generateStaticParams() {
  try {
    const products = await getAllProducts()
    return products.map(product => ({ slug: product.handle }))
  } catch {
    return []
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params
  return <ProductClient slug={slug} />
}
