import type { Metadata } from "next";
import { Analytics } from '@vercel/analytics/next';
import "./globals.css";
// import VisualEditsMessenger from "../visual-edits/VisualEditsMessenger";
// import ErrorReporter from "@/components/ErrorReporter";
import { ShopifyCartProvider } from "@/contexts/shopify-cart-context";
import { CurrencyProvider } from "@/contexts/currency-context";
import { SearchProvider } from "@/contexts/search-context";
import CartDrawer from "@/components/CartDrawer";
import { organizationSchema, websiteSchema } from "@/lib/structured-data";

const SITE_URL = 'https://attipas.mu';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Attipas MU - Premium Baby & Toddler Footwear",
    template: "%s | Attipas MU",
  },
  description: "Discover Attipas premium baby and toddler footwear in Mauritius. Science-backed designs for healthy foot development. Shop breathable, flexible shoes for growing feet.",
  keywords: ["Attipas", "Mauritius", "Baby Footwear", "Toddler Shoes", "Kids Mesh Shoes", "First Walking Shoes", "Healthy Foot Development"],
  icons: {
    icon: "/favicon.webp",
  },
  openGraph: {
    type: "website",
    locale: "en_MU",
    url: SITE_URL,
    siteName: "Attipas MU",
    title: "Attipas MU - Premium Baby & Toddler Footwear",
    description: "Discover Attipas premium baby and toddler footwear in Mauritius. Science-backed designs for healthy foot development.",
    images: [
      {
        url: "/images/logo.png",
        width: 1200,
        height: 630,
        alt: "Attipas MU - Premium Baby & Toddler Footwear",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Attipas MU - Premium Baby & Toddler Footwear",
    description: "Discover Attipas premium baby and toddler footwear in Mauritius. Science-backed designs for healthy foot development.",
    images: ["/images/logo.png"],
  },
  alternates: {
    canonical: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema()) }}
        />
        {/* <ErrorReporter /> */}
        {/* <Script
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/scripts//route-messenger.js"
          strategy="afterInteractive"
          data-target-origin="*"
          data-message-type="ROUTE_CHANGE"
          data-include-search-params="true"
          data-only-in-iframe="true"
          data-debug="true"
          data-custom-data='{"appName": "YourApp", "version": "1.0.0", "greeting": "hi"}'
        /> */}
        <CurrencyProvider>
          <ShopifyCartProvider>
            <CartDrawer />
            <SearchProvider>
              {children}
            </SearchProvider>
          </ShopifyCartProvider>
        </CurrencyProvider>
        <Analytics />
        {/* <VisualEditsMessenger /> */}
      </body>
    </html>
  );
}