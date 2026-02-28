import { Metadata } from 'next';
import { CompanyStory } from '@/components/about/CompanyStory';
import { MissionVision } from '@/components/about/MissionVision';
import { LeadershipTeam } from '@/components/about/LeadershipTeam';
import { CompanyTimeline } from '@/components/about/CompanyTimeline';
import { StatsSection } from '@/components/about/StatsSection';
import { Certifications } from '@/components/about/Certifications';
import { CTASection } from '@/components/about/CTASection';

export const metadata: Metadata = {
  title: 'About Us | Building Future Construction',
  description: 'Learn about Building Future Construction, South Sudan\'s premier construction company. Our story, mission, leadership team, and commitment to excellence.',
  keywords: 'construction company south sudan, about us, leadership team, company history',
  openGraph: {
    title: 'About Building Future Construction',
    description: 'Leading construction company in Juba, South Sudan with over 15 years of experience',
    images: ['/images/about-hero.jpg'],
  },
};

// This is a Server Component - no 'use client' needed
export default function AboutPage() {
  return (
    <>
      {/* Hero Section - Made into Server Component */}
      <section 
        className="relative h-[50vh] min-h-[400px] bg-gradient-to-r from-black to-gray-900 overflow-hidden"
        aria-label="About Us Hero Section"
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10" aria-hidden="true">
          <div 
            className="absolute inset-0" 
            style={{
              backgroundImage: 'radial-gradient(circle at 2px 2px, #F97316 1px, transparent 0)',
              backgroundSize: '40px 40px'
            }} 
          />
        </div>
        
        {/* Animated Lines - Static in Server Component */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          {[...Array(5)].map((_, i) => (
            <div
              key={`line-${i}`}
              className="absolute h-px bg-white/10"
              style={{
                top: `${20 + i * 15}%`,
                left: 0,
                right: 0,
                transform: `rotate(${i * 5}deg)`,
              }}
            />
          ))}
        </div>

        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Building South Sudan's{' '}
              <span className="text-[#F97316]">Future</span>
            </h1>
            <p className="text-xl text-gray-300">
              Since 2009, we've been transforming the construction landscape of South Sudan 
              with quality, integrity, and innovation.
            </p>
          </div>
        </div>

        {/* Scroll Indicator - Static in Server Component */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2 animate-bounce" />
          </div>
        </div>
      </section>

      {/* Main Content Sections - Note: These components must NOT use client features unless they have their own 'use client' */}
      <CompanyStory />
      <StatsSection />
      <MissionVision />
      <LeadershipTeam />
      <CompanyTimeline />
      <Certifications />
      <CTASection />
    </>
  );
}