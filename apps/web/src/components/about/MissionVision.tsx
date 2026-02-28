'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Target, Eye, Heart, Shield, Users, Award, Clock, Handshake } from 'lucide-react';

const values = [
  {
    icon: Shield,
    title: 'Integrity',
    description: 'We conduct business with honesty, transparency, and ethical practices.',
    color: 'from-blue-500 to-blue-600'
  },
  {
    icon: Award,
    title: 'Quality',
    description: 'We deliver excellence in every project, exceeding industry standards.',
    color: 'from-green-500 to-green-600'
  },
  {
    icon: Users,
    title: 'Teamwork',
    description: 'We collaborate effectively, valuing every team member\'s contribution.',
    color: 'from-purple-500 to-purple-600'
  },
  {
    icon: Clock,
    title: 'Timeliness',
    description: 'We respect deadlines and deliver projects on schedule, every time.',
    color: 'from-orange-500 to-orange-600'
  },
  {
    icon: Heart,
    title: 'Community',
    description: 'We invest in local communities and create lasting positive impact.',
    color: 'from-red-500 to-red-600'
  },
  {
    icon: Handshake,
    title: 'Partnership',
    description: 'We build lasting relationships with clients, suppliers, and stakeholders.',
    color: 'from-indigo-500 to-indigo-600'
  }
];

export const MissionVision = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <section ref={ref} className="py-24 bg-gray-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, #0B3D91 1px, transparent 0)',
          backgroundSize: '30px 30px'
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
          <span className="inline-block px-4 py-2 bg-primary-100 text-primary-600 rounded-full text-sm font-semibold mb-4">
            Our Purpose
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Mission, Vision &{' '}
            <span className="text-primary-600">Values</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Guided by a clear purpose and strong principles that drive everything we do
          </p>
        </motion.div>

        {/* Mission & Vision Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* Mission Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            whileHover={{ y: -5 }}
            className="group relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-accent-600 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl" />
            <div className="relative bg-white rounded-2xl shadow-xl p-8 overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-50 rounded-full -mr-16 -mt-16" />
              
              <div className="relative">
                <div className="w-16 h-16 bg-primary-100 rounded-xl flex items-center justify-center mb-6">
                  <Target className="h-8 w-8 text-primary-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  To transform South Sudan's infrastructure landscape by delivering exceptional 
                  construction solutions that exceed client expectations, create sustainable value, 
                  and contribute to national development.
                </p>
                <div className="mt-6 flex items-center text-primary-600">
                  <span className="text-sm font-semibold">Driving progress</span>
                  <div className="flex-1 h-px bg-gradient-to-r from-primary-600 to-transparent ml-4" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Vision Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            whileHover={{ y: -5 }}
            className="group relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-accent-600 to-primary-600 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl" />
            <div className="relative bg-white rounded-2xl shadow-xl p-8 overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent-50 rounded-full -mr-16 -mt-16" />
              
              <div className="relative">
                <div className="w-16 h-16 bg-accent-100 rounded-xl flex items-center justify-center mb-6">
                  <Eye className="h-8 w-8 text-accent-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  To be the most trusted and respected construction company in South Sudan, 
                  recognized for excellence, innovation, and our positive impact on communities 
                  and the nation's development.
                </p>
                <div className="mt-6 flex items-center text-accent-600">
                  <span className="text-sm font-semibold">Shaping tomorrow</span>
                  <div className="flex-1 h-px bg-gradient-to-r from-accent-600 to-transparent ml-4" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Values Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {values.map((value, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ 
                y: -5,
                transition: { type: "spring", stiffness: 400 }
              }}
              className="group relative"
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${value.color} rounded-xl opacity-0 group-hover:opacity-10 transition-opacity`} />
              <div className="relative bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                <div className={`w-12 h-12 bg-gradient-to-r ${value.color} rounded-lg flex items-center justify-center mb-4 text-white`}>
                  <value.icon className="h-6 w-6" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">{value.title}</h4>
                <p className="text-gray-600 text-sm">{value.description}</p>
                
                {/* Animated Corner */}
                <div className={`absolute bottom-2 right-2 w-8 h-8 border-b-2 border-r-2 border-transparent group-hover:border-${value.color.split('-')[1]}-500 transition-all duration-300 rounded-br-lg`} />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};