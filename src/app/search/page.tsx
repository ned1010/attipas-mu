import type { Metadata } from 'next';
import React, { Suspense } from 'react';
import SearchContent from '@/components/SearchContent';
import { Loader2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Search',
  description: 'Search for Attipas baby and toddler shoes by model, colour, or size. Find the perfect pair for healthy foot development.',
  robots: {
    index: false,
    follow: true,
  },
};
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';


// Main search page component with Suspense boundary
export default function SearchPage() {
    return (
        <>
            <Nav />


            <Suspense fallback={
                <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                    <div className="flex items-center gap-2">
                        <Loader2 className="h-6 w-6 animate-spin" />
                        <span>Loading search...</span>
                    </div>
                </div>
            }>
                <SearchContent />
            </Suspense>

            <Footer />
        </>
    );
}