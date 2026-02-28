'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const clients = [
  { id: 1, name: 'UNMISS', logo: '/images/clients/unmiss.svg' },
  { id: 2, name: 'Ministry of Infrastructure', logo: '/images/clients/ministry.svg' },
  { id: 3, name: 'Nile Holdings', logo: '/images/clients/nile.svg' },
  { id: 4, name: 'World Bank', logo: '/images/clients/world-bank.svg' },
  { id: 5, name: 'African Development Bank', logo: '/images/clients/afdb.svg' },
  { id: 6, name: 'International Rescue Committee', logo: '/images/clients/irc.svg' },
];

export const Clients = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            Trusted By Leading Organizations
          </h2>
          <p className="text-gray-600">
            We're proud to work with government, NGO, and private sector clients
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {clients.map((client, index) => (
            <motion.div
              key={client.id}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex justify-center"
            >
              <div className="relative h-16 w-32 grayscale hover:grayscale-0 transition-all duration-300">
                <div className="absolute inset-0 bg-gray-200 rounded flex items-center justify-center text-gray-500 text-sm text-center p-2">
                  {client.name}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};