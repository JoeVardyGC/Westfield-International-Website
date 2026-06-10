import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, ChevronDown, Landmark, Star, GraduationCap, Trophy, ShieldAlert } from 'lucide-react';
import { HERO_SLIDES } from '../data';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const slideTimer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(slideTimer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  return (
    <div className="relative">
      <section id="home" className="relative text-white min-h-[96vh] flex flex-col justify-center overflow-hidden">
        
        {/* Background Cinematic Slide Carousel */}
        <div className="absolute inset-0 z-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0.3, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.3, scale: 0.98 }}
              transition={{ duration: 1.4, ease: 'easeOut' }}
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `linear-gradient(to right, rgba(0, 0, 0, 0.65) 0%, rgba(0, 0, 0, 0.5) 40%, rgba(0, 0, 0, 0.15) 75%, rgba(0, 0, 0, 0.05) 100%), url("${HERO_SLIDES[currentSlide].image}")`,
              }}
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-black/5 pointer-events-none" />
        </div>

        {/* Slide Navigation Manual Arrows (Minimal Kingster Style) */}
        <div className="absolute inset-y-0 left-4 sm:left-6 z-20 flex items-center">
          <button
            onClick={prevSlide}
            className="p-3 hover:bg-[#FDB913] hover:text-[#002D72] transition-all bg-black/30 border border-white/10 text-white rounded-none"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        </div>
        <div className="absolute inset-y-0 right-4 sm:right-6 z-20 flex items-center">
          <button
            onClick={nextSlide}
            className="p-3 hover:bg-[#FDB913] hover:text-[#002D72] transition-all bg-black/30 border border-white/10 text-white rounded-none"
            aria-label="Next slide"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Content Container */}
        <div className="relative z-10 flex-grow flex flex-col justify-center items-start max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full pt-28 pb-32">
          
          <div className="max-w-3xl space-y-5 text-left animate-fadeIn">
            
            {/* Elegant Subtitle */}
            <span className="font-montserrat italic text-lg sm:text-xl font-normal text-stone-200 text-[#FDB913] tracking-wide block">
              The Best International School In Ghana
            </span>

            {/* Giant Title resembling Kingster's headline */}
            <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold leading-none tracking-tight text-white mb-2 max-w-2xl">
              Westfield School
            </h1>
            
            {/* Highlighted Slogan Section styled like the original Kingster visual band */}
            <div className="inline-block bg-[#002D72]/85 border-l-4 border-[#FDB913] py-2.5 px-6 my-2">
              <span className="font-montserrat text-lg sm:text-xl font-normal tracking-wide text-white block">
                {HERO_SLIDES[currentSlide].title}
              </span>
            </div>

            <p className="font-montserrat text-xs sm:text-sm text-stone-300 font-normal max-w-xl leading-relaxed tracking-wide pt-2">
              {HERO_SLIDES[currentSlide].subtitle}
            </p>

            {/* Kingster-style flat sharp edge button */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <button
                onClick={() => onNavigate('contact')}
                className="bg-white hover:bg-[#FDB913] hover:text-[#002D72] text-[#002D72] font-montserrat text-xs font-bold tracking-[0.2em] uppercase py-4 px-10 border-none transition-all duration-300 hover:shadow-lg rounded-none"
              >
                Take A Tour
              </button>
            </div>

          </div>

        </div>

      </section>

      {/* Floating 4-Column White Action Bar - Overlaps the hero and the next section */}
      <div className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 sm:-mt-20">
        <div className="bg-white text-stone-800 shadow-[0_15px_45px_rgba(0,0,0,0.12)] border border-stone-200/50 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-stone-100">
          
          {/* Card 1 */}
          <div 
            onClick={() => onNavigate('why-choose-us')}
            className="p-6 sm:p-8 flex items-start space-x-4 cursor-pointer hover:bg-neutral-50/70 transition-colors group"
          >
            <div className="p-3 bg-stone-50 border border-stone-200 group-hover:border-[#002D72] transition-colors">
              <Landmark className="w-6 h-6 text-[#002D72]" />
            </div>
            <div>
              <h3 className="font-serif text-base font-bold text-stone-900 group-hover:text-[#002D72] transition-colors leading-tight">
                School Life
              </h3>
              <p className="font-montserrat text-[11px] text-stone-500 font-normal mt-1 leading-snug">
                Explore Klagon's vibrant creative clubs & events
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div 
            onClick={() => onNavigate('academic-levels')}
            className="p-6 sm:p-8 flex items-start space-x-4 cursor-pointer hover:bg-neutral-50/70 transition-colors group"
          >
            <div className="p-3 bg-stone-50 border border-stone-200 group-hover:border-[#002D72] transition-colors">
              <GraduationCap className="w-6 h-6 text-[#002D72]" />
            </div>
            <div>
              <h3 className="font-serif text-base font-bold text-stone-900 group-hover:text-[#002D72] transition-colors leading-tight">
                Academic Scope
              </h3>
              <p className="font-montserrat text-[11px] text-stone-500 font-normal mt-1 leading-snug">
                Dual British GCSE & BECE curriculum tracks
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div 
            onClick={() => onNavigate('gallery')}
            className="p-6 sm:p-8 flex items-start space-x-4 cursor-pointer hover:bg-neutral-50/70 transition-colors group"
          >
            <div className="p-3 bg-stone-50 border border-stone-200 group-hover:border-[#002D72] transition-colors">
              <Trophy className="w-6 h-6 text-[#002D72]" />
            </div>
            <div>
              <h3 className="font-serif text-base font-bold text-stone-900 group-hover:text-[#002D72] transition-colors leading-tight">
                Sports & Cadet
              </h3>
              <p className="font-montserrat text-[11px] text-stone-500 font-normal mt-1 leading-snug">
                Disciplined physical sports & cadet drills
              </p>
            </div>
          </div>

          {/* Card 4 */}
          <div 
            onClick={() => onNavigate('contact')}
            className="p-6 sm:p-8 flex items-start space-x-4 cursor-pointer hover:bg-neutral-50/70 transition-colors group"
          >
            <div className="p-3 bg-stone-50 border border-stone-200 group-hover:border-[#002D72] transition-colors">
              <ShieldAlert className="w-6 h-6 text-[#002D72]" />
            </div>
            <div>
              <h3 className="font-serif text-base font-bold text-stone-900 group-hover:text-[#002D72] transition-colors leading-tight">
                Ethical Leaders
              </h3>
              <p className="font-montserrat text-[11px] text-stone-500 font-normal mt-1 leading-snug">
                Nurturing moral self-management & confidence
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
