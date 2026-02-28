'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface RelatedProjectsProps {
  currentProjectId: string;
}

export const RelatedProjects = ({ currentProjectId }: RelatedProjectsProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  // Mock related projects
  const relatedProjects = [
    {
      id: 2,
      title: 'UNMISS Headquarters Renovation',
      category: 'Commercial',
      image: '/images/projects/unmiss.jpg',
      href: '/projects/unmiss-headquarters'
    },
    {
      id: 3,
      title: 'Nile Commercial Complex',
      category: 'Commercial',
      image: '/images/projects/nile-complex.jpg',
      href: '/projects/nile-commercial-complex'
    },
    {
      id: 6,
      title: 'Peace Residential Estate',
      category: 'Residential',
      image: '/images/projects/estate.jpg',
      href: '/projects/peace-estate'
    }
  ];

  return (
    <section ref={ref} className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex justify-between items-center mb-8"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Related Projects</h2>
          <Link href="/projects" className="text-primary-600 hover:text-primary-700 font-medium flex items-center">
            View All
            <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relatedProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <Link href={project.href}>
                <div className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="relative h-48 bg-gray-300">
                    <div className="absolute inset-0 flex items-center justify-center text-gray-500">
                      {project.title}
                    </div>
                  </div>
                  <div className="p-4">
                    <span className="text-xs text-primary-600 font-semibold uppercase tracking-wide">
                      {project.category}
                    </span>
                    <h3 className="text-lg font-bold text-gray-900 mt-1">{project.title}</h3>
                    <div className="mt-2 text-primary-600 text-sm flex items-center">
                      View Project
                      <ArrowRight className="ml-1 h-3 w-3" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};