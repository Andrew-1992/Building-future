'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Building2, Users, Award, Clock, HardHat, MapPin } from 'lucide-react';

const stats = [
  {
    icon: Building2,
    value: '200+',
    label: 'Projects Completed',
    description: 'Across government, NGO & private sectors',
    color: 'from-blue-500 to-blue-600'
  },
  {
    icon: Users,
    value: '500+',
    label: 'Skilled Workers',
    description: 'Experienced professionals',
    color: 'from-green-500 to-green-600'
  },
  {
    icon: Award,
    value: '12',
    label: 'Industry Awards',
    description: 'For excellence in construction',
    color: 'from-purple-500 to-purple-600'
  },
  {
    icon: Clock,
    value: '15+',
    label: 'Years Experience',
    description: 'Serving South Sudan since 2009',
    color: 'from-orange-500 to-orange-600'
  },
  {
    icon: HardHat,
    value: '1M+',
    label: 'Safety Hours',
    description: 'Without lost-time incident',
    color: 'from-red-500 to-red-600'
  },
  {
    icon: MapPin,
    value: '10+',
    label: 'Locations',
    description: 'Across South Sudan',
    color: 'from-indigo-500 to-indigo-600'
  }
];

export const StatsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-16 bg-gradient-to-br from-primary-900 to-primary-800 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '30px 30px'
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              className="text-center group"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-r ${stat.color} rounded-xl flex items-center justify-center text-white shadow-lg group-hover:shadow-xl transition-all`}
              >
                <stat.icon className="h-8 w-8" />
              </motion.div>
              <motion.div
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ delay: index * 0.1 + 0.3, type: "spring" }}
                className="text-3xl font-bold text-white mb-1"
              >
                {stat.value}
              </motion.div>
              <div className="text-sm font-medium text-gray-300 mb-1">{stat.label}</div>
              <div className="text-xs text-gray-400">{stat.description}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};