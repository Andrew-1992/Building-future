'use client';

import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectCoverflow } from 'swiper/modules';
import { ArrowRight, Calendar, MapPin, ZoomIn, ExternalLink } from 'lucide-react';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-coverflow';

const projects = [
  {
    id: 1,
    title: 'Juba International Airport Terminal',
    category: 'Infrastructure',
    location: 'Juba, South Sudan',
    completionDate: '2023',
    client: 'Ministry of Transport',
    value: '$45M',
    image: '/images/projects/airport.jpg',
    href: '/projects/juba-airport-terminal',
    features: ['Modern design', 'Enhanced security', 'Eco-friendly']
  },
  {
    id: 2,
    title: 'UNMISS Headquarters Renovation',
    category: 'Commercial',
    location: 'Juba, South Sudan',
    completionDate: '2023',
    client: 'United Nations',
    value: '$28M',
    image: '/images/projects/unmiss.jpg',
    href: '/projects/unmiss-headquarters',
    features: ['Seismic retrofit', 'Smart building', 'Green certification']
  },
  {
    id: 3,
    title: 'Nile Commercial Complex',
    category: 'Commercial',
    location: 'Juba, South Sudan',
    completionDate: '2023',
    client: 'Nile Holdings',
    value: '$32M',
    image: '/images/projects/nile-complex.jpg',
    href: '/projects/nile-commercial-complex',
    features: ['Mixed-use', 'Retail spaces', 'Parking structure']
  },
  {
    id: 4,
    title: 'Juba Teaching Hospital Extension',
    category: 'Healthcare',
    location: 'Juba, South Sudan',
    completionDate: '2023',
    client: 'Ministry of Health',
    value: '$52M',
    image: '/images/projects/hospital.jpg',
    href: '/projects/juba-hospital',
    features: ['200 beds', 'Operating theaters', 'Emergency wing']
  },
  {
    id: 5,
    title: 'Customs Warehouse Facility',
    category: 'Industrial',
    location: 'Nimule, South Sudan',
    completionDate: '2023',
    client: 'South Sudan Customs',
    value: '$18M',
    image: '/images/projects/warehouse.jpg',
    href: '/projects/customs-warehouse',
    features: ['Automated system', 'Security features', 'Loading docks']
  },
  {
    id: 6,
    title: 'Peace Residential Estate',
    category: 'Residential',
    location: 'Juba, South Sudan',
    completionDate: '2023',
    client: 'Private Developer',
    value: '$65M',
    image: '/images/projects/estate.jpg',
    href: '/projects/peace-estate',
    features: ['50 luxury homes', 'Community center', 'Landscaped gardens']
  }
];

export const FeaturedProjects = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 bg-gray-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.1) 1px, transparent 0)',
          backgroundSize: '30px 30px'
        }} />
      </div>

      {/* Animated Gradient Orbs */}
      <motion.div
        className="absolute top-0 left-0 w-96 h-96 bg-primary-600 rounded-full mix-blend-multiply filter blur-3xl"
        animate={{
          x: [0, 100, 0],
          y: [0, -50, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-96 h-96 bg-accent-600 rounded-full mix-blend-multiply filter blur-3xl"
        animate={{
          x: [0, -100, 0],
          y: [0, 50, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            className="inline-block px-4 py-2 bg-white/10 text-white rounded-full text-sm font-semibold mb-4 backdrop-blur-sm"
          >
            Our Portfolio
          </motion.span>
          
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Featured{' '}
            <span className="text-accent-400">Projects</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Showcasing our finest work and commitment to excellence across South Sudan
          </p>
        </motion.div>

        {/* 3D Carousel */}
        <Swiper
          modules={[Navigation, Pagination, Autoplay, EffectCoverflow]}
          effect="coverflow"
          grabCursor={true}
          centeredSlides={true}
          slidesPerView="auto"
          coverflowEffect={{
            rotate: 50,
            stretch: 0,
            depth: 100,
            modifier: 1,
            slideShadows: true,
          }}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ 
            delay: 3000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true
          }}
          loop={true}
          onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
          className="featured-projects-swiper pb-16"
        >
          {projects.map((project, index) => (
            <SwiperSlide key={project.id} className="max-w-md">
              {({ isActive }) => (
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  onHoverStart={() => setHoveredId(project.id)}
                  onHoverEnd={() => setHoveredId(null)}
                  className="relative group cursor-pointer"
                >
                  <div className="relative bg-white rounded-2xl overflow-hidden shadow-2xl">
                    {/* Image Container with Parallax */}
                    <div className="relative h-80 overflow-hidden">
                      <motion.div
                        className="absolute inset-0 bg-gray-300"
                        animate={{
                          scale: hoveredId === project.id ? 1.1 : 1,
                        }}
                        transition={{ duration: 0.4 }}
                      >
                        {/* Placeholder for actual image */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                      </motion.div>

                      {/* Overlay with features */}
                      <AnimatePresence>
                        {hoveredId === project.id && (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-primary-900/90 p-6 flex flex-col justify-end"
                          >
                            <h4 className="text-white font-semibold mb-3">Key Features:</h4>
                            <ul className="space-y-2">
                              {project.features.map((feature, i) => (
                                <motion.li
                                  key={i}
                                  initial={{ x: -20, opacity: 0 }}
                                  animate={{ x: 0, opacity: 1 }}
                                  transition={{ delay: i * 0.1 }}
                                  className="flex items-center text-white text-sm"
                                >
                                  <span className="w-1.5 h-1.5 bg-accent-400 rounded-full mr-2" />
                                  {feature}
                                </motion.li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Category Badge */}
                      <motion.div
                        className="absolute top-4 left-4 z-10"
                        whileHover={{ scale: 1.1 }}
                      >
                        <span className="px-3 py-1 bg-accent-500 text-white text-sm font-medium rounded-full">
                          {project.category}
                        </span>
                      </motion.div>

                      {/* View Project Button */}
                      <motion.div
                        className="absolute top-4 right-4 z-10"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ 
                          opacity: hoveredId === project.id ? 1 : 0,
                          scale: hoveredId === project.id ? 1 : 0.8
                        }}
                      >
                        <Link href={project.href}>
                          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-accent-500 hover:text-white transition-colors">
                            <ExternalLink className="h-5 w-5" />
                          </div>
                        </Link>
                      </motion.div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                        {project.title}
                      </h3>
                      
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center text-sm text-gray-600">
                          <MapPin className="h-4 w-4 mr-2" />
                          {project.location}
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <Calendar className="h-4 w-4 mr-2" />
                          Completed: {project.completionDate}
                        </div>
                      </div>

                      {/* Project Stats */}
                      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
                        <div>
                          <div className="text-xs text-gray-500">Client</div>
                          <div className="text-sm font-semibold text-gray-900">{project.client}</div>
                        </div>
                        <div>
                          <div className="text-xs text-gray-500">Project Value</div>
                          <div className="text-sm font-semibold text-primary-600">{project.value}</div>
                        </div>
                      </div>

                      {/* View Details Link */}
                      <Link href={project.href}>
                        <motion.div
                          whileHover={{ x: 5 }}
                          className="inline-flex items-center text-primary-600 font-semibold mt-4 group/link"
                        >
                          View Project Details
                          <ArrowRight className="ml-2 h-4 w-4 group-hover/link:translate-x-1 transition-transform" />
                        </motion.div>
                      </Link>
                    </div>

                    {/* Active Indicator */}
                    {isActive && (
                      <motion.div
                        layoutId="activeIndicator"
                        className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 to-accent-500"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.3 }}
                      />
                    )}
                  </div>
                </motion.div>
              )}
            </SwiperSlide>
          ))}
        </Swiper>

        {/* View All Projects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <Link href="/projects">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-3 px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-full font-semibold hover:bg-white/20 transition-colors border border-white/20 group"
            >
              <span>Explore All Projects</span>
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
              />
            </motion.div>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};