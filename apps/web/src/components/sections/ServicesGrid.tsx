'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Building2, Factory, Home, Heart, Building, HardHat, Ruler, Paintbrush } from 'lucide-react';

const services = [
  {
    id: 'commercial',
    title: 'Commercial Construction',
    description: 'Office buildings, retail spaces, and industrial facilities',
    longDescription: 'End-to-end commercial construction solutions tailored to your business needs.',
    icon: Building2,
    color: 'from-blue-500 to-blue-600',
    lightColor: 'bg-blue-50',
    stats: { projects: 45, years: 12 },
    href: '/services/commercial-construction'
  },
  {
    id: 'government',
    title: 'Government Infrastructure',
    description: 'Public buildings, roads, bridges, and institutions',
    longDescription: 'Large-scale infrastructure projects with strict regulatory compliance.',
    icon: Building,
    color: 'from-green-500 to-green-600',
    lightColor: 'bg-green-50',
    stats: { projects: 38, years: 15 },
    href: '/services/government-infrastructure'
  },
  {
    id: 'ngo',
    title: 'NGO Facilities',
    description: 'Humanitarian hubs, health clinics, and training centers',
    longDescription: 'Specialized construction for humanitarian and development organizations.',
    icon: Heart,
    color: 'from-red-500 to-red-600',
    lightColor: 'bg-red-50',
    stats: { projects: 52, years: 10 },
    href: '/services/ngo-facilities'
  },
  {
    id: 'residential',
    title: 'Residential Development',
    description: 'Luxury homes, housing complexes, and apartments',
    longDescription: 'Quality residential construction from luxury homes to community housing.',
    icon: Home,
    color: 'from-purple-500 to-purple-600',
    lightColor: 'bg-purple-50',
    stats: { projects: 67, years: 14 },
    href: '/services/residential-development'
  },
  {
    id: 'industrial',
    title: 'Industrial Projects',
    description: 'Warehouses, factories, and processing plants',
    longDescription: 'Heavy industrial construction with focus on safety and efficiency.',
    icon: Factory,
    color: 'from-orange-500 to-orange-600',
    lightColor: 'bg-orange-50',
    stats: { projects: 28, years: 9 },
    href: '/services/industrial-projects'
  },
  {
    id: 'renovation',
    title: 'Renovation & Restoration',
    description: 'Historic restoration and modern renovations',
    longDescription: 'Expert renovation services preserving character while adding modern functionality.',
    icon: Paintbrush,
    color: 'from-indigo-500 to-indigo-600',
    lightColor: 'bg-indigo-50',
    stats: { projects: 73, years: 11 },
    href: '/services/renovation'
  }
];

export const ServicesGrid = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    }
  };

  return (
    <section ref={ref} className="py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%239C92AC" fill-opacity="0.05"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
          backgroundSize: '60px 60px'
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-2 bg-primary-50 text-primary-600 rounded-full text-sm font-semibold mb-4"
          >
            Our Expertise
          </motion.span>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Comprehensive{' '}
            <span className="relative">
              Construction
              <motion.span
                className="absolute -bottom-2 left-0 w-full h-2 bg-accent-200 -z-10"
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : {}}
                transition={{ delay: 0.5, duration: 0.8 }}
              />
            </span>{' '}
            Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Delivering excellence across every sector with specialized expertise and proven methodologies
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service) => (
            <motion.div
              key={service.id}
              variants={itemVariants}
              whileHover={{ 
                y: -10,
                transition: { type: "spring", stiffness: 400, damping: 17 }
              }}
              className="group relative"
            >
              {/* 3D Card Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-accent-600 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl" />
              
              <div className="relative bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300">
                {/* Animated Background Gradient */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5`}
                  animate={{
                    scale: [1, 1.2, 1],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                />

                {/* Top Accent Bar */}
                <motion.div
                  className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${service.color}`}
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />

                <div className="p-8">
                  {/* Icon with Pulse Effect */}
                  <div className="relative mb-6">
                    <motion.div
                      className={`absolute inset-0 ${service.lightColor} rounded-xl`}
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.3, 0, 0.3],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className={`relative w-16 h-16 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center text-white shadow-lg`}
                    >
                      <service.icon className="h-8 w-8" />
                    </motion.div>
                  </div>

                  {/* Title with Gradient Hover */}
                  <motion.h3
                    whileHover={{ x: 5 }}
                    className="text-xl font-bold text-gray-900 mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-primary-600 group-hover:to-accent-600 transition-all"
                  >
                    {service.title}
                  </motion.h3>

                  {/* Description */}
                  <p className="text-gray-600 mb-4">{service.description}</p>

                  {/* Long Description - Reveal on Hover */}
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    whileHover={{ opacity: 1, height: 'auto' }}
                    transition={{ duration: 0.3 }}
                    className="text-sm text-gray-500 mb-4 overflow-hidden"
                  >
                    {service.longDescription}
                  </motion.p>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="text-center p-2 bg-gray-50 rounded-lg group-hover:bg-primary-50 transition-colors">
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        className="text-lg font-bold text-primary-600"
                      >
                        {service.stats.projects}+
                      </motion.div>
                      <div className="text-xs text-gray-500">Projects</div>
                    </div>
                    <div className="text-center p-2 bg-gray-50 rounded-lg group-hover:bg-accent-50 transition-colors">
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        className="text-lg font-bold text-accent-600"
                      >
                        {service.stats.years}yrs
                      </motion.div>
                      <div className="text-xs text-gray-500">Experience</div>
                    </div>
                  </div>

                  {/* Learn More Link */}
                  <Link href={service.href}>
                    <motion.div
                      whileHover={{ x: 5 }}
                      className="inline-flex items-center text-primary-600 font-semibold group/link cursor-pointer"
                    >
                      <span>Learn More</span>
                      <motion.span
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="ml-2"
                      >
                        <ArrowRight className="h-4 w-4" />
                      </motion.span>
                    </motion.div>
                  </Link>
                </div>

                {/* Bottom Corner Accent */}
                <motion.div
                  className="absolute bottom-0 right-0 w-16 h-16 opacity-0 group-hover:opacity-100 transition-opacity"
                  initial={{ rotate: 45, scale: 0 }}
                  whileHover={{ rotate: 0, scale: 1 }}
                >
                  <div className={`w-full h-full bg-gradient-to-tl ${service.color} opacity-10 rounded-tl-3xl`} />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Services with Animated Arrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-16"
        >
          <Link href="/services">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-3 text-lg font-semibold text-primary-600 hover:text-primary-700 group"
            >
              <span>Explore All Services</span>
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <ArrowRight className="h-5 w-5" />
              </motion.div>
            </motion.div>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};