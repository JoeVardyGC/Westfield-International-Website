import React from 'react';
import { Target, BookOpen, ShieldAlert, Award, ArrowRight } from 'lucide-react';

export default function AboutPreview() {
  return (
    <section id="about" className="py-20 lg:py-24 bg-white scroll-mt-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main section: Side-by-Side Description like Screenshot 5 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Side: Title & Insignia Graphic Area */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-serif text-[#002D72] italic text-sm font-bold tracking-widest uppercase">
              A Tradition of Excellence
            </h3>
            
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-stone-900 leading-tight">
              About Our School
            </h2>
            
            <div className="pt-2 flex items-center space-x-3">
              <div className="w-16 h-16 border-2 border-stone-200 rounded-full flex items-center justify-center p-2 bg-stone-50">
                <img
                  src="https://res.cloudinary.com/dslngzls6/image/upload/v1781082514/132004419_102202405132822_8403330763087549655_n_rbwofu.jpg"
                  alt="Insignia"
                  className="w-full h-full object-contain filter grayscale select-none"
                />
              </div>
              <span className="font-montserrat text-stone-400 font-normal italic text-xs leading-tight block max-w-[150px]">
                Nurtured since day one on faith, discipline, and outstanding stamina.
              </span>
            </div>
          </div>

          {/* Right Side: Large bold introductory paragraph with link */}
          <div className="lg:col-span-8 space-y-6">
            <p className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed italic">
              "We are one of the most trusted, secure, and modern academies in the Greater Accra Region, nurturing children from Crèche through Junior High School to master critical reasoning."
            </p>

            <p className="font-montserrat text-[13px] sm:text-sm text-stone-600 leading-relaxed font-normal">
              Westfield International School establishes a rigorous, supportive environment that sparks critical reasoning, digital programming prowess, and authentic moral self-leadership in students. We guarantee children grow to challenge international benchmarks confidently. With twenty-four hour CCTV compound safety, a full sick bay with accredited nurses on duty, and safe computing spaces, your child is safe under our active custody.
            </p>

            <div className="pt-2">
              <a
                href="#contact"
                className="inline-flex items-center space-x-1.5 text-xs font-normal font-montserrat uppercase tracking-widest text-[#002D72] hover:text-[#001f52] transition-colors"
              >
                <span>Read school safety & health standards</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
