import type { Metadata } from 'next';
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Link from "next/link";

export const metadata: Metadata = {
  title: 'Health Expert Recommendations',
  description: 'Discover why health experts and podiatrists recommend Attipas baby shoes for healthy foot development. Read professional endorsements and scientific backing.',
  openGraph: {
    title: 'Health Expert Recommendations | Attipas MU',
    description: 'Discover why health experts and podiatrists recommend Attipas baby shoes for healthy foot development.',
    type: 'article',
  },
  alternates: {
    canonical: '/science/health-expert',
  },
};

const HealthExpertPage = () => {
    return (
        <div className="min-h-screen bg-background-white">
            <Nav />

            <main className="w-full">
                {/* Breadcrumb */}
                <div className="container mx-auto px-4 py-6">
                    <nav className="text-sm text-muted-foreground">
                        <Link href="/" className="hover:text-foreground">Home</Link>
                        <span className="mx-2">/</span>
                        <span className="text-foreground">Health Expert</span>
                    </nav>
                </div>

                {/* Page Content */}
                <div className="container mx-auto px-4 py-12">
                    <div className="max-w-4xl mx-auto">
                        <h1 className="text-4xl md:text-5xl font-bold mb-6 uppercase tracking-wide text-text-primary text-center">
                            Health Expert
                        </h1>
                        <p className="text-text-secondary text-lg mb-8 text-center">
                            Expert insights on baby foot health and development with Attipas shoes.
                        </p>

                        <div className="bg-background-light-grey-alt rounded-xl p-8">
                            <h2 className="text-2xl font-bold text-text-primary mb-4">
                                Coming Soon
                            </h2>
                            <p className="text-text-secondary">
                                Our health expert page is currently being developed. Learn from professionals about baby foot health and development.
                            </p>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default HealthExpertPage;