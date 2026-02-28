'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Calendar, MapPin, Award, Users, CheckCircle } from 'lucide-react';

const featuredProject = {
  id: 1,
  title: 'Juba International Airport Terminal',
  location: 'Juba, South Sudan',
  completionDate: '2023',
  client: 'Ministry of Transport',
  value: '$45M',
  description: 'A landmark infrastructure project that sets new standards for air travel in South Sudan. The 5000sqm terminal features modern architecture, enhanced security systems, and passenger-friendly amenities.',
  image: '/images/projects/airport-featured.jpg',
  href: '/projects/juba-airport-terminal',
  achievements: [
    'First LEED-certified airport terminal in South Sudan',
    'Completed 2 months ahead of schedule',
    'Created 300+ local jobs during construction',
    'State-of-the-art security and baggage systems'
  ],
  stats: [
    { label: 'Terminal Size', value: '5,000 m²' },
    { label: 'Daily Capacity', value: '2,500 passengers' },
    { label: 'Construction Time', value: '18 months' },
    { label: 'Local Labor', value: '85%' }
  ],
  team: ['James Malual', 'Mary Aluel', 'Peter Gatkuoth']
};

export const FeaturedProject = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="py-24 bg-gradient-to-br from-primary-900 to-primary-800 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '30px 30px'
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-2 bg-white/10 text-white rounded-full text-sm font-semibold mb-4 backdrop-blur-sm">
            Featured Project
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Signature{' '}
            <span className="text-accent-400">Achievement</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Showcasing our expertise in large-scale infrastructure development
          </p>
        </motion.div>

        {/* Featured Project Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="relative group"
          >
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gray-700">
                {/* Replace with actual image */}
                <div className="w-full h-full flex items-center justify-center text-gray-400">
                  Featured Project Image
                </div>
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              {/* Play Button (if video available) */}
              <button className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-accent-500 transition-colors border-2 border-white/50">
                ▶
              </button>

              {/* Stats Overlay */}
              <div className="absolute bottom-6 left-6 right-6 grid grid-cols-2 gap-4">
                {featuredProject.stats.slice(0, 2).map((stat, i) => (
                  <div key={i} className="bg-black/30 backdrop-blur-sm rounded-lg p-3 border border-white/20">
                    <div className="text-xs text-gray-300">{stat.label}</div>
                    <div className="text-lg font-bold text-white">{stat.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating Badge */}
            <motion.div
              initial={{ scale: 0 }}
              animate={isInView ? { scale: 1 } : {}}
              transition={{ delay: 0.6, type: "spring" }}
              className="absolute -top-4 -right-4 w-24 h-24 bg-accent-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-xl"
            >
              Award<br />Winner
            </motion.div>
          </motion.div>

          {/* Right Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="text-white"
          >
            <h3 className="text-3xl md:text-4xl font-bold mb-4">{featuredProject.title}</h3>
            
            <div className="flex flex-wrap gap-4 mb-6">
              <div className="flex items-center text-gray-300">
                <MapPin className="h-5 w-5 mr-2 text-accent-400" />
                {featuredProject.location}
              </div>
              <div className="flex items-center text-gray-300">
                <Calendar className="h-5 w-5 mr-2 text-accent-400" />
                Completed: {featuredProject.completionDate}
              </div>
            </div>

            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              {featuredProject.description}
            </p>

            {/* Achievements */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold mb-4 flex items-center">
                <Award className="h-5 w-5 mr-2 text-accent-400" />
                Key Achievements
              </h4>
              <ul className="space-y-3">
                {featuredProject.achievements.map((achievement, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.4 + i * 0.1 }}
                    className="flex items-start"
                  >
                    <CheckCircle className="h-5 w-5 mr-3 text-green-400 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">{achievement}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Additional Stats */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {featuredProject.stats.slice(2, 4).map((stat, i) => (
                <div key={i} className="bg-white/10 rounded-lg p-4">
                  <div className="text-sm text-gray-400">{stat.label}</div>
                  <div className="text-xl font-bold text-white">{stat.value}</div>
                </div>
              ))}
            </div>

            {/* Team */}
            <div className="flex items-center space-x-4 mb-8">
              <div className="flex -space-x-2">
                {featuredProject.team.map((member, i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-white/20 border-2 border-white flex items-center justify-center text-xs text-white"
                    title={member}
                  >
                    {member.charAt(0)}
                  </div>
                ))}
              </div>
              <span className="text-sm text-gray-300">Project Leadership Team</span>
            </div>

            {/* View Project Link */}
            <Link href={featuredProject.href}>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group relative overflow-hidden bg-accent-500 text-white px-8 py-4 rounded-lg font-semibold inline-flex items-center"
              >
                <span className="relative z-10 flex items-center">
                  View Full Project Details
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </span>
                <motion.div
                  className="absolute inset-0 bg-accent-600"
                  initial={{ x: '100%' }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};