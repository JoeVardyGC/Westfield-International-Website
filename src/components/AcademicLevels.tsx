import React, { useState } from 'react';
import { X, BookOpen, Clock, Calendar, ShieldCheck, ArrowRight, Star } from 'lucide-react';
import { ACADEMIC_LEVELS_DATA } from '../data';
import { AcademicLevel } from '../types';

export default function AcademicLevels() {
  const [selectedLevel, setSelectedLevel] = useState<AcademicLevel | null>(null);

  return (
    <section id="academic-levels" className="py-20 lg:py-28 bg-[#faf9f6] text-stone-900 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 border border-[#002D72]/30 bg-[#002D72]/5 py-1 px-3">
            <Star className="w-3.5 h-3.5 text-[#002D72] fill-[#FDB913]" />
            <span className="font-montserrat text-[10px] font-normal tracking-[0.2em] text-[#002D72] uppercase">
              Curriculum & Stages
            </span>
          </div>
          
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight text-stone-900">
            Academic Pathways Designed for Every Age Milestone
          </h2>
          
          <p className="font-montserrat text-[13px] sm:text-sm text-stone-600 max-w-2xl leading-relaxed font-normal">
            Our multi-tier learning roadmap guarantees steady character development, rigorous cognitive progress, and modern computational literacy from infancy to Junior High School.
          </p>
        </div>

        {/* Academic Levels Cards Container - 3x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ACADEMIC_LEVELS_DATA.map((level, idx) => (
            <div
              key={level.id}
              className="group bg-white border border-stone-200/80 hover:border-[#002D72] shadow-[0_2px_12px_rgba(0,0,0,0.02)] hover:shadow-[0_12px_28px_rgba(0,45,114,0.06)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
            >
              {/* Card Image with flat presentation */}
              <div className="relative h-56 overflow-hidden bg-stone-100">
                <img
                  src={level.image}
                  alt={level.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                
                {/* Age Group Overlay Badge at Top Left */}
                <span className="absolute top-0 left-0 bg-[#002D72] text-white text-[9px] font-bold tracking-widest uppercase px-3 py-1.5">
                  {level.ageGroup}
                </span>

                {/* Salesian-style absolute large back numeral */}
                <span className="absolute bottom-1 right-3 font-serif text-6xl font-bold text-white/50 select-none">
                  0{idx + 1}
                </span>
              </div>

              {/* Card Content with elegant spacing */}
              <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-xl sm:text-2xl font-normal text-stone-900 group-hover:text-[#002D72] transition-colors">
                      {level.name}
                    </h3>
                    <span className="font-serif text-[#FDB913] text-lg font-bold">0{idx + 1}</span>
                  </div>
                  <p className="font-montserrat text-[11px] sm:text-xs text-stone-600 leading-relaxed font-normal">
                    {level.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-stone-100 flex justify-between items-center text-xs">
                  <button
                    onClick={() => setSelectedLevel(level)}
                    className="font-bold tracking-wider uppercase text-[#002D72] hover:text-[#001f52] flex items-center space-x-1"
                  >
                    <span>View Curriculum</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <a
                    href="#contact"
                    className="text-stone-500 hover:text-stone-900 font-light"
                  >
                    Ask Admissions
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Detailed Level Modal */}
        {selectedLevel && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Modal Backdrop with fade effect */}
            <div
              className="absolute inset-0 bg-[#0f0808]/80 backdrop-blur-sm transition-opacity"
              onClick={() => setSelectedLevel(null)}
            />

            {/* Modal Content container: sharp edges, academic theme */}
            <div className="relative bg-white border border-stone-300 max-w-2xl w-full text-stone-900 shadow-2xl overflow-hidden z-10 animate-fadeIn">
              
              {/* Modal Banner Hero */}
              <div className="relative h-48 overflow-hidden bg-stone-100">
                <img
                  src={selectedLevel.image}
                  alt={selectedLevel.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-80"
                />
                
                <button
                  onClick={() => setSelectedLevel(null)}
                  className="absolute top-4 right-4 p-2 bg-black/70 hover:bg-[#002D72] text-white transition-all"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>
                
                <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
                
                <div className="absolute bottom-4 left-6">
                  <span className="bg-[#002D72] text-white text-[9px] font-bold tracking-widest uppercase px-3 py-1">
                    {selectedLevel.ageGroup}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-normal tracking-tight text-stone-900 mt-2">
                    {selectedLevel.name}
                  </h3>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-8 space-y-6 max-h-[50vh] overflow-y-auto">
                <div className="space-y-3">
                  <div className="flex items-center space-x-2 text-[#002D72]">
                    <BookOpen className="w-4 h-4" />
                    <span className="font-sans text-[10px] font-bold tracking-widest uppercase">
                      Curriculum Highlights
                    </span>
                  </div>
                  <p className="font-sans text-xs sm:text-sm text-stone-700 leading-relaxed font-light">
                    {selectedLevel.fullDetails}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-stone-200">
                  <div className="flex items-start space-x-3 bg-stone-50 p-4 border border-stone-200">
                    <Clock className="w-4 h-4 text-[#002D72] mt-0.5" />
                    <div>
                      <h4 className="text-[10px] font-bold uppercase tracking-wider text-stone-800">Office Hours</h4>
                      <p className="text-[11px] text-stone-500 font-light">Monday - Friday</p>
                      <p className="text-[11px] text-stone-500 font-light">7:00 AM - 4:00 PM</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 bg-stone-50 p-4 border border-stone-200">
                    <ShieldCheck className="w-4 h-4 text-[#002D72] mt-0.5" />
                    <div>
                      <h4 className="text-[10px] font-bold uppercase tracking-wider text-stone-800">Security & Care</h4>
                      <p className="text-[11px] text-stone-500 font-light">CCTV Coverage</p>
                      <p className="text-[11px] text-stone-500 font-light">Pediatric Nurse on Duty</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Modal Footer CTA */}
              <div className="bg-stone-50 border-t border-stone-200 p-6 flex flex-col sm:flex-row gap-4 justify-between items-center">
                <p className="text-[11px] text-stone-500 font-light leading-snug">
                  Applications are accepted directly online or at our campus.
                </p>
                <div className="flex space-x-3 w-full sm:w-auto justify-end">
                  <button
                    onClick={() => setSelectedLevel(null)}
                    className="px-5 py-2.5 border border-stone-300 text-[10px] font-bold uppercase tracking-wider hover:bg-stone-100 transition-colors"
                  >
                    Close
                  </button>
                  <a
                    href="#contact"
                    onClick={() => setSelectedLevel(null)}
                    className="bg-[#002D72] hover:bg-[#001f52] text-white px-6 py-2.5 text-[10px] font-bold uppercase tracking-wider transition-all text-center"
                  >
                    Apply Now
                  </a>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
