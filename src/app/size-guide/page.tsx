import type { Metadata } from 'next';
import SizeGuideClient from './SizeGuideClient';

export const metadata: Metadata = {
  title: 'Size Guide',
  description: "Find the perfect fit for your little one with the Attipas size guide. Measure your baby's foot and match it to our sizing chart for ages 6 months to 3 years.",
  openGraph: {
    title: 'Size Guide | Attipas MU',
    description: 'Find the perfect fit for your little one with the Attipas size guide.',
    type: 'website',
  },
  alternates: {
    canonical: '/size-guide',
  },
};

export default function SizeGuidePage() {
  return <SizeGuideClient />;
}
