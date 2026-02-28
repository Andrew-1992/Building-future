'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Calendar, Building2, Users, Trophy, Target, Globe } from 'lucide-react';

const timelineEvents = [
  {
    year: 2009,
    title: 'Company Founded',
    description: 'Building Future Construction established in Juba, South Sudan with a vision to transform the construction industry.',
    icon: Building2,
    color: 'from-blue-500 to-blue-600',
    achievements: ['Started with 15 employees', 'First office in Juba', 'Initial capital investment']
  },
  {
    year: 2012,
    title: 'First Major Government Contract',
    description: 'Awarded first government infrastructure project, marking our entry into public sector construction.',
    icon: Target,
    color: 'from-green-500 to-green-600',
    achievements: ['Ministry of Infrastructure project', 'Expanded to 50 employees', 'Opened second office']
  },
  {
    year: 2015,
    title: 'International NGO Partnership',
    description: 'Began working with international NGOs, establishing reputation for quality humanitarian facilities.',
    icon: Globe,
    color: 'from-purple-500 to-purple-600',
    achievements: ['UN projects commenced', 'ISO 9001 certification', '100+ employees']
  },
  {
    year: 2018,
    title: 'Expansion into Commercial Sector',
    description: 'Launched commercial construction division, delivering major retail and office complexes.',
    icon: Building2,
    color: 'from-orange-500 to-orange-600',
    achievements: ['First shopping mall', 'Commercial complex', '200+ employees']
  },
  {
    year: 2021,
    title: 'Safety Excellence Award',
    description: 'Recognized for outstanding safety record with 1 million work hours without lost-time incident.',
    icon: Trophy,
    color: 'from-red-500 to-red-600',
    achievements: ['Safety award', 'NEBOSH certification', '300+ employees']
  },
  {
    year: 2024,
    title: 'Industry Leader',
    description: 'Now the premier construction company in South Sudan with over 500 skilled professionals.',
    icon: Users,
    color: 'from-indigo-500 to-indigo-600',
    achievements: ['500+ employees', '200+ projects', 'Market leader']
  }
];

export const CompanyTimeline = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 bg-gray-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(45deg, #0B3D91 1px, transparent 1px)',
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
            Our Journey
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Company{' '}
            <span className="text-primary-600">Timeline</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Tracing our growth and milestones from 2009 to present
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-primary-200 via-accent-200 to-primary-200" />

          {timelineEvents.map((event, index) => (
            <motion.div
              key={event.year}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: index * 0.2 }}
              className={`relative flex items-center mb-12 ${
                index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
              }`}
            >
              {/* Content */}
              <div className={`w-1/2 ${index % 2 === 0 ? 'pr-12 text-right' : 'pl-12'}`}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-white rounded-2xl shadow-lg p-6 relative group"
                >
                  {/* Year Badge */}
                  <div className={`absolute top-0 ${
                    index % 2 === 0 ? 'right-0 -mr-4' : 'left-0 -ml-4'
                  } transform -translate-y-1/2`}>
                    <div className={`w-12 h-12 bg-gradient-to-r ${event.color} rounded-full flex items-center justify-center text-white font-bold shadow-lg`}>
                      <Calendar className="h-5 w-5" />
                    </div>
                  </div>

                  <div className="mb-4">
                    <span className={`text-2xl font-bold bg-gradient-to-r ${event.color} bg-clip-text text-transparent`}>
                      {event.year}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
                  <p className="text-gray-600 mb-4">{event.description}</p>

                  {/* Achievements */}
                  <div className="space-y-2">
                    {event.achievements.map((achievement, i) => (
                      <div key={i} className="flex items-center text-sm text-gray-500">
                        <div className={`w-1.5 h-1.5 bg-gradient-to-r ${event.color} rounded-full mr-2`} />
                        {achievement}
                      </div>
                    ))}
                  </div>

                  {/* Icon */}
                  <div className={`absolute bottom-4 ${
                    index % 2 === 0 ? 'left-4' : 'right-4'
                  } opacity-10`}>
                    <event.icon className="h-12 w-12" />
                  </div>
                </motion.div>
              </div>

              {/* Center Point */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4">
                <div className={`w-4 h-4 bg-gradient-to-r ${event.color} rounded-full animate-ping opacity-50`} />
                <div className={`w-4 h-4 bg-gradient-to-r ${event.color} rounded-full absolute inset-0`} />
              </div>

              {/* Empty space for alternating layout */}
              <div className="w-1/2" />
            </motion.div>
          ))}
        </div>

        {/* Future Vision */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.2 }}
          className="mt-16 text-center"
        >
          <div className="inline-block bg-gradient-to-r from-primary-600 to-accent-600 p-1 rounded-2xl">
            <div className="bg-white rounded-xl px-8 py-4">
              <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-600">
                Building Tomorrow, Today
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};