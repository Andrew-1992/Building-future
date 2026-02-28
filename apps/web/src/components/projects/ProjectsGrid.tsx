'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { Calendar, MapPin, ArrowRight, ZoomIn, Filter } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Juba International Airport Terminal',
    category: 'infrastructure',
    subCategory: 'Transportation',
    location: 'Juba, South Sudan',
    completionDate: '2023',
    client: 'Ministry of Transport',
    value: '$45M',
    description: 'Construction of new 5000sqm terminal building with modern facilities and enhanced security features.',
    image: '/images/projects/airport.jpg',
    href: '/projects/juba-airport-terminal',
    featured: true,
    completed: true,
    tags: ['Airport', 'Infrastructure', 'Government'],
    gallery: ['/images/projects/airport-1.jpg', '/images/projects/airport-2.jpg', '/images/projects/airport-3.jpg'],
    team: ['James Malual', 'Mary Aluel', 'Peter Gatkuoth'],
    challenges: [
      'Working within operational airport constraints',
      'Complex security requirements',
      'Tight 18-month schedule'
    ],
    solutions: [
      'Phased construction approach',
      'Advanced security integration',
      'Accelerated construction methods'
    ]
  },
  {
    id: 2,
    title: 'UNMISS Headquarters Renovation',
    category: 'commercial',
    subCategory: 'Office',
    location: 'Juba, South Sudan',
    completionDate: '2023',
    client: 'United Nations',
    value: '$28M',
    description: 'Complete renovation of administrative buildings including seismic retrofit and smart building technology.',
    image: '/images/projects/unmiss.jpg',
    href: '/projects/unmiss-headquarters',
    featured: true,
    completed: true,
    tags: ['Renovation', 'Smart Building', 'UN'],
    gallery: ['/images/projects/unmiss-1.jpg', '/images/projects/unmiss-2.jpg'],
    team: ['Mary Aluel', 'David Wani', 'Sarah Nyandeng'],
    challenges: [
      'Minimizing disruption to UN operations',
      'International security standards',
      'Historic preservation requirements'
    ],
    solutions: [
      'Off-hours construction schedule',
      'UN-certified security systems',
      'Preservation-focused approach'
    ]
  },
  {
    id: 3,
    title: 'Nile Commercial Complex',
    category: 'commercial',
    subCategory: 'Retail',
    location: 'Juba, South Sudan',
    completionDate: '2023',
    client: 'Nile Holdings',
    value: '$32M',
    description: 'Mixed-use commercial development with retail spaces, offices, and underground parking.',
    image: '/images/projects/nile-complex.jpg',
    href: '/projects/nile-commercial-complex',
    featured: true,
    completed: true,
    tags: ['Mixed-Use', 'Retail', 'Commercial'],
    gallery: ['/images/projects/nile-1.jpg', '/images/projects/nile-2.jpg', '/images/projects/nile-3.jpg'],
    team: ['Peter Gatkuoth', 'Grace Nyibol', 'James Malual'],
    challenges: [
      'Complex foundation in flood-prone area',
      'Mixed-use integration',
      'High-end finish requirements'
    ],
    solutions: [
      'Deep pile foundation system',
      'Zoned HVAC and electrical systems',
      'Premium material selection'
    ]
  },
  {
    id: 4,
    title: 'Juba Teaching Hospital Extension',
    category: 'healthcare',
    subCategory: 'Medical',
    location: 'Juba, South Sudan',
    completionDate: '2023',
    client: 'Ministry of Health',
    value: '$52M',
    description: 'New wing with 200 beds, operating theaters, and emergency department.',
    image: '/images/projects/hospital.jpg',
    href: '/projects/juba-hospital',
    featured: true,
    completed: true,
    tags: ['Healthcare', 'Hospital', 'Medical'],
    gallery: ['/images/projects/hospital-1.jpg', '/images/projects/hospital-2.jpg'],
    team: ['Mary Aluel', 'David Wani', 'Sarah Nyandeng'],
    challenges: [
      'Medical facility compliance',
      'Infection control requirements',
      'Emergency power systems'
    ],
    solutions: [
      'Healthcare-grade materials',
      'Isolation room protocols',
      'Redundant power systems'
    ]
  },
  {
    id: 5,
    title: 'Customs Warehouse Facility',
    category: 'industrial',
    subCategory: 'Warehouse',
    location: 'Nimule, South Sudan',
    completionDate: '2023',
    client: 'South Sudan Customs',
    value: '$18M',
    description: 'Modern warehouse and office complex with advanced security and inventory systems.',
    image: '/images/projects/warehouse.jpg',
    href: '/projects/customs-warehouse',
    featured: false,
    completed: true,
    tags: ['Industrial', 'Warehouse', 'Security'],
    gallery: ['/images/projects/warehouse-1.jpg', '/images/projects/warehouse-2.jpg'],
    team: ['Peter Gatkuoth', 'James Malual', 'Grace Nyibol'],
    challenges: [
      'Border location security',
      'Large span warehouse design',
      'Customs inspection areas'
    ],
    solutions: [
      'Perimeter security integration',
      'Steel frame construction',
      'Flexible inspection bays'
    ]
  },
  {
    id: 6,
    title: 'Peace Residential Estate',
    category: 'residential',
    subCategory: 'Housing',
    location: 'Juba, South Sudan',
    completionDate: '2023',
    client: 'Private Developer',
    value: '$65M',
    description: '50 luxury homes with community facilities, landscaping, and security features.',
    image: '/images/projects/estate.jpg',
    href: '/projects/peace-estate',
    featured: true,
    completed: true,
    tags: ['Residential', 'Luxury', 'Community'],
    gallery: ['/images/projects/estate-1.jpg', '/images/projects/estate-2.jpg', '/images/projects/estate-3.jpg'],
    team: ['James Malual', 'Mary Aluel', 'Grace Nyibol'],
    challenges: [
      'Master-planned community',
      'Infrastructure integration',
      'Quality consistency across units'
    ],
    solutions: [
      'Phased development approach',
      'Central utility systems',
      'Standardized construction methods'
    ]
  },
  {
    id: 7,
    title: 'Ministry of Finance Tower',
    category: 'commercial',
    subCategory: 'Office',
    location: 'Juba, South Sudan',
    completionDate: '2024',
    client: 'Ministry of Finance',
    value: '$38M',
    description: '12-story office tower with modern amenities and energy-efficient systems.',
    image: '/images/projects/finance-tower.jpg',
    href: '/projects/finance-tower',
    featured: false,
    completed: false,
    progress: 65,
    tags: ['High-Rise', 'Office', 'Government'],
    gallery: ['/images/projects/finance-1.jpg', '/images/projects/finance-2.jpg'],
    team: ['Peter Gatkuoth', 'David Wani', 'Sarah Nyandeng'],
    challenges: [
      'High-rise construction expertise',
      'Urban site constraints',
      'Government security requirements'
    ],
    solutions: [
      'Specialized high-rise team',
      'Just-in-time material delivery',
      'Integrated security systems'
    ]
  },
  {
    id: 8,
    title: 'Juba International School',
    category: 'educational',
    subCategory: 'School',
    location: 'Juba, South Sudan',
    completionDate: '2024',
    client: 'Ministry of Education',
    value: '$22M',
    description: 'Modern educational facility with classrooms, labs, and sports facilities.',
    image: '/images/projects/school.jpg',
    href: '/projects/juba-school',
    featured: false,
    completed: false,
    progress: 80,
    tags: ['Education', 'School', 'Community'],
    gallery: ['/images/projects/school-1.jpg', '/images/projects/school-2.jpg'],
    team: ['Mary Aluel', 'James Malual', 'Grace Nyibol'],
    challenges: [
      'Educational design requirements',
      'Multi-building campus',
      'Sports facility construction'
    ],
    solutions: [
      'Specialized classroom design',
      'Campus master planning',
      'Regulation-sized sports fields'
    ]
  },
  {
    id: 9,
    title: 'WFP Humanitarian Hub',
    category: 'ngo',
    subCategory: 'Humanitarian',
    location: 'Juba, South Sudan',
    completionDate: '2024',
    client: 'World Food Programme',
    value: '$15M',
    description: 'Humanitarian logistics hub with warehouses, offices, and training facilities.',
    image: '/images/projects/wfp-hub.jpg',
    href: '/projects/wfp-hub',
    featured: false,
    completed: false,
    progress: 45,
    tags: ['NGO', 'Humanitarian', 'Logistics'],
    gallery: ['/images/projects/wfp-1.jpg', '/images/projects/wfp-2.jpg'],
    team: ['David Wani', 'Peter Gatkuoth', 'Sarah Nyandeng'],
    challenges: [
      'Rapid deployment requirements',
      'Humanitarian standards',
      'Cold storage needs'
    ],
    solutions: [
      'Prefabricated construction',
      'Sphere standards compliance',
      'Refrigerated warehouse systems'
    ]
  }
];

interface ProjectsGridProps {
  initialCategory?: string;
}

export const ProjectsGrid = ({ initialCategory = 'all' }: ProjectsGridProps) => {
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [selectedImage, setSelectedImage] = useState<{ project: typeof projects[0], index: number } | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    completed: 'all',
    year: 'all',
    value: 'all'
  });

  const filteredProjects = projects.filter(project => {
    if (activeCategory !== 'all' && project.category !== activeCategory) return false;
    if (filters.completed !== 'all') {
      const completed = filters.completed === 'completed';
      if (project.completed !== completed) return false;
    }
    return true;
  });

  const years = Array.from(new Set(projects.map(p => p.completionDate))).sort().reverse();
  const values = ['$0-$20M', '$20M-$40M', '$40M-$60M', '$60M+'];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Filters */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">All Projects</h2>
            <p className="text-gray-600 mt-2">Showing {filteredProjects.length} of {projects.length} total projects</p>
          </div>
          
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="mt-4 md:mt-0 flex items-center space-x-2 px-4 py-2 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
          >
            <Filter className="h-5 w-5 text-primary-600" />
            <span>Filters</span>
          </button>
        </div>

        {/* Filter Panel */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mb-8"
            >
              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Status Filter */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Project Status</label>
                    <select
                      value={filters.completed}
                      onChange={(e) => setFilters({ ...filters, completed: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                    >
                      <option value="all">All Projects</option>
                      <option value="completed">Completed</option>
                      <option value="ongoing">In Progress</option>
                    </select>
                  </div>

                  {/* Year Filter */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Year Completed</label>
                    <select
                      value={filters.year}
                      onChange={(e) => setFilters({ ...filters, year: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                    >
                      <option value="all">All Years</option>
                      {years.map(year => (
                        <option key={year} value={year}>{year}</option>
                      ))}
                    </select>
                  </div>

                  {/* Value Filter */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Project Value</label>
                    <select
                      value={filters.value}
                      onChange={(e) => setFilters({ ...filters, value: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                    >
                      <option value="all">All Values</option>
                      {values.map(value => (
                        <option key={value} value={value}>{value}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Reset Filters */}
                <div className="mt-4 text-right">
                  <button
                    onClick={() => setFilters({ completed: 'all', year: 'all', value: 'all' })}
                    className="text-sm text-primary-600 hover:text-primary-700"
                  >
                    Reset Filters
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -5 }}
                onHoverStart={() => setHoveredId(project.id)}
                onHoverEnd={() => setHoveredId(null)}
                className="group relative"
              >
                <Link href={`/projects/${project.id}`}>
                  <div className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer">
                    {/* Image Container */}
                    <div className="relative h-64 overflow-hidden">
                      <div className="absolute inset-0 bg-gray-300">
                        {/* Replace with actual image */}
                        <div className="w-full h-full flex items-center justify-center text-gray-500">
                          {project.title}
                        </div>
                      </div>

                      {/* Overlay */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: hoveredId === project.id ? 1 : 0 }}
                      />

                      {/* Category Badge */}
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-accent-500 text-white text-sm font-medium rounded-full">
                          {project.subCategory}
                        </span>
                      </div>

                      {/* Status Badge */}
                      <div className="absolute top-4 right-4">
                        <span className={`px-3 py-1 text-white text-sm font-medium rounded-full ${
                          project.completed ? 'bg-green-500' : 'bg-orange-500'
                        }`}>
                          {project.completed ? 'Completed' : `In Progress ${project.progress}%`}
                        </span>
                      </div>

                      {/* Quick View Button */}
                      <motion.button
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: hoveredId === project.id ? 1 : 0, y: hoveredId === project.id ? 0 : 20 }}
                        className="absolute bottom-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-primary-600 hover:text-white transition-colors"
                        onClick={(e) => {
                          e.preventDefault();
                          setSelectedImage({ project, index: 0 });
                        }}
                      >
                        <ZoomIn className="h-5 w-5" />
                      </motion.button>

                      {/* Progress Bar (for ongoing projects) */}
                      {!project.completed && (
                        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-200">
                          <motion.div
                            className="h-full bg-accent-500"
                            initial={{ width: 0 }}
                            animate={{ width: `${project.progress}%` }}
                            transition={{ duration: 1, delay: 0.5 }}
                          />
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                        {project.title}
                      </h3>
                      
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                        {project.description}
                      </p>

                      <div className="space-y-2 mb-4">
                        <div className="flex items-center text-sm text-gray-500">
                          <MapPin className="h-4 w-4 mr-2" />
                          {project.location}
                        </div>
                        <div className="flex items-center text-sm text-gray-500">
                          <Calendar className="h-4 w-4 mr-2" />
                          {project.completed ? `Completed: ${project.completionDate}` : `Expected: ${project.completionDate}`}
                        </div>
                      </div>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.tags.map((tag, i) => (
                          <span key={i} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Client and Value */}
                      <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                        <div>
                          <div className="text-xs text-gray-500">Client</div>
                          <div className="text-sm font-semibold text-gray-900">{project.client}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-xs text-gray-500">Value</div>
                          <div className="text-sm font-semibold text-primary-600">{project.value}</div>
                        </div>
                      </div>

                      {/* View Details Link */}
                      <div className="mt-4 flex items-center text-primary-600 font-medium group/link">
                        View Project Details
                        <ArrowRight className="ml-2 h-4 w-4 group-hover/link:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Load More Button */}
        {filteredProjects.length < projects.length && (
          <div className="text-center mt-12">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors inline-flex items-center"
            >
              Load More Projects
              <ArrowRight className="ml-2 h-5 w-5" />
            </motion.button>
          </div>
        )}

        {/* Image Gallery Modal */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90"
              onClick={() => setSelectedImage(null)}
            >
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
                className="relative max-w-5xl w-full"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Image */}
                <div className="relative h-[70vh] bg-gray-800 rounded-lg overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center text-white">
                    Gallery Image {selectedImage.index + 1} of {selectedImage.project.gallery.length}
                  </div>

                  {/* Navigation */}
                  <button
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/40 transition-colors"
                    onClick={() => setSelectedImage({
                      ...selectedImage,
                      index: (selectedImage.index - 1 + selectedImage.project.gallery.length) % selectedImage.project.gallery.length
                    })}
                  >
                    ←
                  </button>
                  <button
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/40 transition-colors"
                    onClick={() => setSelectedImage({
                      ...selectedImage,
                      index: (selectedImage.index + 1) % selectedImage.project.gallery.length
                    })}
                  >
                    →
                  </button>

                  {/* Close Button */}
                  <button
                    className="absolute top-4 right-4 w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/40 transition-colors"
                    onClick={() => setSelectedImage(null)}
                  >
                    ✕
                  </button>

                  {/* Caption */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 p-6">
                    <h3 className="text-white font-semibold">{selectedImage.project.title}</h3>
                    <p className="text-gray-300 text-sm mt-1">{selectedImage.project.location}</p>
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