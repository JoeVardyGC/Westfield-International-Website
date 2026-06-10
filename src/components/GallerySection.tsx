import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn, Image as ImageIcon, Star } from 'lucide-react';
import { GALLERY_ITEMS } from '../data';
import { GalleryItem } from '../types';

export default function GallerySection() {
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [showAll, setShowAll] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 850);
    return () => clearTimeout(timer);
  }, [activeFilter]);

  const filters = [
    { label: 'All Photo Archives', value: 'All' },
    { label: 'Classes', value: 'classroom' },
    { label: 'Graduation', value: 'graduation' },
    { label: 'Excursions', value: 'excursions' },
    { label: 'Sports & Games', value: 'sports' },
    { label: 'Arts & Choir', value: 'art_choir' },
  ];

  const matchesFilter = (item: GalleryItem) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'art_choir') return item.category === 'art' || item.category === 'choir';
    return item.category === activeFilter;
  };

  const filteredItems = GALLERY_ITEMS.filter(matchesFilter);
  const itemsToDisplay = showAll ? filteredItems : filteredItems.slice(0, 6);

  const openLightbox = (item: GalleryItem) => {
    const index = GALLERY_ITEMS.findIndex(g => g.id === item.id);
    setActivePhotoIndex(index !== -1 ? index : 0);
  };

  const nextPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhotoIndex !== null) {
      setActivePhotoIndex((prev) => (prev! + 1) % GALLERY_ITEMS.length);
    }
  };

  const prevPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhotoIndex !== null) {
      setActivePhotoIndex((prev) => (prev! - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
    }
  };

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-[#2d2d2d] text-white scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8 pb-8 border-b border-stone-600">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center space-x-2 border border-[#002D72]/30 bg-black/40 py-1 px-3">
              <Star className="w-3.5 h-3.5 text-stone-200 fill-[#FDB913]" />
              <span className="font-montserrat text-[10px] font-normal tracking-[0.25em] text-stone-200 uppercase flex items-center gap-1">
                Visual Chronicles
              </span>
            </div>
            
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight text-white">
              Vibrant Moments at Westfield
            </h2>
            
            <p className="font-montserrat text-[13px] sm:text-sm text-stone-300 leading-relaxed font-normal">
              Our student life is packed with color, physical exploration, academic discovery, and leadership triumphs. Explore our photo archives.
            </p>
          </div>

          {/* Category Filter Pills (Refined white links to look clean against dark gray) */}
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            {filters.map((f) => (
              <button
                key={f.value}
                onClick={() => {
                  setActiveFilter(f.value);
                  setShowAll(false);
                }}
                className={`pb-1 text-xs font-bold uppercase tracking-widest border-b-2 transition-all duration-300 ${
                  activeFilter === f.value
                    ? 'border-[#FDB913] text-[#FDB913]'
                    : 'border-transparent text-stone-400 hover:text-white'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid: Elegant high-contrast frames */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {isLoading
            ? Array.from({ length: itemsToDisplay.length || 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="relative h-72 overflow-hidden bg-[#242424] border border-stone-700/80 animate-pulse flex flex-col justify-between p-6"
                >
                  <div className="self-end p-2 bg-[#1c1c1c] border border-white/5 opacity-40">
                    <ZoomIn className="w-4 h-4 text-stone-600" />
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <ImageIcon className="w-8 h-8 text-stone-700 animate-bounce" style={{ animationDuration: '3s' }} />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-[shimmer_1.6s_infinite]" />
                  <div className="space-y-2.5 z-10">
                    <div className="h-2.5 w-1/4 bg-stone-700 rounded-none" />
                    <div className="h-4 w-3/4 bg-stone-700 rounded-none" />
                  </div>
                </div>
              ))
            : itemsToDisplay.map((item) => (
                <div
                  key={item.id}
                  onClick={() => openLightbox(item)}
                  className="group relative h-72 overflow-hidden bg-black cursor-pointer border border-stone-700 transition-all duration-500"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-80 group-hover:scale-105 group-hover:opacity-60 transition-all duration-700"
                  />
                  
                  {/* Overlay elements */}
                  <div className="absolute inset-0 flex flex-col justify-between p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    <div className="self-end p-2 bg-black/60 border border-white/10">
                      <ZoomIn className="w-4 h-4 text-[#FDB913]" />
                    </div>
                    
                    <div>
                      <span className="text-[10px] font-bold uppercase text-[#FDB913] tracking-wider">
                        {item.category.toUpperCase()}
                      </span>
                      <h4 className="font-serif text-lg font-normal text-white mt-1">
                        {item.title}
                      </h4>
                    </div>
                  </div>
                </div>
              ))}
        </div>

        {/* View Toggle */}
        {filteredItems.length > 6 && (
          <div className="text-center pt-12">
            <button
              onClick={() => setShowAll(!showAll)}
              className="inline-flex items-center space-x-2 border border-stone-500 text-stone-300 hover:text-white hover:border-white px-8 py-3.5 text-xs font-semibold uppercase tracking-wider transition-all duration-300"
            >
              <ImageIcon className="w-4 h-4" />
              <span>{showAll ? 'Show Less' : 'View Full Gallery'}</span>
            </button>
          </div>
        )}

        {/* Lightbox Mode Overlay */}
        {activePhotoIndex !== null && (
          <div className="fixed inset-0 z-50 bg-[#0f0808]/95 backdrop-blur-md flex flex-col justify-between p-4">
            
            {/* Topbar controls */}
            <div className="flex justify-between items-center text-white px-2 sm:px-6 py-4">
              <span className="font-mono text-xs tracking-wider text-stone-400 uppercase">
                Westfield Gallery ({activePhotoIndex + 1} of {GALLERY_ITEMS.length})
              </span>
              <button
                onClick={() => setActivePhotoIndex(null)}
                className="p-2 bg-stone-800 hover:bg-[#002D72] text-white transition-colors"
                aria-label="Close Lightbox"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Middle Stage */}
            <div className="relative flex-grow flex items-center justify-center max-w-5xl mx-auto w-full">
              <button
                onClick={prevPhoto}
                className="absolute left-2 sm:left-4 z-10 p-3 bg-stone-900/60 hover:bg-[#002D72] text-white transition-all"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="relative max-h-[70vh] max-w-full overflow-hidden bg-black border border-stone-800">
                <img
                  src={GALLERY_ITEMS[activePhotoIndex].image}
                  alt={GALLERY_ITEMS[activePhotoIndex].title}
                  referrerPolicy="no-referrer"
                  className="max-h-[70vh] w-auto max-w-full object-contain mx-auto"
                />
              </div>

              <button
                onClick={nextPhoto}
                className="absolute right-2 sm:right-4 z-10 p-3 bg-stone-900/60 hover:bg-[#002D72] text-white transition-all"
                aria-label="Next image"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Bottom info panel */}
            <div className="text-center text-white pb-6 z-10 max-w-2xl mx-auto space-y-2 px-4">
              <span className="text-[10px] font-semibold tracking-widest text-[#FDB913] uppercase">
                {GALLERY_ITEMS[activePhotoIndex].category.toUpperCase()}
              </span>
              
              <h3 className="font-serif text-xl sm:text-2xl font-normal tracking-tight mt-1 text-white">
                {GALLERY_ITEMS[activePhotoIndex].title}
              </h3>
              
              <p className="text-xs text-stone-400 font-light">
                Educating scholars with civic capacities and high computational frameworks at Klagon, Ghana.
              </p>
            </div>

          </div>
        )}

      </div>
    </section>
  );
}
