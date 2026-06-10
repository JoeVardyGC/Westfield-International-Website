import React, { useState, useEffect } from 'react';
import { Calendar, User, ArrowRight, X, Star, Share2, ChevronRight, Volume2 } from 'lucide-react';
import { NEWS_EVENTS_DATA } from '../data';
import { NewsArticle } from '../types';

export default function NewsSection() {
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  // The first article is the large featured ones
  const featuredArticle = NEWS_EVENTS_DATA[0];
  // The rest are listed on the right side
  const minorArticles = NEWS_EVENTS_DATA.slice(1, 4);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setToastMessage("News link copied to clipboard successfully!");
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  return (
    <section id="news" className="py-20 lg:py-24 bg-white scroll-mt-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Kingster Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Column 1: News & Updates (Large Left Block) - ColSpan 8 */}
          <div className="lg:col-span-8 space-y-6">
            <div className="border-b border-stone-200 pb-3 flex justify-between items-center">
              <h2 className="font-serif text-2xl sm:text-3.5xl font-bold text-stone-900 tracking-tight">
                News & Updates
              </h2>
              <span className="font-sans text-[11px] text-stone-400 font-light hidden sm:inline">
                Westfield Press Desk
              </span>
            </div>

            {/* Split layout: Left (Featured Article) vs Right (List of minor ones) */}
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-2">
                {/* Featured Large Article Loader Skeleton */}
                <div className="md:col-span-6 space-y-4 animate-pulse">
                  <div className="h-56 bg-stone-200 border border-stone-200/60 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-[shimmer_1.6s_infinite]" />
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <div className="bg-stone-200 h-3.5 w-1/4" />
                      <span className="text-stone-300">•</span>
                      <div className="bg-stone-200 h-3.5 w-1/6" />
                    </div>
                    <div className="bg-stone-200 h-7 w-5/6" />
                    <div className="space-y-2 pt-1">
                      <div className="bg-stone-200 h-3.5 w-full" />
                      <div className="bg-stone-200 h-3.5 w-11/12" />
                    </div>
                  </div>
                </div>

                {/* Minor List Of Articles Loader Skeleton */}
                <div className="md:col-span-6 space-y-6">
                  {[1, 2, 3].map((idx) => (
                    <div key={idx} className="flex items-start space-x-4 animate-pulse pb-4 border-b border-stone-100 last:border-b-0">
                      <div className="w-20 h-20 bg-stone-200 border border-stone-200/50 shrink-0 relative overflow-hidden" />
                      <div className="space-y-2 min-w-0 flex-grow">
                        <div className="bg-stone-200 h-3 w-1/4" />
                        <div className="bg-stone-200 h-4 w-4/5" />
                        <div className="bg-stone-150 h-3 w-1/2" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-2">
                
                {/* Featured Large Article (Md-6) */}
                <div 
                  onClick={() => setSelectedArticle(featuredArticle)}
                  className="md:col-span-6 group cursor-pointer space-y-4"
                >
                  <div className="relative h-56 overflow-hidden bg-stone-100 border border-stone-200/50">
                    <img
                      src={featuredArticle.image}
                      alt={featuredArticle.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute top-0 left-0 bg-[#002D72] text-white text-[9px] font-bold tracking-widest uppercase px-3 py-1.5">
                      {featuredArticle.category}
                    </span>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center space-x-3 text-[10px] text-stone-400 font-mono">
                      <span>{featuredArticle.date}</span>
                      <span>•</span>
                      <span className="text-[#002D72] font-semibold">Featured</span>
                    </div>
                    
                    <h3 className="font-montserrat text-lg font-normal text-stone-900 leading-snug group-hover:text-[#002D72] transition-colors line-clamp-2">
                      {featuredArticle.title}
                    </h3>
                    
                    <p className="font-montserrat text-xs text-stone-500 font-normal leading-relaxed line-clamp-3">
                      {featuredArticle.excerpt}
                    </p>
                    
                    <div className="pt-2">
                      <span className="inline-flex items-center space-x-1.5 text-xs font-normal font-montserrat text-[#002D72] uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                        <span>Read Article</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </div>

                {/* Minor list of articles (Md-6) */}
                <div className="md:col-span-6 space-y-6">
                  {minorArticles.map((article) => (
                    <div
                      key={article.id}
                      onClick={() => setSelectedArticle(article)}
                      className="flex items-start space-x-4 cursor-pointer group pb-4 border-b border-stone-100 last:border-b-0"
                    >
                      <div className="relative w-20 h-20 overflow-hidden bg-stone-100 shrink-0 border border-stone-200/50">
                        <img
                          src={article.image}
                          alt={article.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      
                      <div className="space-y-1 min-w-0">
                        <span className="font-sans text-[9px] text-[#002D72] font-bold tracking-widest uppercase block">
                          {article.date}
                        </span>
                        <h4 className="font-montserrat text-sm font-normal text-stone-900 leading-tight group-hover:text-[#002D72] transition-colors line-clamp-2">
                          {article.title}
                        </h4>
                        <p className="font-montserrat text-[11px] text-stone-500 font-normal line-clamp-1 leading-normal">
                          {article.excerpt}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            )}
          </div>

          {/* Column 2: Quick Links (Right Solid Box Block) - ColSpan 4 */}
          <div className="lg:col-span-4 space-y-6">
            <div className="border-b border-stone-200 pb-3">
              <h2 className="font-serif text-2xl font-bold text-stone-900 tracking-tight">
                Quick Links
              </h2>
            </div>

            {/* Blue solid block corresponding exactly to Screenshot 9 */}
            <div className="bg-[#002D72] text-white p-8 space-y-6 border border-stone-200/10">
              <ul className="space-y-4 divide-y divide-white/10 text-xs font-bold tracking-wider uppercase">
                <li>
                  <a href="#about" className="flex items-center justify-between hover:text-[#FDB913] transition-colors py-1">
                    <span>Alumni & Parents Council</span>
                    <ChevronRight className="w-4 h-4 text-[#FDB913]" />
                  </a>
                </li>
                <li className="pt-3">
                  <a href="#why-choose-us" className="flex items-center justify-between hover:text-[#FDB913] transition-colors">
                    <span>Sports & Athletic Calendar</span>
                    <ChevronRight className="w-4 h-4 text-[#FDB913]" />
                  </a>
                </li>
                <li className="pt-3">
                  <a href="#academic-levels" className="flex items-center justify-between hover:text-[#FDB913] transition-colors">
                    <span>Dual British-BECE Syllabus</span>
                    <ChevronRight className="w-4 h-4 text-[#FDB913]" />
                  </a>
                </li>
                <li className="pt-3">
                  <a href="#contact" className="flex items-center justify-between hover:text-[#FDB913] transition-colors">
                    <span>Tuition Schedule & Fees</span>
                    <ChevronRight className="w-4 h-4 text-[#FDB913]" />
                  </a>
                </li>
                <li className="pt-3">
                  <a href="#gallery" className="flex items-center justify-between hover:text-[#FDB913] transition-colors">
                    <span>Annual Excursions Gallery</span>
                    <ChevronRight className="w-4 h-4 text-[#FDB913]" />
                  </a>
                </li>
                <li className="pt-3">
                  <a href="#contact" className="flex items-center justify-between hover:text-[#FDB913] transition-colors">
                    <span>Contact Westfield Registry</span>
                    <ChevronRight className="w-4 h-4 text-[#FDB913]" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

        </div>

        {/* Bottom Banner Row: Live Twitter/Ticker Scroll and Orange Apply block */}
        <div className="mt-16 bg-stone-50 border border-stone-200/70 p-1 flex flex-col md:flex-row items-center justify-between">
          
          {/* Ticker Scroll */}
          <div className="flex items-center space-x-3 px-4 py-3 text-stone-600 font-sans text-xs flex-grow overflow-hidden">
            <Volume2 className="w-4 h-4 text-[#002D72] shrink-0 animate-bounce" />
            <span className="font-bold text-[#002D72] select-none uppercase tracking-wide shrink-0">Campus Note:</span>
            <div className="relative overflow-hidden w-full h-5">
              <span className="absolute whitespace-nowrap text-stone-500 font-light animate-[scrollText_20s_linear_infinite]">
                Admissions for Academic Year 2026/2027 are fully active! Schedule a customized walkthrough of our labs. • Weekdays 7:00 AM - 4:00 PM.
              </span>
            </div>
          </div>

          {/* Golden Apply Banner Segment */}
          <a
            href="#admissions-cta"
            className="w-full md:w-auto bg-[#FDB913] hover:bg-[#002D72] hover:text-white text-[#002D72] font-montserrat text-xs font-normal tracking-[0.2em] uppercase py-3.5 px-8 transition-colors flex items-center justify-center space-x-2 shrink-0 select-none"
          >
            <span>Apply To Westfield</span>
            <ArrowRight className="w-4 h-4" />
          </a>

        </div>

      </div>

      {/* Floating toast notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#002D72] text-white border border-stone-900 font-sans text-xs tracking-wider uppercase py-3 px-6 shadow-xl animate-fadeIn">
          {toastMessage}
        </div>
      )}

      {/* Dynamic News Article Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-[#0f0808]/80 backdrop-blur-sm transition-opacity"
            onClick={() => setSelectedArticle(null)}
          />

          <div className="relative bg-white border border-stone-200 max-w-2xl w-full text-stone-900 shadow-2xl overflow-hidden z-10 animate-fadeIn">
            
            <div className="relative h-64 overflow-hidden bg-stone-100">
              <img
                src={selectedArticle.image}
                alt={selectedArticle.title}
                className="w-full h-full object-cover opacity-90"
              />
              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 right-4 p-2 bg-black/70 hover:bg-[#002D72] text-white transition-all rounded-none"
                aria-label="Close article"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute inset-0 bg-gradient-to-t from-white via-white/10 to-transparent" />
              <div className="absolute bottom-4 left-6 right-6">
                <span className="bg-[#002D72] text-white text-[9px] font-bold tracking-widest uppercase px-3 py-1">
                  {selectedArticle.category}
                </span>
                <h3 className="font-serif text-2xl sm:text-3.5xl font-bold text-stone-900 mt-2 leading-tight">
                  {selectedArticle.title}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-4 max-h-[45vh] overflow-y-auto">
              <div className="flex items-center space-x-2 text-[10px] text-stone-400 font-mono pb-2 border-b border-stone-100">
                <span>Published: {selectedArticle.date}</span>
                <span>•</span>
                <span>Author: Westfield Press Desk</span>
              </div>
              <p className="font-sans text-xs sm:text-sm text-stone-600 leading-relaxed font-light whitespace-pre-line">
                {selectedArticle.content}
              </p>
              <p className="font-sans text-xs text-stone-500 italic bg-stone-50 border-l-2 border-[#002D72] p-4">
                Westfield International School coordinates continuous field tours, computer training sessions, and character-building competitions. For active updates, visit our campus in Klagon, Near Tema.
              </p>
            </div>

            <div className="bg-stone-50 border-t border-stone-200 p-6 flex flex-col sm:flex-row gap-4 justify-between items-center">
              <span className="text-[11px] text-stone-400 font-light">
                Shaping scholarly leaders who serve communities with confidence.
              </span>
              <div className="flex space-x-3 w-full sm:w-auto justify-end">
                <button
                  onClick={handleShare}
                  className="p-2.5 border border-stone-300 hover:bg-stone-100 text-stone-600 transition-colors flex items-center space-x-2 text-[10px] font-bold uppercase tracking-wider"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Copy Link</span>
                </button>
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="bg-[#002D72] hover:bg-[#001f52] text-white px-6 py-2.5 text-[10px] font-bold uppercase tracking-wider transition-all"
                >
                  Close
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
