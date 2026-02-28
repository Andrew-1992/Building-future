'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Building2, Factory, Home, Heart, Building, Hospital, School, Store } from 'lucide-react';

const categories = [
  { id: 'all', name: 'All Projects', icon: Building2, count: 200 },
  { id: 'infrastructure', name: 'Infrastructure', icon: Building, count: 45 },
  { id: 'commercial', name: 'Commercial', icon: Store, count: 52 },
  { id: 'residential', name: 'Residential', icon: Home, count: 38 },
  { id: 'healthcare', name: 'Healthcare', icon: Hospital, count: 25 },
  { id: 'educational', name: 'Educational', icon: School, count: 22 },
  { id: 'industrial', name: 'Industrial', icon: Factory, count: 18 },
  { id: 'ngo', name: 'NGO Facilities', icon: Heart, count: 30 },
];

interface ProjectCategoriesProps {
  onCategoryChange?: (category: string) => void;
}

export const ProjectCategories = ({ onCategoryChange }: ProjectCategoriesProps) => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

  const handleCategoryClick = (categoryId: string) => {
    setActiveCategory(categoryId);
    onCategoryChange?.(categoryId);
  };

  return (
    <section className="py-12 bg-white border-b border-gray-200 sticky top-20 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-3">
          {categories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => handleCategoryClick(category.id)}
              onHoverStart={() => setHoveredCategory(category.id)}
              onHoverEnd={() => setHoveredCategory(null)}
              className={`relative group px-5 py-3 rounded-full transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-primary-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="flex items-center space-x-2">
                <category.icon className={`h-4 w-4 ${
                  activeCategory === category.id ? 'text-white' : 'text-gray-500 group-hover:text-gray-700'
                }`} />
                <span className="font-medium">{category.name}</span>
                <span className={`text-sm px-2 py-0.5 rounded-full ${
                  activeCategory === category.id
                    ? 'bg-white/20 text-white'
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  {category.count}
                </span>
              </div>

              {/* Active Indicator */}
              {activeCategory === category.id && (
                <motion.div
                  layoutId="activeCategory"
                  className="absolute inset-0 rounded-full border-2 border-accent-400"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                />
              )}

              {/* Hover Effect */}
              <AnimatePresence>
                {hoveredCategory === category.id && activeCategory !== category.id && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs py-1 px-2 rounded whitespace-nowrap"
                  >
                    View {category.count} projects
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
};