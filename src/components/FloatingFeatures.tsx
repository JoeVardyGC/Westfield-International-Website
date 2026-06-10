import React, { useState, useEffect } from 'react';
import { Phone, ArrowUp } from 'lucide-react';

export default function FloatingFeatures() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-center space-y-3">
      
      {/* Instant phone quick-dial button */}
      <a
        href="tel:+233302941515"
        className="p-3.5 bg-[#002D72] text-[#FDB913] hover:scale-105 transition-all duration-300 flex items-center justify-center border border-[#002D72]/10 shadow-[0_5px_15px_rgba(0,45,114,0.15)] hover:shadow-2xl"
        title="Direct Admissions Call"
        aria-label="Direct Admissions Call"
      >
        <Phone className="w-5.5 h-5.5" />
      </a>

      {/* Scroll to Top action button */}
      {showBackToTop && (
        <button
          onClick={handleScrollToTop}
          className="p-3.5 bg-stone-950 hover:bg-[#002D72] text-stone-300 hover:text-white shadow-xl hover:border-transparent transition-all duration-300 animate-fadeIn"
          title="Back to Top"
          aria-label="Back to Top"
        >
          <ArrowUp className="w-5.5 h-5.5" />
        </button>
      )}

    </div>
  );
}
