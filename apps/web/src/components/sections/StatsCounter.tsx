'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Building2, Users, Award, Clock, Target, HardHat } from 'lucide-react';

// Stats data configuration
const stats = [
  {
    id: 1,
    label: 'Years of Experience',
    value: 15,
    suffix: '+',
    icon: Clock,
    color: 'bg-blue-100 text-blue-600',
    description: 'Serving South Sudan since 2009'
  },
  {
    id: 2,
    label: 'Projects Completed',
    value: 200,
    suffix: '+',
    icon: Building2,
    color: 'bg-green-100 text-green-600',
    description: 'Across government, NGO & private sector'
  },
  {
    id: 3,
    label: 'Skilled Workers',
    value: 500,
    suffix: '+',
    icon: Users,
    color: 'bg-purple-100 text-purple-600',
    description: 'Experienced professionals on our team'
  },
  {
    id: 4,
    label: 'Safety Awards',
    value: 12,
    suffix: '',
    icon: Award,
    color: 'bg-orange-100 text-orange-600',
    description: 'Recognized for excellence in safety'
  },
  {
    id: 5,
    label: 'Active Projects',
    value: 25,
    suffix: '+',
    icon: Target,
    color: 'bg-red-100 text-red-600',
    description: 'Currently under construction'
  },
  {
    id: 6,
    label: 'Safety Hours',
    value: 500,
    suffix: 'k+',
    icon: HardHat,
    color: 'bg-indigo-100 text-indigo-600',
    description: 'Without lost-time incident'
  }
];

// Individual counter component with animation
const Counter = ({ value, suffix, duration = 2000 }: { value: number; suffix: string; duration?: number }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number | null = null;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 3);
      const currentCount = Math.floor(easeOutQuart * value);
      
      setCount(currentCount);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(value);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [isInView, value, duration]);

  return (
    <span ref={ref} className="text-4xl md:text-5xl font-bold text-gray-900 tabular-nums">
      {count}{suffix}
    </span>
  );
};

// Main StatsCounter component
export const StatsCounter = () => {
  // For grid layout, we can show different numbers of stats based on screen size
  const [visibleStats, setVisibleStats] = useState(stats);

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-64 h-64 bg-primary-200 rounded-full mix-blend-multiply filter blur-3xl" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-accent-200 rounded-full mix-blend-multiply filter blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Impact by the{' '}
            <span className="text-primary-600 relative">
              Numbers
              <motion.span
                className="absolute -bottom-2 left-0 w-full h-1 bg-accent-500 rounded-full"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
              />
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Building Future Construction's track record speaks for itself through these key metrics
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 border border-gray-100"
            >
              <div className="flex items-start justify-between mb-4">
                {/* Icon with colored background */}
                <div className={`w-16 h-16 rounded-xl ${stat.color} flex items-center justify-center`}>
                  <stat.icon className="h-8 w-8" />
                </div>
                
                {/* Small decorative element */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="w-12 h-12 opacity-10"
                >
                  <svg viewBox="0 0 100 100" className="w-full h-full text-primary-600">
                    <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="2" />
                    <circle cx="50" cy="50" r="20" fill="none" stroke="currentColor" strokeWidth="2" />
                  </svg>
                </motion.div>
              </div>

              {/* Counter Value */}
              <div className="mb-2">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>

              {/* Label and Description */}
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                {stat.label}
              </h3>
              <p className="text-sm text-gray-500">
                {stat.description}
              </p>

              {/* Progress bar (optional visual element) */}
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: index * 0.1 + 0.5 }}
                className="h-1 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full mt-4 origin-left"
                style={{ width: `${Math.min(100, (stat.value / (stat.id === 6 ? 1000 : stat.id === 3 ? 1000 : stat.id === 2 ? 500 : 100)) * 100)}%` }}
              />
            </motion.div>
          ))}
        </div>

        {/* Additional Info Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 bg-primary-50 rounded-2xl p-8 text-center"
        >
          <div className="flex flex-col md:flex-row items-center justify-center gap-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                1
              </div>
              <div className="text-left">
                <div className="text-2xl font-bold text-gray-900">#1</div>
                <div className="text-sm text-gray-600">Construction Company in South Sudan</div>
              </div>
            </div>
            
            <div className="hidden md:block w-px h-12 bg-gray-300" />
            
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-accent-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                ISO
              </div>
              <div className="text-left">
                <div className="text-2xl font-bold text-gray-900">ISO 9001:2025</div>
                <div className="text-sm text-gray-600">Quality Management Certified</div>
              </div>
            </div>
            
            <div className="hidden md:block w-px h-12 bg-gray-300" />
            
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                5⭐
              </div>
              <div className="text-left">
                <div className="text-2xl font-bold text-gray-900">Safety Rating</div>
                <div className="text-sm text-gray-600">OSH Association Certified</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 text-center"
        >
          {['Government Licensed', 'NGO Approved', 'UN Certified', 'Community Trusted'].map((text, i) => (
            <div key={i} className="text-sm text-gray-500 font-medium">
              ✓ {text}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// Optional: Export a compact version for use in other pages
export const CompactStatsCounter = () => {
  // Show only first 4 stats in a 2x2 grid
  const compactStats = stats.slice(0, 4);

  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {compactStats.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className={`w-12 h-12 rounded-lg ${stat.color} flex items-center justify-center mx-auto mb-3`}>
                <stat.icon className="h-6 w-6" />
              </div>
              <Counter value={stat.value} suffix={stat.suffix} />
              <p className="text-sm text-gray-600 mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};