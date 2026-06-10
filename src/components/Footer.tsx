import React from 'react';
import { GraduationCap, Facebook, Twitter, Instagram, Youtube, Linkedin } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    onNavigate(id);
  };

  return (
    <footer className="bg-[#1c1c1c] text-[#ecebe6] border-t border-stone-800">
      
      {/* Upper Content Box */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          
          {/* Logo & Intro - ColSpan 4 */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center space-x-3 cursor-pointer group" onClick={(e) => handleLinkClick(e, 'home')}>
              <div className="relative flex items-center justify-center w-12 h-12 bg-white p-1 border border-stone-700 rounded-full overflow-hidden">
                <img
                  src="https://res.cloudinary.com/dslngzls6/image/upload/v1781082514/132004419_102202405132822_8403330763087549655_n_rbwofu.jpg"
                  alt="Westfield International School Logo"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-lg font-normal tracking-wider text-white leading-none">
                  WESTFIELD
                </span>
                <span className="font-sans text-[9px] font-bold tracking-widest text-[#FDB913] uppercase mt-0.5">
                  International School
                </span>
                <span className="font-sans text-[8px] text-stone-400 tracking-wider">
                  Klagon • Tema • Ghana
                </span>
              </div>
            </div>

            <p className="text-[13px] font-light text-stone-400 leading-relaxed">
              Shaping elite leaders who excel in morals, computer coding technology, scientific analytics, and general academic competence. Providing quality educational paths from Crèche through JHS.
            </p>

            {/* Social handles: Clean, flat, matching the new styling */}
            <div className="flex space-x-3 pt-2">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-2 border border-stone-700 hover:border-white hover:text-[#FDB913] text-stone-400 transition-all" aria-label="Facebook">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-2 border border-stone-700 hover:border-white hover:text-[#FDB913] text-stone-400 transition-all" aria-label="Twitter/X">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-2 border border-stone-700 hover:border-white hover:text-[#FDB913] text-stone-400 transition-all" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2 border border-stone-700 hover:border-white hover:text-[#FDB913] text-stone-400 transition-all" aria-label="LinkedIn">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick links - ColSpan 3 */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-sans text-xs font-bold tracking-widest text-[#FDB913] uppercase border-b border-stone-800 pb-2">
              Institutional Links
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li>
                <a href="#home" onClick={(e) => handleLinkClick(e, 'home')} className="hover:text-white transition-colors">
                  Home Base
                </a>
              </li>
              <li>
                <a href="#about" onClick={(e) => handleLinkClick(e, 'about')} className="hover:text-white transition-colors">
                  About Westfield
                </a>
              </li>
              <li>
                <a href="#why-choose-us" onClick={(e) => handleLinkClick(e, 'why-choose-us')} className="hover:text-white transition-colors">
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#academic-levels" onClick={(e) => handleLinkClick(e, 'academic-levels')} className="hover:text-white transition-colors">
                  Academic Levels
                </a>
              </li>
              <li>
                <a href="#news" onClick={(e) => handleLinkClick(e, 'news')} className="hover:text-white transition-colors">
                  News & Events
                </a>
              </li>
              <li>
                <a href="#gallery" onClick={(e) => handleLinkClick(e, 'gallery')} className="hover:text-white transition-colors">
                  Gallery Preview
                </a>
              </li>
            </ul>
          </div>

          {/* Admissions links - ColSpan 2 */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-sans text-xs font-bold tracking-widest text-[#FDB913] uppercase border-b border-stone-800 pb-2">
              Admissions
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li>
                <a href="#admissions-cta" onClick={(e) => handleLinkClick(e, 'admissions-cta')} className="hover:text-white transition-colors">
                  Online Register
                </a>
              </li>
              <li>
                <a href="#contact" onClick={(e) => handleLinkClick(e, 'contact')} className="hover:text-white transition-colors">
                  Fee Schedule
                </a>
              </li>
              <li>
                <a href="#contact" onClick={(e) => handleLinkClick(e, 'contact')} className="hover:text-white transition-colors">
                  Book Campus Tour
                </a>
              </li>
              <li>
                <a href="#contact" onClick={(e) => handleLinkClick(e, 'contact')} className="hover:text-white transition-colors">
                  Admissions Help
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details - ColSpan 3 */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-sans text-xs font-bold tracking-widest text-[#FDB913] uppercase border-b border-stone-800 pb-2">
              Contact Westfield
            </h4>
            <div className="space-y-3 text-xs text-stone-400">
              <p className="leading-relaxed">
                <strong className="text-white font-semibold">Campus:</strong> Klagon, Near Tema, Greater Accra, Ghana.
              </p>
              <p className="leading-relaxed">
                <strong className="text-white font-semibold">Phone:</strong> +233 (0) 30 294 1515
              </p>
              <p className="leading-relaxed text-[#FDB913] truncate">
                <strong className="text-white font-semibold">Email:</strong> info@westfield.edu.gh
              </p>
              <p className="leading-relaxed text-stone-500 font-mono">
                Weekdays 7:00 AM - 4:00 PM
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* Lower Copyright Box */}
      <div className="bg-[#121212] py-8 text-[11px] text-stone-500 border-t border-stone-800 text-center px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© {currentYear} Westfield International School. All Rights Reserved. Klagon, Tema, Ghana.</p>
          <div className="flex space-x-6 text-stone-500 font-light">
            <a href="#about" onClick={(e) => handleLinkClick(e, 'about')} className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#contact" onClick={(e) => handleLinkClick(e, 'contact')} className="hover:text-white transition-colors">Terms of Admission</a>
            <a href="#contact" onClick={(e) => handleLinkClick(e, 'contact')} className="hover:text-white transition-colors">Accreditation Info</a>
          </div>
        </div>
      </div>

    </footer>
  );
}
