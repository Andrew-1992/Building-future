import { Metadata } from 'next';
import Link from 'next/link';
import { MapPin, Calendar, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Our Projects | Building Future Construction',
  description: 'Explore our portfolio of completed construction projects across South Sudan including infrastructure, commercial, residential, and healthcare facilities.',
};

// Sample projects data
const projects = [
  {
    id: 1,
    title: 'Juba International Airport Terminal',
    category: 'Infrastructure',
    location: 'Juba, South Sudan',
    year: '2023',
    description: 'Construction of new 5000sqm terminal building with modern facilities.',
    href: '/projects/1'
  },
  {
    id: 2,
    title: 'UNMISS Headquarters Renovation',
    category: 'Commercial',
    location: 'Juba, South Sudan',
    year: '2023',
    description: 'Complete renovation of administrative buildings.',
    href: '/projects/2'
  },
  {
    id: 3,
    title: 'Nile Commercial Complex',
    category: 'Commercial',
    location: 'Juba, South Sudan',
    year: '2023',
    description: 'Mixed-use commercial development.',
    href: '/projects/3'
  },
  {
    id: 4,
    title: 'Juba Teaching Hospital Extension',
    category: 'Healthcare',
    location: 'Juba, South Sudan',
    year: '2023',
    description: 'New wing with 200 beds and operating theaters.',
    href: '/projects/4'
  }
];

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-black text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Projects</h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            Showcasing excellence in construction across South Sudan. From critical 
            infrastructure to commercial developments, each project reflects our 
            commitment to quality.
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <Link 
                key={project.id} 
                href={project.href}
                className="group block"
              >
                <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="h-48 bg-gray-200 relative">
                    {/* Image placeholder - replace with actual images */}
                    <div className="absolute inset-0 bg-gradient-to-br from-gray-300 to-gray-400" />
                  </div>
                  <div className="p-6">
                    <div className="text-[#F97316] text-sm font-semibold mb-2">
                      {project.category}
                    </div>
                    <h3 className="text-xl font-bold text-black mb-2 group-hover:text-[#F97316] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-2">
                      {project.description}
                    </p>
                    <div className="flex items-center text-sm text-gray-500 mb-4">
                      <MapPin className="h-4 w-4 mr-1" />
                      {project.location}
                      <Calendar className="h-4 w-4 ml-3 mr-1" />
                      {project.year}
                    </div>
                    <div className="inline-flex items-center text-[#F97316] font-medium group/link">
                      View Project
                      <ArrowRight className="h-4 w-4 ml-1 group-hover/link:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}