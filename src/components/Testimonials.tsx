import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 8500); // Rotates testimonials every 8.5 seconds
    return () => clearInterval(timer);
  }, [currentIndex]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length);
  };

  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-[#faf9f6]/80 border-t border-b border-stone-200 scroll-mt-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 border border-[#002D72]/30 bg-[#002D72]/5 py-1 px-3">
            <span className="font-montserrat text-[10px] font-normal tracking-[0.2em] text-[#002D72] uppercase">
              Parent & Community Voices
            </span>
          </div>
          
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight text-stone-900">
            Loved by Parents, Accoladed by Scholars
          </h2>
          
          <p className="font-montserrat text-[13px] sm:text-sm text-stone-600 max-w-2xl leading-relaxed font-normal">
            Discover why families in Klagon and Tema rely on Westfield International School to deliver premium moral stability and academic distinctions.
          </p>
        </div>

        {/* Testimonials Slider Component */}
        <div className="max-w-4xl relative">
          
          {/* Testimonial Active Display Card: completely flat styled, no rounded shadow-slop */}
          <div className="bg-white border border-stone-200 p-8 sm:p-12 relative overflow-hidden">
            
            <Quote className="absolute top-4 right-6 w-20 h-20 text-stone-100/85 -z-10 pointer-events-none" />

            {/* Visual Gold Star rating layout */}
            <div className="flex space-x-1 mb-6">
              {[...Array(TESTIMONIALS_DATA[currentIndex].rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#FDB913] text-[#FDB913]" />
              ))}
            </div>

            <p className="font-montserrat text-xs sm:text-sm md:text-base text-stone-700 leading-relaxed font-normal italic mb-8 relative z-10">
              "{TESTIMONIALS_DATA[currentIndex].review}"
            </p>

            <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6 border-t border-stone-100 pt-6">
              
              {/* Reviewer Details */}
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 overflow-hidden border border-[#002D72] bg-stone-100 flex-shrink-0">
                  <img
                    src={TESTIMONIALS_DATA[currentIndex].image}
                    alt={TESTIMONIALS_DATA[currentIndex].name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-montserrat text-[15px] font-normal text-stone-950">
                    {TESTIMONIALS_DATA[currentIndex].name}
                  </h4>
                  <p className="font-montserrat text-[11px] text-stone-500 font-normal">
                    {TESTIMONIALS_DATA[currentIndex].role}
                  </p>
                </div>
              </div>

              {/* Relationship Badge */}
              <span className="font-montserrat border border-[#002D72]/20 bg-[#002D72]/5 text-[#002D72] text-[9px] font-normal uppercase tracking-widest px-3 py-1">
                {TESTIMONIALS_DATA[currentIndex].relationship}
              </span>

            </div>
          </div>

          {/* Navigation Controls underneath */}
          <div className="flex justify-between items-center mt-6">
            
            {/* Dots */}
            <div className="flex space-x-2">
              {TESTIMONIALS_DATA.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-1.5 transition-all duration-300 ${
                    currentIndex === index ? 'w-6 bg-[#002D72]' : 'w-1.5 bg-stone-200 hover:bg-stone-400'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            {/* Nav Handles */}
            <div className="flex space-x-2">
              <button
                onClick={handlePrev}
                className="p-2 border border-stone-300 hover:bg-stone-100 text-stone-800 transition-colors"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNext}
                className="p-2 bg-[#002D72] hover:bg-[#001f52] text-white transition-colors"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
