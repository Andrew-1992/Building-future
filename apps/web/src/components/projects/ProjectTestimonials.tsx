'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { Quote, Star } from 'lucide-react';

import 'swiper/css';
import 'swiper/css/pagination';

const testimonials = [
  {
    id: 1,
    name: 'John Deng',
    role: 'Project Director',
    organization: 'Ministry of Infrastructure',
    project: 'Juba International Airport Terminal',
    quote: 'Building Future Construction delivered our flagship airport project ahead of schedule and exceeded all quality expectations. Their team\'s professionalism and technical expertise were instrumental in making this landmark project a success.',
    image: '/images/testimonials/john.jpg',
    rating: 5
  },
  {
    id: 2,
    name: 'Sarah Nyak',
    role: 'Facilities Manager',
    organization: 'UNMISS',
    project: 'UNMISS Headquarters Renovation',
    quote: 'Working with Building Future Construction on our headquarters renovation was seamless. They understood the unique challenges of working with the UN and delivered a facility that meets international standards.',
    image: '/images/testimonials/sarah.jpg',
    rating: 5
  },
  {
    id: 3,
    name: 'Michael Abui',
    role: 'CEO',
    organization: 'Nile Holdings',
    project: 'Nile Commercial Complex',
    quote: 'The commercial complex they built for us is now a landmark in Juba. The quality of workmanship and attention to detail exceeded our expectations. I highly recommend their services.',
    image: '/images/testimonials/michael.jpg',
    rating: 5
  },
  {
    id: 4,
    name: 'Dr. Elizabeth Achol',
    role: 'Hospital Administrator',
    organization: 'Juba Teaching Hospital',
    project: 'Juba Teaching Hospital Extension',
    quote: 'Their expertise in healthcare construction ensured our new wing meets international medical standards. The team was professional, respectful of hospital operations, and delivered exceptional quality.',
    image: '/images/testimonials/elizabeth.jpg',
    rating: 5
  }
];

export const ProjectTestimonials = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-2 bg-primary-100 text-primary-600 rounded-full text-sm font-semibold mb-4">
            Client Feedback
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            What Our{' '}
            <span className="text-primary-600">Clients Say</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it - hear from the clients we've had the privilege to serve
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
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.6 }}
                className="bg-white rounded-2xl shadow-lg p-8 h-full"
              >
                {/* Quote Icon */}
                <Quote className="h-10 w-10 text-primary-200 mb-4" />

                {/* Rating */}
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < testimonial.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-gray-700 mb-6 italic">{testimonial.quote}</p>

                {/* Project Reference */}
                <div className="mb-4">
                  <span className="inline-block px-3 py-1 bg-primary-50 text-primary-600 text-sm font-medium rounded-full">
                    {testimonial.project}
                  </span>
                </div>

                {/* Author */}
                <div className="flex items-center">
                  <div className="relative w-16 h-16 rounded-full bg-gray-300 mr-4 overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center text-gray-500">
                      {testimonial.name.charAt(0)}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                    <p className="text-sm text-primary-600">{testimonial.organization}</p>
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