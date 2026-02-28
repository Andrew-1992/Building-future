'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Building2, DollarSign, Clock, Award, HardHat, TrendingUp } from 'lucide-react';

const stats = [
  {
    icon: Building2,
    value: '200+',
    label: 'Projects Delivered',
    description: 'Successfully completed across all sectors',
    color: 'from-blue-500 to-blue-600',
    trend: '+25%'
  },
  {
    icon: DollarSign,
    value: '$500M+',
    label: 'Project Value',
    description: 'Total construction value delivered',
    color: 'from-green-500 to-green-600',
    trend: '+32%'
  },
  {
    icon: Clock,
    value: '98%',
    label: 'On-Time Delivery',
    description: 'Projects completed on or before schedule',
    color: 'from-purple-500 to-purple-600',
    trend: '+5%'
  },
  {
    icon: Award,
    value: '12',
    label: 'Industry Awards',
    description: 'Recognition for excellence',
    color: 'from-orange-500 to-orange-600',
    trend: '2 in 2024'
  },
  {
    icon: HardHat,
    value: '1M+',
    label: 'Safe Work Hours',
    description: 'Without lost-time incident',
    color: 'from-red-500 to-red-600',
    trend: 'Record safety'
  },
  {
    icon: TrendingUp,
    value: '100%',
    label: 'Client Satisfaction',
    description: 'Repeat business rate',
    color: 'from-indigo-500 to-indigo-600',
    trend: 'Excellent'
  }
];

export const ProjectStats = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-16 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="relative group"
            >
              <div className="text-center">
                <div className={`w-12 h-12 mx-auto mb-3 bg-gradient-to-r ${stat.color} rounded-lg flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform`}>
                  <stat.icon className="h-6 w-6" />
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-sm font-medium text-gray-700 mb-1">{stat.label}</div>
                <div className="text-xs text-gray-500">{stat.description}</div>
                
                {/* Trend Indicator */}
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: index * 0.1 + 0.3 }}
                  className="absolute -top-2 -right-2 bg-green-100 text-green-600 text-xs px-2 py-1 rounded-full"
                >
                  {stat.trend}
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};