import React, { useState, useEffect } from 'react';
import { ShieldCheck, Award, BookOpen, Sparkles, Trophy, Star, Play, Check } from 'lucide-react';
import { STATS } from '../data';

// Self-contained elegant stats counter
function ElegantCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    if (start === end) return;

    let totalDuration = 2000;
    let incrementTime = Math.abs(Math.floor(totalDuration / end));

    let timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === end) clearInterval(timer);
    }, incrementTime);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <span className="font-serif text-5xl font-bold text-[#002D72] leading-none">
      {count === value ? `${value}${suffix}` : `${count}${suffix}`}
    </span>
  );
}

export default function WhyChooseUs() {
  const [activeTab, setActiveTab] = useState<'vision' | 'syllabus' | 'holistic' | 'tech'>('vision');

  const tabContents = {
    vision: {
      headline: 'Forging Ethical Leaders of Tomorrow',
      subHeading: 'Our core purpose and philosophical commitment',
      description: 'At Westfield, our absolute target is a flourishing nation whose future decision-makers solve complex community riddles ethically and honorably. We couple elite academic learning with extensive interactive character building.',
      points: [
        'Integrated Moral Self-Leadership protocols',
        'Academically rigorous, supportive learning structures',
        'Emphasis on patriotic citizenship & duty',
        'Dedicated guidance to secure top high schools'
      ],
      image: 'https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&q=80&w=700'
    },
    syllabus: {
      headline: 'The Elite Combined Curriculum',
      subHeading: 'Dual academic track bridging Cambridge standards with BECE excellence',
      description: 'We run a seamlessly integrated child-safe learning track matching both the rigorous British National Curriculum guidelines and Ghanaian national BECE board parameters.',
      points: [
        'State-accredited BECE exam preparations (98% distinction rate)',
        'Cambridge Primary general subjects immersion',
        'Continuous analytical tests & metrics tracking',
        'Intensive French and bilingual study tracks'
      ],
      image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=700'
    },
    holistic: {
      headline: 'Nurturing the Full Human Aspect',
      subHeading: 'Dynamic athletic tracks, military cadets, and artistic crafts',
      description: 'Extracurricular achievements are a key pillar of Westfield’s structure. We motivate scholars to find their artistic, athletic, and musical expressions.',
      points: [
        'Sovereign-style military cadet marching corps',
        'Golden Voices choir & musical instrumentation play',
        'District soccer, track leagues, and basketball championships',
        'Eco-tours and historic heritage excursions (e.g. Kakum canopy walks)'
      ],
      image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=700'
    },
    tech: {
      headline: 'Computational Prowess & High-Tech Labs',
      subHeading: 'Equipping pupils with actual programming and digital fluency',
      description: 'We do not simply show children computers; we teach them algorithms, programming languages, and soft-skills for modern science workflows.',
      points: [
        'Dedicated software programming channels and loops',
        'Air-conditioned, safe high-density computing spaces',
        'Scratch, Python, and algorithm-based play programs',
        'Empathetic digital safety guidance & CCTV secured compounds'
      ],
      image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=700'
    }
  };

  return (
    <section id="why-choose-us" className="scroll-mt-16 bg-[#faf9f6] py-20 lg:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Tabs top selector */}
        <div className="flex flex-wrap border-b border-stone-200 mb-10">
          {(['vision', 'holistic', 'tech'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-4 text-xs font-normal font-montserrat uppercase tracking-widest border-b-2 transition-all duration-300 rounded-none ${
                activeTab === tab
                  ? 'border-[#002D72] text-[#002D72] bg-white shadow-[0_-5px_15px_rgba(0,0,0,0.02)]'
                  : 'border-transparent text-stone-500 hover:text-stone-800'
              }`}
            >
              {tab === 'vision' && 'Strategic Vision'}
              {tab === 'holistic' && 'Holistic Activities'}
              {tab === 'tech' && 'Computing & Tech'}
            </button>
          ))}
        </div>

        {/* Outer Tab Content block modeled exactly after Kingster's tab presentation */}
        <div className="bg-white border border-stone-200/60 shadow-[0_4px_30px_rgba(0,0,0,0.02)] p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            
            {/* Left part: Image with unique round hover play ornament */}
            <div className="lg:col-span-5 relative group overflow-hidden bg-stone-100">
              <img
                src={tabContents[activeTab].image}
                alt={tabContents[activeTab].headline}
                referrerPolicy="no-referrer"
                className="w-full h-[360px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Play ornamental overlay */}
              <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-white text-[#002D72] hover:bg-[#FDB913] hover:text-[#002D72] shadow-xl flex items-center justify-center transition-all duration-300 cursor-pointer animate-pulse">
                  <Play className="w-6 h-6 fill-current ml-1" />
                </div>
              </div>
            </div>

            {/* Right part: Description details */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <span className="font-serif italic text-xs text-[#002D72] tracking-wider block">
                  {tabContents[activeTab].subHeading}
                </span>
                <h3 className="font-serif text-2xl sm:text-3.5xl font-bold text-stone-900 leading-tight">
                  {tabContents[activeTab].headline}
                </h3>
              </div>

              <div className="w-12 h-[3px] bg-[#FDB913]" />

              <p className="font-montserrat text-[13px] text-stone-600 leading-relaxed font-normal">
                {tabContents[activeTab].description}
              </p>

              {/* Core Check List */}
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {tabContents[activeTab].points.map((pt, index) => (
                  <li key={index} className="flex items-start space-x-2 text-stone-700">
                    <div className="p-0.5 bg-[#002D72] text-[#FDB913] rounded-full mt-0.5">
                      <Check className="w-3.5 h-3.5 stroke-[3px]" />
                    </div>
                    <span className="font-montserrat text-xs font-normal leading-snug">{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>

        {/* Lower row: Simple clean school metrics row */}
        <div className="mt-16 border-t border-stone-200/50 pt-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            {STATS.map((stat) => (
              <div key={stat.id} className="space-y-2">
                <ElegantCounter value={stat.value} suffix={stat.suffix} />
                <h4 className="font-montserrat text-xs font-normal uppercase tracking-wider text-stone-800 pt-1">
                  {stat.label}
                </h4>
                <p className="font-montserrat text-[11px] text-stone-500 font-normal leading-normal max-w-xs">
                  {stat.description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
