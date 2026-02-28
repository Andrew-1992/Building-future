'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, MapPin, DollarSign, Users, Award, ChevronLeft, ChevronRight, Download, Share2 } from 'lucide-react';

interface ProjectDetailProps {
  projectId: string;
}

export const ProjectDetail = ({ projectId }: ProjectDetailProps) => {
  const [activeImage, setActiveImage] = useState(0);
  const [showShareMenu, setShowShareMenu] = useState(false);

  // Fetch project data based on ID (mock data for now)
  const project = {
    id: 1,
    title: 'Juba International Airport Terminal',
    category: 'Infrastructure',
    location: 'Juba, South Sudan',
    completionDate: 'December 2023',
    client: 'Ministry of Transport, Republic of South Sudan',
    value: '$45 Million',
    duration: '18 months',
    team: '50+ professionals',
    description: `
      The Juba International Airport Terminal project represents a milestone in South Sudan's aviation infrastructure. This 5,000 square meter facility was designed to handle increased passenger traffic while providing world-class amenities and security features.

      The terminal features modern architecture that reflects South Sudan's cultural heritage while incorporating international best practices in airport design. Key highlights include enhanced security systems, efficient passenger flow, and sustainable building practices.

      As the first LEED-certified airport terminal in the country, this project sets new standards for construction quality and environmental responsibility in South Sudan's infrastructure development.
    `,
    challenges: [
      'Working within an operational airport environment',
      'Complex security requirements for international aviation',
      'Tight 18-month construction schedule',
      'Coordination with multiple government agencies',
      'Importing specialized materials and equipment'
    ],
    solutions: [
      'Implemented phased construction to minimize disruption',
      'Integrated advanced security systems meeting ICAO standards',
      'Utilized accelerated construction techniques and prefabrication',
      'Established regular coordination meetings with stakeholders',
      'Developed efficient logistics and customs clearance processes'
    ],
    results: [
      'Completed 2 months ahead of schedule',
      'Achieved LEED Gold certification',
      'Increased airport capacity by 150%',
      'Created 300+ local jobs during construction',
      'Zero safety incidents throughout project'
    ],
    gallery: [
      '/images/projects/airport-1.jpg',
      '/images/projects/airport-2.jpg',
      '/images/projects/airport-3.jpg',
      '/images/projects/airport-4.jpg',
      '/images/projects/airport-5.jpg'
    ],
    specs: [
      { label: 'Terminal Area', value: '5,000 m²' },
      { label: 'Check-in Counters', value: '20' },
      { label: 'Security Lanes', value: '4' },
      { label: 'Gates', value: '6' },
      { label: 'Parking Capacity', value: '500 vehicles' },
      { label: 'Peak Hour Capacity', value: '1,200 passengers' }
    ],
    awards: [
      'Africa Construction Award 2024 - Best Infrastructure Project',
      'Green Building Council Recognition 2024',
      'Safety Excellence Award - Ministry of Labor'
    ]
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[600px] bg-gray-900">
        {/* Image Gallery */}
        <div className="absolute inset-0">
          <div className="relative h-full w-full">
            <div className="absolute inset-0 bg-gray-800">
              {/* Replace with actual image */}
              <div className="w-full h-full flex items-center justify-center text-white text-2xl">
                {project.title}
              </div>
            </div>
          </div>

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />

          {/* Navigation Arrows */}
          <button
            onClick={() => setActiveImage((prev) => (prev - 1 + project.gallery.length) % project.gallery.length)}
            className="absolute left-8 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-accent-500 transition-colors"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={() => setActiveImage((prev) => (prev + 1) % project.gallery.length)}
            className="absolute right-8 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-accent-500 transition-colors"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          {/* Image Counter */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 bg-black/50 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm">
            {activeImage + 1} / {project.gallery.length}
          </div>
        </div>

        {/* Title Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16">
          <div className="max-w-7xl mx-auto">
            <div className="inline-block px-4 py-2 bg-accent-500 text-white text-sm font-semibold rounded-full mb-4">
              {project.category}
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 max-w-4xl">
              {project.title}
            </h1>
            <div className="flex flex-wrap gap-6 text-gray-300">
              <div className="flex items-center">
                <MapPin className="h-5 w-5 mr-2 text-accent-400" />
                {project.location}
              </div>
              <div className="flex items-center">
                <Calendar className="h-5 w-5 mr-2 text-accent-400" />
                Completed: {project.completionDate}
              </div>
              <div className="flex items-center">
                <DollarSign className="h-5 w-5 mr-2 text-accent-400" />
                {project.value}
              </div>
            </div>
          </div>
        </div>

        {/* Back Button */}
        <Link
          href="/projects"
          className="absolute top-8 left-8 bg-black/50 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm hover:bg-accent-500 transition-colors flex items-center"
        >
          <ChevronLeft className="h-4 w-4 mr-1" />
          Back to Projects
        </Link>

        {/* Share Button */}
        <div className="absolute top-8 right-8 relative">
          <button
            onClick={() => setShowShareMenu(!showShareMenu)}
            className="bg-black/50 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm hover:bg-accent-500 transition-colors flex items-center"
          >
            <Share2 className="h-4 w-4 mr-2" />
            Share
          </button>

          <AnimatePresence>
            {showShareMenu && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute top-full right-0 mt-2 bg-white rounded-lg shadow-xl p-2 min-w-[150px] z-50"
              >
                {['Facebook', 'Twitter', 'LinkedIn', 'Email'].map((platform) => (
                  <button
                    key={platform}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded transition-colors"
                  >
                    {platform}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-2">
              {/* Project Description */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Project Overview</h2>
                <div className="prose max-w-none text-gray-600 space-y-4">
                  {project.description.split('\n\n').map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </div>

              {/* Challenges & Solutions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Challenges</h3>
                  <ul className="space-y-3">
                    {project.challenges.map((challenge, i) => (
                      <li key={i} className="flex items-start">
                        <span className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2 mr-2 flex-shrink-0" />
                        <span className="text-gray-600">{challenge}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Solutions</h3>
                  <ul className="space-y-3">
                    {project.solutions.map((solution, i) => (
                      <li key={i} className="flex items-start">
                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 mr-2 flex-shrink-0" />
                        <span className="text-gray-600">{solution}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Results */}
              <div className="mb-12">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Key Results</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {project.results.map((result, i) => (
                    <div key={i} className="flex items-center p-4 bg-green-50 rounded-lg">
                      <Award className="h-5 w-5 text-green-600 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{result}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Gallery Thumbnails */}
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Project Gallery</h3>
                <div className="grid grid-cols-4 gap-4">
                  {project.gallery.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(i)}
                      className={`relative h-24 rounded-lg overflow-hidden border-2 transition-all ${
                        activeImage === i ? 'border-accent-500 scale-105' : 'border-transparent hover:border-gray-300'
                      }`}
                    >
                      <div className="absolute inset-0 bg-gray-300">
                        <div className="w-full h-full flex items-center justify-center text-gray-500 text-xs">
                          Image {i + 1}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Sidebar */}
            <div className="lg:col-span-1">
              {/* Project Info Card */}
              <div className="bg-gray-50 rounded-2xl p-6 sticky top-24">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Project Details</h3>
                
                <div className="space-y-4 mb-6">
                  <div>
                    <div className="text-sm text-gray-500">Client</div>
                    <div className="font-medium text-gray-900">{project.client}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Location</div>
                    <div className="font-medium text-gray-900">{project.location}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Completion Date</div>
                    <div className="font-medium text-gray-900">{project.completionDate}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Project Value</div>
                    <div className="font-medium text-gray-900">{project.value}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Duration</div>
                    <div className="font-medium text-gray-900">{project.duration}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Team Size</div>
                    <div className="font-medium text-gray-900">{project.team}</div>
                  </div>
                </div>

                {/* Specifications */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Technical Specifications</h4>
                  <div className="space-y-2">
                    {project.specs.map((spec, i) => (
                      <div key={i} className="flex justify-between text-sm">
                        <span className="text-gray-600">{spec.label}:</span>
                        <span className="font-medium text-gray-900">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Awards */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Awards & Recognition</h4>
                  <ul className="space-y-2">
                    {project.awards.map((award, i) => (
                      <li key={i} className="flex items-start text-sm">
                        <Award className="h-4 w-4 text-accent-500 mr-2 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-600">{award}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Download Brochure */}
                <button className="w-full bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors flex items-center justify-center">
                  <Download className="h-5 w-5 mr-2" />
                  Download Project Brochure
                </button>

                {/* Contact for Similar Project */}
                <div className="mt-4 text-center">
                  <Link href="/contact" className="text-sm text-primary-600 hover:text-primary-700">
                    Interested in a similar project? Contact us →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};