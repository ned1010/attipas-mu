import type { Metadata } from 'next';
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import FAQ from "@/components/FAQ";

export const metadata: Metadata = {
  title: 'Frequently Asked Questions',
  description: 'Have questions about Attipas baby shoes? Find answers about sizing, materials, washing instructions, delivery, and returns for our Mauritius store.',
  openGraph: {
    title: 'FAQ | Attipas MU',
    description: 'Have questions about Attipas baby shoes? Find answers about sizing, materials, washing instructions, delivery, and returns.',
    type: 'website',
  },
  alternates: {
    canonical: '/faq',
  },
};

const FAQPage = () => {

    return (
        <div>
            <Nav />
            <FAQ />
            <Footer />
        </div>
    )

};


export default FAQPage