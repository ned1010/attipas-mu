import { Metadata } from 'next'
import StoreLocationClient from './StoreLocationClient'
import { localBusinessSchema } from '@/lib/structured-data'

export const metadata: Metadata = {
  title: 'Store Location & Contact',
  description: 'Visit or contact Attipas MU. Find our store location in Mauritius, reach us by email at support@attipas.com or call +230 5816 5618.',
  openGraph: {
    title: 'Store Location & Contact | Attipas MU',
    description: 'Visit or contact Attipas MU. Find our store location in Mauritius.',
    type: 'website',
  },
  alternates: {
    canonical: '/store-location',
  },
}

export default function StoreLocationPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema()) }}
      />
      <StoreLocationClient />
    </>
  )
}
