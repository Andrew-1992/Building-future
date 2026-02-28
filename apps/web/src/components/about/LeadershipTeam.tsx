'use client';

import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Linkedin, Mail, Phone, Award, ChevronLeft, ChevronRight } from 'lucide-react';

const team = [
  {
    id: 1,
    name: 'James Malual',
    role: 'CEO & Founder',
    qualification: 'MSc Civil Engineering, 25+ years experience',
    bio: 'James founded Building Future Construction in 2009 with a vision to transform South Sudan\'s construction industry. Under his leadership, the company has grown to become the nation\'s premier construction firm.',
    expertise: ['Strategic Planning', 'Project Management', 'Business Development'],
    image: '/images/team/james.jpg',
    social: {
      linkedin: '#',
      email: 'james.malual@bfc.com',
      phone: '+211 123 456 789'
    },
    education: [
      'MSc Civil Engineering - University of Nairobi',
      'MBA - Strathmore University',
      'Project Management Professional (PMP)'
    ]
  },
  {
    id: 2,
    name: 'Mary Aluel',
    role: 'Projects Director',
    qualification: 'BSc Civil Engineering, 18+ years experience',
    bio: 'Mary oversees all construction projects, ensuring they meet the highest standards of quality, safety, and timeliness. Her technical expertise and leadership have been crucial to our success.',
    expertise: ['Project Execution', 'Quality Control', 'Team Leadership'],
    image: '/images/team/mary.jpg',
    social: {
      linkedin: '#',
      email: 'mary.aluel@bfc.com',
      phone: '+211 123 456 790'
    },
    education: [
      'BSc Civil Engineering - University of Khartoum',
      'MBA - ESAMI',
      'Certified Construction Manager (CCM)'
    ]
  },
  {
    id: 3,
    name: 'David Wani',
    role: 'Safety Director',
    qualification: 'NEBOSH Diploma, 15+ years experience',
    bio: 'David leads our safety initiatives, ensuring every worksite meets international safety standards. His commitment to safety has helped us achieve an exemplary safety record.',
    expertise: ['Safety Management', 'Risk Assessment', 'Training'],
    image: '/images/team/david.jpg',
    social: {
      linkedin: '#',
      email: 'david.wani@bfc.com',
      phone: '+211 123 456 791'
    },
    education: [
      'NEBOSH International Diploma',
      'IOSH Managing Safely',
      'OSHA Certified'
    ]
  },
  {
    id: 4,
    name: 'Grace Nyibol',
    role: 'Commercial Manager',
    qualification: 'MBA, 12+ years experience',
    bio: 'Grace manages client relationships, contracts, and business development. Her strategic approach has helped secure major projects and build lasting partnerships.',
    expertise: ['Contract Negotiation', 'Client Relations', 'Business Strategy'],
    image: '/images/team/grace.jpg',
    social: {
      linkedin: '#',
      email: 'grace.nyibol@bfc.com',
      phone: '+211 123 456 792'
    },
    education: [
      'MBA - University of Juba',
      'BCom - Makerere University',
      'Certified Contract Manager'
    ]
  },
  {
    id: 5,
    name: 'Peter Gatkuoth',
    role: 'Technical Director',
    qualification: 'MSc Structural Engineering, 20+ years',
    bio: 'Peter leads our technical team, ensuring all designs and engineering solutions are innovative, efficient, and structurally sound.',
    expertise: ['Structural Design', 'Engineering Solutions', 'Technical Innovation'],
    image: '/images/team/peter.jpg',
    social: {
      linkedin: '#',
      email: 'peter.gatkuoth@bfc.com',
      phone: '+211 123 456 793'
    },
    education: [
      'MSc Structural Engineering - University of Cape Town',
      'BEng Civil - University of Khartoum',
      'Professional Engineer (PE)'
    ]
  },
  {
    id: 6,
    name: 'Sarah Nyandeng',
    role: 'HR Director',
    qualification: 'MA Human Resources, 14+ years',
    bio: 'Sarah ensures we attract, develop, and retain the best talent in the industry. She fosters a culture of excellence, inclusion, and continuous learning.',
    expertise: ['Talent Management', 'Organizational Development', 'Training'],
    image: '/images/team/sarah.jpg',
    social: {
      linkedin: '#',
      email: 'sarah.nyandeng@bfc.com',
      phone: '+211 123 456 794'
    },
    education: [
      'MA Human Resources - University of Nairobi',
      'CIPD Certified',
      'BCom - University of Juba'
    ]
  }
];

export const LeadershipTeam = () => {
  const [selectedMember, setSelectedMember] = useState<typeof team[0] | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 bg-white relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-64 h-64 bg-primary-200 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-64 h-64 bg-accent-200 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-primary-50 text-primary-600 rounded-full text-sm font-semibold mb-4">
            Our Leadership
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Meet the{' '}
            <span className="text-primary-600">Team</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experienced leaders dedicated to excellence and innovation in construction
          </p>
        </motion.div>

        {/* Team Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {team.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * index }}
              whileHover={{ y: -5 }}
              className="group relative cursor-pointer"
              onClick={() => setSelectedMember(member)}
            >
              <div className="relative bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
                {/* Image Container */}
                <div className="relative h-80 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent z-10" />
                  <div className="absolute inset-0 bg-gray-300">
                    {/* Replace with actual image */}
                    <div className="w-full h-full flex items-center justify-center text-gray-500">
                      {member.name}
                    </div>
                  </div>

                  {/* Social Links Overlay */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    className="absolute bottom-4 left-4 right-4 z-20 flex justify-center space-x-3"
                  >
                    <a href={member.social.linkedin} className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors">
                      <Linkedin className="h-5 w-5" />
                    </a>
                    <a href={`mailto:${member.social.email}`} className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors">
                      <Mail className="h-5 w-5" />
                    </a>
                    <a href={`tel:${member.social.phone}`} className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors">
                      <Phone className="h-5 w-5" />
                    </a>
                  </motion.div>

                  {/* Role Badge */}
                  <div className="absolute top-4 left-4 z-20">
                    <span className="px-3 py-1 bg-accent-500 text-white text-sm font-medium rounded-full">
                      {member.role}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-primary-600 font-medium mb-2">{member.qualification}</p>
                  <p className="text-gray-600 text-sm line-clamp-2">{member.bio}</p>

                  {/* Expertise Tags */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {member.expertise.map((skill, i) => (
                      <span key={i} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* View Profile Indicator */}
                <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-primary-500 to-accent-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Team Member Modal */}
        <AnimatePresence>
          {selectedMember && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
              onClick={() => setSelectedMember(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative p-8">
                  {/* Close Button */}
                  <button
                    onClick={() => setSelectedMember(null)}
                    className="absolute top-4 right-4 w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                  >
                    ✕
                  </button>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Left Column - Image */}
                    <div className="md:col-span-1">
                      <div className="relative h-80 rounded-xl overflow-hidden bg-gray-300 mb-4">
                        <div className="absolute inset-0 flex items-center justify-center text-gray-500">
                          {selectedMember.name}
                        </div>
                      </div>

                      {/* Social Links */}
                      <div className="flex justify-center space-x-3 mb-6">
                        <a href={selectedMember.social.linkedin} className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 hover:bg-primary-600 hover:text-white transition-colors">
                          <Linkedin className="h-5 w-5" />
                        </a>
                        <a href={`mailto:${selectedMember.social.email}`} className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 hover:bg-primary-600 hover:text-white transition-colors">
                          <Mail className="h-5 w-5" />
                        </a>
                        <a href={`tel:${selectedMember.social.phone}`} className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 hover:bg-primary-600 hover:text-white transition-colors">
                          <Phone className="h-5 w-5" />
                        </a>
                      </div>

                      {/* Quick Info */}
                      <div className="bg-gray-50 rounded-xl p-4">
                        <h4 className="font-semibold text-gray-900 mb-2">Quick Info</h4>
                        <p className="text-sm text-gray-600 mb-2">
                          <span className="font-medium">Role:</span> {selectedMember.role}
                        </p>
                        <p className="text-sm text-gray-600">
                          <span className="font-medium">Experience:</span> {selectedMember.qualification}
                        </p>
                      </div>
                    </div>

                    {/* Right Column - Details */}
                    <div className="md:col-span-2">
                      <h2 className="text-3xl font-bold text-gray-900 mb-2">{selectedMember.name}</h2>
                      <p className="text-xl text-primary-600 mb-4">{selectedMember.role}</p>
                      
                      <div className="prose max-w-none mb-6">
                        <p className="text-gray-700 leading-relaxed">{selectedMember.bio}</p>
                      </div>

                      {/* Education */}
                      <div className="mb-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                          <Award className="h-5 w-5 text-primary-600 mr-2" />
                          Education & Certifications
                        </h3>
                        <ul className="space-y-2">
                          {selectedMember.education.map((edu, i) => (
                            <li key={i} className="flex items-start">
                              <span className="w-1.5 h-1.5 bg-primary-600 rounded-full mt-2 mr-2" />
                              <span className="text-gray-700">{edu}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Expertise */}
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-3">Areas of Expertise</h3>
                        <div className="flex flex-wrap gap-2">
                          {selectedMember.expertise.map((skill, i) => (
                            <span key={i} className="px-4 py-2 bg-primary-50 text-primary-700 rounded-lg text-sm font-medium">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};