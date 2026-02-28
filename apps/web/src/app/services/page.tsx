import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Building2, Factory, Home, Heart, Building, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Our Services | Building Future Construction',
  description: 'Explore our comprehensive construction services including commercial, government, NGO, residential, and industrial projects in South Sudan.',
};

const services = [
  {
    id: 'commercial-construction',
    title: 'Commercial Construction',
    description: 'Expert commercial construction services for offices, retail spaces, and industrial facilities.',
    icon: Building2,
    image: '/images/services/commercial.jpg',
    features: [
      'Office buildings and complexes',
      'Retail centers and malls',
      'Hotels and hospitality',
      'Industrial facilities',
      'Fast-track delivery',
    ],
  },
  {
    id: 'government-infrastructure',
    title: 'Government Infrastructure',
    description: 'Large-scale infrastructure projects for government agencies and public sector.',
    icon: Building,
    image: '/images/services/government.jpg',
    features: [
      'Public buildings',
      'Roads and bridges',
      'Water treatment facilities',
      'Educational institutions',
      'Regulatory compliance',
    ],
  },
  {
    id: 'ngo-facilities',
    title: 'NGO Facilities',
    description: 'Specialized construction for humanitarian and development organizations.',
    icon: Heart,
    image: '/images/services/ngo.jpg',
    features: [
      'Humanitarian hubs',
      'Health clinics',
      'Schools and training centers',
      'Warehouses and storage',
      'Rapid deployment',
    ],
  },
  {
    id: 'residential-development',
    title: 'Residential Development',
    description: 'Quality residential construction from luxury homes to housing complexes.',
    icon: Home,
    image: '/images/services/residential.jpg',
    features: [
      'Luxury homes',
      'Housing complexes',
      'Apartments',
      'Community facilities',
      'Modern design',
    ],
  },
  {
    id: 'industrial-projects',
    title: 'Industrial Projects',
    description: 'Industrial construction including warehouses, factories, and processing plants.',
    icon: Factory,
    image: '/images/services/industrial.jpg',
    features: [
      'Warehouses',
      'Factories',
      'Processing plants',
      'Logistics centers',
      'Safety compliance',
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative py-20 bg-primary-900">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="/images/services-hero.jpg"
            alt="Construction services"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Services</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Comprehensive construction solutions tailored to meet the unique needs of our diverse clients
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12">
            {services.map((service, index) => (
              <div
                key={service.id}
                className={`flex flex-col lg:flex-row gap-8 ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Image */}
                <div className="lg:w-1/2">
                  <div className="relative h-80 rounded-lg overflow-hidden shadow-xl">
                    <div className="absolute inset-0 bg-primary-600/20" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <service.icon className="h-24 w-24 text-white opacity-50" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="lg:w-1/2 flex flex-col justify-center">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">{service.title}</h2>
                  <p className="text-lg text-gray-600 mb-6">{service.description}</p>
                  
                  <h3 className="font-semibold text-gray-900 mb-3">Key Features:</h3>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center text-gray-600">
                        <div className="h-2 w-2 bg-primary-600 rounded-full mr-3" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={`/services/${service.id}`}
                    className="inline-flex items-center text-primary-600 font-semibold hover:text-primary-700 group"
                  >
                    Learn More
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to Start Your Project?</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Contact our team today to discuss your construction needs
          </p>
          <Link
            href="/contact"
            className="inline-block bg-primary-600 text-white px-8 py-4 rounded-md font-semibold hover:bg-primary-700 transition-colors"
          >
            Get a Free Consultation
          </Link>
        </div>
      </section>
    </>
  );
}