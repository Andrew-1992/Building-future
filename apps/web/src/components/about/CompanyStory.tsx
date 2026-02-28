'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Image from 'next/image';
import { Building2, Users, Trophy, Target } from 'lucide-react';

export const CompanyStory = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const milestones = [
    { icon: Building2, label: 'Projects Completed', value: '200+' },
    { icon: Users, label: 'Skilled Workers', value: '500+' },
    { icon: Trophy, label: 'Industry Awards', value: '12' },
    { icon: Target, label: 'Years Experience', value: '15+' }
  ];

  return (
    <section ref={ref} className="py-24 bg-white relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-200 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-200 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative h-[600px] rounded-2xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-t from-primary-900/80 via-transparent to-transparent z-10" />
              <div className="absolute inset-0 bg-gray-300">
                {/* Replace with actual image */}
                <div className="w-full h-full flex items-center justify-center text-gray-500">
                  Company Image Placeholder
                </div>
              </div>
              
              {/* Floating Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 }}
                className="absolute bottom-8 left-8 right-8 z-20 grid grid-cols-2 gap-4"
              >
                {milestones.slice(0, 2).map((item, index) => (
                  <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                    <item.icon className="h-6 w-6 text-accent-400 mb-2" />
                    <div className="text-2xl font-bold text-white">{item.value}</div>
                    <div className="text-sm text-gray-200">{item.label}</div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Decorative Badge */}
            <motion.div
              initial={{ scale: 0 }}
              animate={isInView ? { scale: 1 } : {}}
              transition={{ delay: 0.6, type: "spring" }}
              className="absolute -top-4 -right-4 w-24 h-24 bg-accent-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-xl"
            >
              Since<br />2009
            </motion.div>
          </motion.div>

          {/* Right Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <motion.span
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
              className="inline-block px-4 py-2 bg-primary-50 text-primary-600 rounded-full text-sm font-semibold mb-6"
            >
              Our Story
            </motion.span>

            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Building Excellence for{' '}
              <span className="text-primary-600">Over 15 Years</span>
            </h2>

            <div className="space-y-6 text-gray-600">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 }}
                className="text-lg leading-relaxed"
              >
                Building Future Construction Co. Ltd was founded in 2009 with a clear vision: 
                to transform South Sudan's construction landscape through quality, integrity, 
                and innovation. What started as a small team of dedicated professionals has 
                grown into the nation's premier construction company.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 }}
                className="text-lg leading-relaxed"
              >
                Over the years, we've successfully delivered over 200 projects across government, 
                NGO, commercial, and private sectors. Our portfolio includes critical infrastructure, 
                humanitarian facilities, commercial complexes, and residential developments that 
                have helped shape the nation's growth.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5 }}
                className="text-lg leading-relaxed"
              >
                Today, with a team of over 500 skilled professionals and state-of-the-art equipment, 
                we continue to set the standard for construction excellence in South Sudan. Our 
                commitment to safety, quality, and timely delivery has earned us the trust of 
                the most demanding clients.
              </motion.p>
            </div>

            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 }}
              className="grid grid-cols-2 gap-6 mt-8 pt-8 border-t border-gray-200"
            >
              {milestones.slice(2, 4).map((item, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                    <item.icon className="h-6 w-6 text-primary-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gray-900">{item.value}</div>
                    <div className="text-sm text-gray-500">{item.label}</div>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};