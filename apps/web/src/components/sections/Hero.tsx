'use client';

import { useEffect, useRef, useState, useMemo, useCallback } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, ChevronDown, Building2, Shield, Clock } from 'lucide-react';

interface StatItem {
  icon: typeof Building2;
  value: string;
  label: string;
}

const stats: StatItem[] = [
  { icon: Clock, value: '15+', label: 'Years' },
  { icon: Building2, value: '200+', label: 'Projects' },
  { icon: Shield, value: '500+', label: 'Workers' }
];

export const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMounted, setIsMounted] = useState(false);
  const [windowHeight, setWindowHeight] = useState(0);
  
  // Handle mount state for client-side only animations
  useEffect(() => {
    setIsMounted(true);
    setWindowHeight(window.innerHeight);
    
    const handleResize = () => {
      setWindowHeight(window.innerHeight);
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Parallax effects
  const y = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  
  // Smooth spring animations
  const smoothY = useSpring(y, { stiffness: 100, damping: 30 });
  const smoothScale = useSpring(scale, { stiffness: 100, damping: 30 });

  // Memoize floating elements to prevent recalculation on every render
  const floatingElements = useMemo(() => 
    Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 100 + 50,
      duration: Math.random() * 10 + 10,
      delay: Math.random() * 5
    })), []
  );

  // Memoize scroll handler
  const handleScrollClick = useCallback(() => {
    if (windowHeight) {
      window.scrollTo({ 
        top: windowHeight, 
        behavior: 'smooth' 
      });
    }
  }, [windowHeight]);

  // Split text for animation
  const headingWords = useMemo(() => "Building South Sudan's".split(' '), []);

  if (!isMounted) {
    return null; // Prevent hydration mismatch
  }

  return (
    <section 
      ref={containerRef}
      className="relative h-screen min-h-[700px] overflow-hidden bg-gradient-to-br from-black via-gray-900 to-black"
      aria-label="Hero section"
    >
      {/* Animated Background Grid */}
      <motion.div 
        className="absolute inset-0 opacity-20"
        style={{ y: smoothY, scale: smoothScale }}
        aria-hidden="true"
      >
        <div 
          className="absolute inset-0" 
          style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.1) 1px, transparent 0)',
            backgroundSize: '50px 50px'
          }} 
        />
      </motion.div>

      {/* Floating Geometric Shapes - Optimized for performance */}
      {floatingElements.map((el) => (
        <motion.div
          key={el.id}
          className="absolute rounded-full bg-white/5"
          style={{
            left: `${el.x}%`,
            top: `${el.y}%`,
            width: el.size,
            height: el.size,
            willChange: 'transform' // Performance optimization
          }}
          animate={{
            x: [0, 30, -30, 0],
            y: [0, -30, 30, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: el.duration,
            delay: el.delay,
            repeat: Infinity,
            ease: "linear",
            repeatType: "loop"
          }}
          aria-hidden="true"
        />
      ))}

      {/* Main Content */}
      <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            {/* Animated Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center bg-[#F97316]/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-[#F97316]/20"
            >
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity,
                  repeatType: "loop"
                }}
                className="w-2 h-2 bg-[#F97316] rounded-full mr-2"
              />
              <span className="text-sm text-white">Trusted Since 2009</span>
            </motion.div>

            {/* Main Heading with Staggered Text */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
              {headingWords.map((word, i) => (
                <motion.span
                  key={`${word}-${i}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="inline-block mr-3"
                >
                  {word}
                </motion.span>
              ))}
              <br />
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 }}
                className="text-[#F97316] relative"
              >
                Future
                <motion.span
                  className="absolute -bottom-2 left-0 w-full h-1 bg-[#F97316] rounded-full"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 1.2, duration: 0.8 }}
                />
              </motion.span>
            </h1>

            {/* Animated Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="text-xl text-gray-300 mb-8 max-w-2xl leading-relaxed"
            >
              Leading construction company in Juba, delivering quality projects 
              for government, NGOs, commercial, and private sector clients.
            </motion.p>

            {/* CTA Buttons with Hover Effects */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
              className="flex flex-wrap gap-4"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative group"
              >
                <Link
                  href="/projects"
                  className="relative overflow-hidden bg-[#F97316] text-white px-8 py-4 rounded-md font-semibold inline-flex items-center group"
                  aria-label="View our projects"
                >
                  <motion.span
                    className="absolute inset-0 bg-gradient-to-r from-[#F97316] to-orange-600"
                    initial={{ x: '-100%' }}
                    whileHover={{ x: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                  <span className="relative z-10 flex items-center">
                    View Our Projects
                    <motion.span
                      animate={{ x: [0, 5, 0] }}
                      transition={{ 
                        duration: 1.5, 
                        repeat: Infinity,
                        repeatType: "loop"
                      }}
                      className="ml-2"
                    >
                      <ArrowRight className="h-5 w-5" />
                    </motion.span>
                  </span>
                </Link>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  href="/contact"
                  className="group relative border-2 border-white text-white px-8 py-4 rounded-md font-semibold inline-flex items-center overflow-hidden"
                  aria-label="Get a quote"
                >
                  <motion.span
                    className="absolute inset-0 bg-white"
                    initial={{ y: '100%' }}
                    whileHover={{ y: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                  <span className="relative z-10 group-hover:text-black transition-colors">
                    Get a Quote
                  </span>
                </Link>
              </motion.div>
            </motion.div>

            {/* Floating Stats Cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3 }}
              className="grid grid-cols-3 gap-6 mt-16"
            >
              {stats.map((stat, i) => {
                const IconComponent = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    whileHover={{ y: -5 }}
                    className="relative group"
                  >
                    <motion.div
                      className="absolute inset-0 bg-white/10 rounded-lg"
                      initial={{ scale: 0 }}
                      whileHover={{ scale: 1 }}
                      transition={{ duration: 0.2 }}
                    />
                    <div className="relative p-4 text-center">
                      <IconComponent className="h-6 w-6 text-[#F97316] mx-auto mb-2" />
                      <motion.div
                        className="text-2xl font-bold text-white"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.5 + i * 0.1 }}
                      >
                        {stat.value}
                      </motion.div>
                      <div className="text-sm text-gray-300">{stat.label}</div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>

          {/* Right Content - Animated Cards Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="hidden lg:grid grid-cols-2 gap-4"
            aria-hidden="true"
          >
            {[1, 2, 3, 4].map((i) => (
              <motion.div
                key={i}
                whileHover={{ 
                  scale: 1.05, 
                  rotate: i % 2 === 0 ? 1 : -1 
                }}
                transition={{ type: "spring", stiffness: 300 }}
                className={`bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10 ${
                  i === 1 ? 'mt-12' : i === 4 ? '-mt-12' : ''
                }`}
              >
                <div className="w-12 h-12 bg-[#F97316]/20 rounded-lg mb-4" />
                <div className="h-4 w-32 bg-white/20 rounded mb-2" />
                <div className="h-4 w-24 bg-white/20 rounded" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.button
        animate={{ y: [0, 10, 0] }}
        transition={{ 
          duration: 2, 
          repeat: Infinity,
          repeatType: "loop"
        }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#F97316] rounded-full"
        onClick={handleScrollClick}
        aria-label="Scroll down"
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center relative overflow-hidden">
          <motion.div
            animate={{ y: [0, 20, 0] }}
            transition={{ 
              duration: 1.5, 
              repeat: Infinity,
              repeatType: "loop"
            }}
            className="w-1 h-3 bg-white rounded-full absolute top-2"
          />
        </div>
      </motion.button>
    </section>
  );
};