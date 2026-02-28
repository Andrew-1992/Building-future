'use client';

import { Suspense, lazy } from 'react';
import { Hero } from '@/components/sections/Hero';
import { ServicesGrid } from '@/components/sections/ServicesGrid';
import { StatsCounter } from '@/components/sections/StatsCounter';
import { FeaturedProjects } from '@/components/sections/FeaturedProjects';
import { Testimonials } from '@/components/sections/Testimonials';
import { Clients } from '@/components/sections/Clients';
import { CTABanner } from '@/components/sections/CTABanner';

// Lazy load less critical components for better performance
const LazyTestimonials = lazy(() => import('@/components/sections/Testimonials').then(mod => ({ default: mod.Testimonials })));
const LazyClients = lazy(() => import('@/components/sections/Clients').then(mod => ({ default: mod.Clients })));
const LazyCTABanner = lazy(() => import('@/components/sections/CTABanner').then(mod => ({ default: mod.CTABanner })));

// Loading fallback components
const SectionLoader = () => (
  <div className="w-full h-64 bg-gray-100 animate-pulse flex items-center justify-center">
    <div className="text-gray-400">Loading...</div>
  </div>
);

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Critical components - loaded immediately */}
      <Hero />
      <ServicesGrid />
      <StatsCounter />
      <FeaturedProjects />
      
      {/* Non-critical components - lazy loaded with Suspense */}
      <Suspense fallback={<SectionLoader />}>
        <LazyTestimonials />
      </Suspense>
      
      <Suspense fallback={<SectionLoader />}>
        <LazyClients />
      </Suspense>
      
      <Suspense fallback={<SectionLoader />}>
        <LazyCTABanner />
      </Suspense>
    </main>
  );
}

// Optional: Add error boundary for production
if (process.env.NODE_ENV === 'development') {
  Home.displayName = 'HomePage';
}