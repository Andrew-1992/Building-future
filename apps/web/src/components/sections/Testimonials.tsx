'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { Quote } from 'lucide-react';

import 'swiper/css';
import 'swiper/css/pagination';

const testimonials = [
  {
    id: 1,
    name: 'John Deng',
    role: 'Project Director',
    organization: 'Ministry of Infrastructure',
    quote: 'Building Future Construction delivered our project ahead of schedule and exceeded all quality expectations. Their team\'s professionalism is unmatched in South Sudan.',
    image: '/images/testimonials/john.jpg',
    rating: 5
  },
  {
    id: 2,
    name: 'Sarah Nyak',
    role: 'Facilities Manager',
    organization: 'UNMISS',
    quote: 'Working with Building Future Construction on our headquarters renovation was seamless. They understand the unique challenges of working in South Sudan.',
    image: '/images/testimonials/sarah.jpg',
    rating: 5
  },
  {
    id: 3,
    name: 'Michael Abui',
    role: 'CEO',
    organization: 'Nile Holdings',
    quote: 'The commercial complex they built for us is now a landmark in Juba. Excellent workmanship and attention to detail.',
    image: '/images/testimonials/michael.jpg',
    rating: 5
  },
  {
    id: 4,
    name: 'Dr. Elizabeth Achol',
    role: 'Hospital Administrator',
    organization: 'Juba Teaching Hospital',
    quote: 'Their expertise in healthcare construction ensured our new wing meets international standards. Highly recommended.',
    image: '/images/testimonials/elizabeth.jpg',
    rating: 5
  }
];

const StarRating = ({ rating }: { rating: number }) => {
  return (
    <div className="flex space-x-1">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`h-5 w-5 ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
};

export const Testimonials = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What Our <span className="text-primary-600">Clients Say</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it - hear from some of our satisfied clients
          </p>
        </motion.div>

        {/* Testimonials Slider */}
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={30}
          slidesPerView={1}
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          breakpoints={{
            768: {
              slidesPerView: 2,
            },
          }}
          className="pb-12"
        >
          {testimonials.map((testimonial) => (
            <SwiperSlide key={testimonial.id}>
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="bg-gray-50 rounded-lg p-8 h-full"
              >
                <Quote className="h-10 w-10 text-primary-200 mb-4" />
                <p className="text-gray-700 mb-6 italic">{testimonial.quote}</p>
                
                <div className="flex items-center">
                  <div className="relative w-16 h-16 rounded-full bg-gray-300 mr-4 overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center text-gray-500">
                      {testimonial.name.charAt(0)}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                    <p className="text-sm text-primary-600 mb-2">{testimonial.organization}</p>
                    <StarRating rating={testimonial.rating} />
                  </div>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};