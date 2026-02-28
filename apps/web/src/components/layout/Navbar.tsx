'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  ChevronDown,
  Phone,
  Mail,
  MapPin,
  Clock,
  ChevronRight,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Youtube,
  Search,
  Award,
  Building2
} from 'lucide-react';

// Simplified navigation data
const navigationData = {
  mainNav: [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Projects', href: '/projects' },
    { name: 'Contact', href: '/contact' }
  ],
  topBar: {
    contact: {
      phone: '+211 123 456 789',
      email: 'info@buildingfutureconstruction.com',
      location: 'Juba, South Sudan',
      hours: 'Mon-Fri: 8AM - 5PM'
    },
    social: [
      { name: 'Facebook', icon: Facebook, href: '#', followers: '15K+' },
      { name: 'Twitter', icon: Twitter, href: '#', followers: '8K+' },
      { name: 'LinkedIn', icon: Linkedin, href: '#', followers: '12K+' },
      { name: 'Instagram', icon: Instagram, href: '#', followers: '10K+' },
      { name: 'YouTube', icon: Youtube, href: '#', followers: '5K+' }
    ],
    announcements: [
      { text: 'ISO 9001:2025 Certified', icon: Award },
      { text: 'New Headquarters Opening 2024', icon: Building2 }
    ]
  }
};

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const pathname = usePathname();
  const navbarRef = useRef<HTMLElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Handle scroll effect with cleanup
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Focus search input when modal opens
  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 100);
    }
  }, [searchOpen]);

  // Close on escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        setSearchOpen(false);
      }
    };
    
    window.addEventListener('keydown', handleEsc);
    
    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, []);

  // Close menus on route change
  useEffect(() => {
    setIsOpen(false);
    setSearchOpen(false);
    setSearchQuery('');
  }, [pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen || searchOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, searchOpen]);

  // Memoized handlers
  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  }, []);

  const handleMobileMenuToggle = useCallback(() => {
    setIsOpen(prev => !prev);
  }, []);

  const handleSearchToggle = useCallback(() => {
    setSearchOpen(prev => !prev);
    setSearchQuery('');
  }, []);

  return (
    <>
      {/* Top Announcement Bar - Orange */}
      <AnimatePresence mode="wait">
        {showAnnouncement && (
          <motion.div
            key="announcement-bar"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-[#F97316] text-white text-sm overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  {navigationData.topBar.announcements.map((item, idx) => (
                    <div key={`${item.text}-${idx}`} className="flex items-center">
                      <item.icon className="h-4 w-4 mr-2" />
                      <span>{item.text}</span>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => setShowAnnouncement(false)}
                  className="text-white/80 hover:text-white transition-colors"
                  aria-label="Close announcement"
                  type="button"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Bar - Black */}
      <div className="bg-black text-white text-sm py-2 hidden lg:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Contact Info */}
            <div className="flex items-center space-x-6">
              <a 
                href={`tel:${navigationData.topBar.contact.phone}`} 
                className="flex items-center hover:text-[#F97316] transition-colors group"
                aria-label={`Call us at ${navigationData.topBar.contact.phone}`}
              >
                <Phone className="h-4 w-4 mr-2 text-[#F97316]" />
                {navigationData.topBar.contact.phone}
              </a>
              <a 
                href={`mailto:${navigationData.topBar.contact.email}`} 
                className="flex items-center hover:text-[#F97316] transition-colors"
                aria-label={`Email us at ${navigationData.topBar.contact.email}`}
              >
                <Mail className="h-4 w-4 mr-2 text-[#F97316]" />
                {navigationData.topBar.contact.email}
              </a>
              <div className="flex items-center">
                <MapPin className="h-4 w-4 mr-2 text-[#F97316]" />
                {navigationData.topBar.contact.location}
              </div>
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-2 text-[#F97316]" />
                {navigationData.topBar.contact.hours}
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-3">
              {navigationData.topBar.social.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="relative group"
                  aria-label={`Follow us on ${social.name}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#F97316] transition-colors">
                    <social.icon className="h-4 w-4" />
                  </div>
                  <span className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                    {social.followers} followers
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar - White */}
      <nav
        ref={navbarRef}
        className={`sticky top-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-lg py-2'
            : 'bg-white py-4'
        }`}
        aria-label="Main navigation"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="relative z-10 group flex-shrink-0" aria-label="Home">
              <div className="relative h-12 w-48">
                <Image
                  src="/images/logo-dark.svg"
                  alt="Building Future Construction"
                  fill
                  className="object-contain transition-transform group-hover:scale-105"
                  priority
                />
              </div>
            </Link>

            {/* Desktop Navigation - Centered */}
            <div className="hidden lg:flex items-center justify-center flex-1 mx-8">
              <div className="flex items-center space-x-1">
                {navigationData.mainNav.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`px-4 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                      pathname === item.href
                        ? 'text-[#F97316] bg-orange-50'
                        : 'text-black hover:text-[#F97316] hover:bg-orange-50'
                    }`}
                    aria-current={pathname === item.href ? 'page' : undefined}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Right Section - Search and CTA */}
            <div className="hidden lg:flex items-center space-x-2 flex-shrink-0">
              {/* Search Button */}
              <div className="relative group">
                <button
                  onClick={handleSearchToggle}
                  className="p-2 text-black hover:text-[#F97316] hover:bg-orange-50 rounded-md transition-colors"
                  aria-label="Open search"
                  aria-expanded={searchOpen}
                  type="button"
                >
                  <Search className="h-5 w-5" />
                </button>
                <span className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                  Search (Ctrl+K)
                </span>
              </div>

              {/* CTA Button */}
              <Link
                href="/contact"
                className="ml-2 px-5 py-2.5 bg-[#F97316] text-white rounded-md font-medium hover:bg-orange-600 transition-all hover:shadow-lg hover:scale-105 whitespace-nowrap"
              >
                Inquiry
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center space-x-2 lg:hidden">
              <button
                onClick={handleSearchToggle}
                className="p-2 text-black hover:text-[#F97316]"
                aria-label="Open search"
                type="button"
              >
                <Search className="h-5 w-5" />
              </button>
              <button
                onClick={handleMobileMenuToggle}
                className="p-2 text-black hover:text-[#F97316] focus:outline-none relative z-50"
                aria-label={isOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isOpen}
                type="button"
              >
                <AnimatePresence mode="wait">
                  {isOpen ? (
                    <motion.div
                      key="close"
                      initial={{ rotate: -90 }}
                      animate={{ rotate: 0 }}
                      exit={{ rotate: 90 }}
                      transition={{ duration: 0.2 }}
                    >
                      <X className="h-6 w-6" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ rotate: 90 }}
                      animate={{ rotate: 0 }}
                      exit={{ rotate: -90 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Menu className="h-6 w-6" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <>
              <motion.div
                key="mobile-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
                onClick={() => setIsOpen(false)}
                aria-hidden="true"
              />
              <motion.div
                key="mobile-menu"
                initial={{ opacity: 0, x: '100%' }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: '100%' }}
                transition={{ type: 'tween', duration: 0.3 }}
                className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-white shadow-2xl z-50 overflow-hidden"
                role="dialog"
                aria-modal="true"
                aria-label="Mobile navigation menu"
              >
                <div className="h-full flex flex-col">
                  {/* Mobile Header */}
                  <div className="flex items-center justify-between p-4 border-b border-gray-200">
                    <div className="relative h-8 w-32">
                      <Image
                        src="/images/logo-dark.svg"
                        alt="Building Future Construction"
                        fill
                        className="object-contain"
                      />
                    </div>
                    <button
                      onClick={() => setIsOpen(false)}
                      className="p-2 hover:bg-orange-50 rounded-full text-black hover:text-[#F97316] transition-colors"
                      aria-label="Close menu"
                      type="button"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  {/* Mobile Navigation */}
                  <div className="flex-1 overflow-y-auto">
                    {/* Mobile Contact Bar */}
                    <div className="bg-orange-50 p-4 border-b border-gray-200">
                      <div className="space-y-2 text-sm">
                        <a 
                          href={`tel:${navigationData.topBar.contact.phone}`} 
                          className="flex items-center text-black hover:text-[#F97316] transition-colors"
                        >
                          <Phone className="h-4 w-4 mr-2 text-[#F97316]" />
                          {navigationData.topBar.contact.phone}
                        </a>
                        <a 
                          href={`mailto:${navigationData.topBar.contact.email}`} 
                          className="flex items-center text-black hover:text-[#F97316] transition-colors"
                        >
                          <Mail className="h-4 w-4 mr-2 text-[#F97316]" />
                          {navigationData.topBar.contact.email}
                        </a>
                        <div className="flex items-center text-black">
                          <MapPin className="h-4 w-4 mr-2 text-[#F97316]" />
                          {navigationData.topBar.contact.location}
                        </div>
                      </div>
                    </div>

                    {/* Mobile Navigation Links */}
                    <div className="p-4">
                      {navigationData.mainNav.map((item, index) => (
                        <motion.div
                          key={item.name}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                        >
                          <Link
                            href={item.href}
                            className="flex items-center py-3 text-black hover:text-[#F97316] border-b border-gray-100 last:border-0 transition-colors"
                            onClick={() => setIsOpen(false)}
                          >
                            <span className="font-medium">{item.name}</span>
                            <ChevronRight className="h-4 w-4 ml-auto text-gray-400" />
                          </Link>
                        </motion.div>
                      ))}
                    </div>

                    {/* Mobile CTA */}
                    <div className="p-4 bg-orange-50">
                      <Link
                        href="/contact"
                        className="block w-full bg-[#F97316] text-white text-center px-4 py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors"
                        onClick={() => setIsOpen(false)}
                      >
                        Get a Free Quote
                      </Link>
                      <div className="flex justify-center space-x-4 mt-4">
                        {navigationData.topBar.social.map((social) => (
                          <a
                            key={social.name}
                            href={social.href}
                            className="text-gray-500 hover:text-[#F97316] transition-colors"
                            aria-label={`Follow us on ${social.name}`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <social.icon className="h-5 w-5" />
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Search Modal */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              key="search-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 backdrop-blur-sm"
              onClick={handleSearchToggle}
              role="dialog"
              aria-modal="true"
              aria-label="Search modal"
            >
              <motion.div
                key="search-modal"
                initial={{ scale: 0.9, y: -50 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: -50 }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                className="w-full max-w-2xl mt-20 mx-4 bg-white rounded-lg shadow-2xl overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="p-4">
                  <div className="flex items-center border-b border-gray-200 pb-2">
                    <Search className="h-5 w-5 text-gray-400" />
                    <input
                      ref={searchInputRef}
                      type="text"
                      placeholder="Search projects, services, news... (Press ESC to close)"
                      value={searchQuery}
                      onChange={handleSearchChange}
                      className="flex-1 ml-2 outline-none text-black"
                      aria-label="Search input"
                    />
                    <button
                      onClick={handleSearchToggle}
                      className="p-1 hover:bg-orange-50 rounded text-black hover:text-[#F97316] transition-colors"
                      aria-label="Close search"
                      type="button"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                  
                  {/* Search Suggestions */}
                  {searchQuery && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-4"
                    >
                      <p className="text-sm text-gray-500 mb-2">Search results for "{searchQuery}"</p>
                      <div className="space-y-2">
                        {[
                          { title: 'Juba International Airport', category: 'Infrastructure Project' },
                          { title: 'Commercial Construction', category: 'Service' }
                        ].map((result, idx) => (
                          <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="p-2 hover:bg-orange-50 rounded cursor-pointer transition-colors"
                            onClick={handleSearchToggle}
                          >
                            <div className="font-medium text-black">{result.title}</div>
                            <div className="text-xs text-gray-500">{result.category}</div>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* Quick Links */}
                  {!searchQuery && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.2 }}
                      className="mt-4"
                    >
                      <p className="text-sm text-gray-500 mb-2">Quick Links</p>
                      <div className="grid grid-cols-2 gap-2">
                        {['Projects', 'Services', 'About Us', 'Contact'].map((link, idx) => (
                          <motion.div
                            key={link}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: idx * 0.1 }}
                          >
                            <Link
                              href={`/${link.toLowerCase().replace(' ', '-')}`}
                              className="block p-2 text-sm text-black hover:bg-orange-50 rounded hover:text-[#F97316] transition-colors text-center"
                              onClick={handleSearchToggle}
                            >
                              {link}
                            </Link>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};