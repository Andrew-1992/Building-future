'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowRight,
  Send,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Youtube,
  ChevronUp,
  Award,
  Shield,
  Users,
  Building2,
  FileText,
  Briefcase,
  Home,
  Heart,
  Factory,
  Target,
  CheckCircle
} from 'lucide-react';

const footerData = {
  company: {
    name: 'Building Future Construction Co. Ltd',
    description: 'South Sudan\'s premier construction company, delivering excellence in government, NGO, commercial, and private sector projects since 2009.',
    logo: '/images/logo-dark.svg',
    address: 'Hai Malakal, Juba, Central Equatoria, South Sudan',
    phone: '+211 123 456 789',
    email: 'info@buildingfutureconstruction.com',
    emergency: '+211 987 654 321',
    hours: 'Monday - Friday: 8:00 AM - 5:00 PM',
    license: 'LIC-2024-001234',
    established: 2009
  },
  social: [
    { name: 'Facebook', icon: Facebook, href: '#', followers: '15K+' },
    { name: 'Twitter', icon: Twitter, href: '#', followers: '8K+' },
    { name: 'LinkedIn', icon: Linkedin, href: '#', followers: '12K+' },
    { name: 'Instagram', icon: Instagram, href: '#', followers: '10K+' },
    { name: 'YouTube', icon: Youtube, href: '#', followers: '5K+' }
  ],
  quickLinks: [
    { name: 'About Us', href: '/about', icon: Users },
    { name: 'Our Services', href: '/services', icon: Briefcase },
    { name: 'Projects', href: '/projects', icon: Building2 },
    { name: 'Safety', href: '/safety', icon: Shield },
    { name: 'News & Updates', href: '/news', icon: FileText },
    { name: 'Careers', href: '/careers', icon: Users },
    { name: 'Contact Us', href: '/contact', icon: Phone }
  ],
  services: [
    { name: 'Commercial Construction', href: '/services/commercial-construction', icon: Building2 },
    { name: 'Government Infrastructure', href: '/services/government-infrastructure', icon: Target },
    { name: 'NGO Facilities', href: '/services/ngo-facilities', icon: Heart },
    { name: 'Residential Development', href: '/services/residential-development', icon: Home },
    { name: 'Industrial Projects', href: '/services/industrial-projects', icon: Factory }
  ],
  resources: [
    { name: 'Project Gallery', href: '/projects' },
    { name: 'Case Studies', href: '/case-studies' },
    { name: 'Whitepapers', href: '/resources/whitepapers' },
    { name: 'Brochures', href: '/resources/brochures' },
    { name: 'FAQs', href: '/faqs' },
    { name: 'Blog', href: '/news' }
  ],
  legal: [
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' },
    { name: 'Cookie Policy', href: '/cookies' },
    { name: 'Accessibility', href: '/accessibility' },
    { name: 'Sitemap', href: '/sitemap' }
  ],
  certifications: [
    { name: 'ISO 9001:2025', icon: Award },
    { name: 'NEBOSH Certified', icon: Shield },
    { name: 'Government Licensed', icon: CheckCircle },
    { name: 'UN Vendor', icon: Users }
  ],
  testimonials: [
    {
      quote: "Building Future Construction delivered our airport project ahead of schedule with exceptional quality.",
      author: "John Deng",
      title: "Ministry of Transport",
      rating: 5
    },
    {
      quote: "Their professionalism and expertise made our complex renovation project seamless.",
      author: "Sarah Nyak",
      title: "UNMISS",
      rating: 5
    }
  ],
  awards: [
    { year: 2024, title: 'Best Infrastructure Project', organization: 'Africa Construction Awards' },
    { year: 2023, title: 'Safety Excellence Award', organization: 'OSH Association' },
    { year: 2023, title: 'Employer of the Year', organization: 'South Sudan Business Council' }
  ]
};

export const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribeStatus, setSubscribeStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Handle back to top button visibility
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate subscription
    setSubscribeStatus('success');
    setEmail('');
    setTimeout(() => setSubscribeStatus('idle'), 3000);
  };

  return (
    <footer className="bg-gray-900 text-gray-300 relative">
      {/* Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            key="back-to-top"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 z-50 w-12 h-12 bg-accent-500 rounded-full flex items-center justify-center text-white shadow-lg hover:bg-accent-600 transition-colors"
            aria-label="Back to top"
          >
            <ChevronUp className="h-6 w-6" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Main Footer */}
      <div className="relative">
        {/* Decorative Top Border */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-600 via-accent-500 to-primary-600" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* Footer Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Company Info - 3 columns */}
            <div className="lg:col-span-3">
              <div className="relative h-12 w-40 mb-4">
                <Image
                  src={footerData.company.logo}
                  alt={footerData.company.name}
                  fill
                  className="object-contain brightness-0 invert"
                />
              </div>
              <p className="text-sm text-gray-400 mb-4 leading-relaxed">
                {footerData.company.description}
              </p>

              {/* Certifications */}
              <div className="flex flex-wrap gap-2 mb-6">
                {footerData.certifications.map((cert, idx) => (
                  <div
                    key={idx}
                    className="flex items-center bg-gray-800 px-2 py-1 rounded text-xs"
                    title={cert.name}
                  >
                    <cert.icon className="h-3 w-3 mr-1 text-accent-400" />
                    <span>{cert.name}</span>
                  </div>
                ))}
              </div>

              {/* Social Links with Followers */}
              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Connect With Us</h4>
                <div className="flex flex-wrap gap-3">
                  {footerData.social.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      className="group relative"
                      aria-label={social.name}
                    >
                      <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-accent-500 transition-colors">
                        <social.icon className="h-5 w-5 text-gray-400 group-hover:text-white" />
                      </div>
                      <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                        {social.followers} followers
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Links - 2 columns */}
            <div className="lg:col-span-2">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                <span className="w-8 h-1 bg-accent-500 mr-3" />
                Quick Links
              </h3>
              <ul className="space-y-2">
                {footerData.quickLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="group flex items-center text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      <link.icon className="h-4 w-4 mr-2 text-gray-500 group-hover:text-accent-400" />
                      {link.name}
                      <ArrowRight className="h-3 w-3 ml-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services - 2 columns */}
            <div className="lg:col-span-2">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                <span className="w-8 h-1 bg-accent-500 mr-3" />
                Our Services
              </h3>
              <ul className="space-y-2">
                {footerData.services.map((service) => (
                  <li key={service.name}>
                    <Link
                      href={service.href}
                      className="group flex items-center text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      <service.icon className="h-4 w-4 mr-2 text-gray-500 group-hover:text-accent-400" />
                      {service.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info - 2 columns */}
            <div className="lg:col-span-2">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                <span className="w-8 h-1 bg-accent-500 mr-3" />
                Contact Info
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <MapPin className="h-5 w-5 mr-3 text-accent-400 flex-shrink-0" />
                  <span className="text-sm text-gray-400">{footerData.company.address}</span>
                </li>
                <li>
                  <a href={`tel:${footerData.company.phone}`} className="flex items-center text-sm text-gray-400 hover:text-white transition-colors">
                    <Phone className="h-5 w-5 mr-3 text-accent-400 flex-shrink-0" />
                    {footerData.company.phone}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${footerData.company.email}`} className="flex items-center text-sm text-gray-400 hover:text-white transition-colors">
                    <Mail className="h-5 w-5 mr-3 text-accent-400 flex-shrink-0" />
                    {footerData.company.email}
                  </a>
                </li>
                <li className="flex items-start">
                  <Clock className="h-5 w-5 mr-3 text-accent-400 flex-shrink-0" />
                  <span className="text-sm text-gray-400">{footerData.company.hours}</span>
                </li>
              </ul>

              {/* Emergency Contact */}
              <div className="mt-4 p-3 bg-gray-800 rounded-lg">
                <div className="text-xs text-gray-400 mb-1">24/7 Emergency</div>
                <a href={`tel:${footerData.company.emergency}`} className="text-sm font-semibold text-accent-400 hover:text-accent-300">
                  {footerData.company.emergency}
                </a>
              </div>

              {/* License Info */}
              <div className="mt-3 text-xs text-gray-500">
                License: {footerData.company.license}
              </div>
            </div>

            {/* Newsletter & Testimonials - 3 columns */}
            <div className="lg:col-span-3">
              {/* Newsletter */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-white mb-4">Subscribe to Our Newsletter</h3>
                <p className="text-sm text-gray-400 mb-3">
                  Get the latest updates on our projects and industry insights.
                </p>
                <form onSubmit={handleSubscribe} className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent pr-12"
                    required
                  />
                  <button
                    type="submit"
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-accent-500 rounded flex items-center justify-center hover:bg-accent-600 transition-colors"
                    aria-label="Subscribe"
                  >
                    <Send className="h-4 w-4 text-white" />
                  </button>
                </form>
                {subscribeStatus === 'success' && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-2 text-sm text-green-400"
                  >
                    Successfully subscribed!
                  </motion.p>
                )}
              </div>

              {/* Mini Testimonials */}
              <div>
                <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">
                  Client Feedback
                </h3>
                <div className="space-y-3">
                  {footerData.testimonials.map((testimonial, idx) => (
                    <div key={idx} className="bg-gray-800 p-3 rounded-lg">
                      <p className="text-sm text-gray-300 italic mb-2">"{testimonial.quote}"</p>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs font-medium text-white">{testimonial.author}</p>
                          <p className="text-xs text-gray-400">{testimonial.title}</p>
                        </div>
                        <div className="flex">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <svg key={i} className="h-3 w-3 text-yellow-400 fill-current" viewBox="0 0 20 20">
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Awards Section */}
          <div className="mt-12 pt-8 border-t border-gray-800">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4 text-center">
              Awards & Recognition
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {footerData.awards.map((award, idx) => (
                <div key={idx} className="flex items-center bg-gray-800/50 p-3 rounded-lg">
                  <Award className="h-8 w-8 text-accent-400 mr-3 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-white">{award.title}</p>
                    <p className="text-xs text-gray-400">{award.organization} • {award.year}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm">
            {/* Copyright */}
            <p className="text-gray-400 text-center md:text-left mb-4 md:mb-0">
              © {new Date().getFullYear()} {footerData.company.name}. All rights reserved.
              <span className="mx-2 text-gray-600">|</span>
              <span className="text-gray-500">Est. {footerData.company.established}</span>
            </p>

            {/* Legal Links */}
            <div className="flex flex-wrap justify-center gap-4">
              {footerData.legal.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-gray-400 hover:text-white transition-colors text-xs"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Built with love */}
            <div className="hidden lg:flex items-center text-gray-500 text-xs">
              <span>Built with</span>
              <span className="text-red-500 mx-1">❤️</span>
              <span>in South Sudan</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};