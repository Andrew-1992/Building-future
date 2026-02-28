'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, CheckCircle, FileCheck, Shield, TrendingUp, Users } from 'lucide-react';

const certifications = [
  {
    id: 1,
    title: 'ISO 9001:2025',
    issuer: 'International Organization for Standardization',
    description: 'Quality Management Systems certified, ensuring consistent quality across all projects.',
    icon: Award,
    color: 'from-blue-500 to-blue-600',
    date: '2025'
  },
  {
    id: 2,
    title: 'NEBOSH Certification',
    issuer: 'National Examination Board in Occupational Safety and Health',
    description: 'Advanced safety management certification for construction environments.',
    icon: Shield,
    color: 'from-green-500 to-green-600',
    date: '2024'
  },
  {
    id: 3,
    title: 'Government Contractor License',
    issuer: 'Ministry of Infrastructure, South Sudan',
    description: 'Licensed to undertake government infrastructure projects of all scales.',
    icon: FileCheck,
    color: 'from-purple-500 to-purple-600',
    date: '2024'
  },
  {
    id: 4,
    title: 'UN Vendor Registration',
    issuer: 'United Nations Global Marketplace',
    description: 'Approved vendor for UN agencies operating in South Sudan.',
    icon: TrendingUp,
    color: 'from-orange-500 to-orange-600',
    date: '2024'
  },
  {
    id: 5,
    title: 'OSH Association Member',
    issuer: 'Occupational Safety and Health Association',
    description: 'Commitment to highest safety standards in the workplace.',
    icon: Users,
    color: 'from-red-500 to-red-600',
    date: '2024'
  },
  {
    id: 6,
    title: 'ISO 14001',
    issuer: 'Environmental Management Systems',
    description: 'Certified for environmental responsibility and sustainable practices.',
    icon: CheckCircle,
    color: 'from-indigo-500 to-indigo-600',
    date: '2025'
  }
];

export const Certifications = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-primary-50 text-primary-600 rounded-full text-sm font-semibold mb-4">
            Our Credentials
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Certifications &{' '}
            <span className="text-primary-600">Accreditations</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Recognized by leading international and national bodies for our commitment to excellence
          </p>
        </motion.div>

        {/* Certifications Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * index }}
              whileHover={{ y: -5 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-accent-600 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur" />
              <div className="relative bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
                {/* Icon */}
                <div className={`w-16 h-16 bg-gradient-to-r ${cert.color} rounded-xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform`}>
                  <cert.icon className="h-8 w-8" />
                </div>

                {/* Date Badge */}
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 bg-gray-100 text-gray-600 text-sm font-medium rounded-full">
                    {cert.date}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-2">{cert.title}</h3>
                <p className="text-sm text-primary-600 mb-3">{cert.issuer}</p>
                <p className="text-gray-600">{cert.description}</p>

                {/* Verification Link */}
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <a href="#" className="text-sm text-primary-600 hover:text-primary-700 font-medium inline-flex items-center group/link">
                    Verify Certificate
                    <span className="ml-1 group-hover/link:translate-x-1 transition-transform">→</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};