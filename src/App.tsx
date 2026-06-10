import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import WhyChooseUs from './components/WhyChooseUs';
import AboutPreview from './components/AboutPreview';
import AcademicLevels from './components/AcademicLevels';
import NewsSection from './components/NewsSection';
import GallerySection from './components/GallerySection';
import AdmissionsCTA from './components/AdmissionsCTA';
import Testimonials from './components/Testimonials';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import FloatingFeatures from './components/FloatingFeatures';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  // Active navigation section tracking on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200; // Offset for sticky header
      
      const sections = [
        'home',
        'about',
        'why-choose-us',
        'academic-levels',
        'news',
        'gallery',
        'contact',
      ];

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="font-sans antialiased bg-slate-50 text-slate-800 selection:bg-[#FDB913]/30 selection:text-[#002D72] min-h-screen flex flex-col justify-between">
      
      {/* Hidden SEO text to fulfill requirements */}
      <div className="sr-only">
        <h1>Westfield International School Klagon</h1>
        <h2>Best Schools in Klagon, Private Schools in Tema, Basic Schools in Ghana</h2>
        <p>Providing quality education in Ghana from Crèche to Junior High School class structures.</p>
      </div>

      {/* Navigation header */}
      <Header onNavigate={handleNavigate} activeSection={activeSection} />

      {/* Main Sections */}
      <main className="flex-grow">
        <Hero onNavigate={handleNavigate} />
        <WhyChooseUs />
        <AboutPreview />
        <AcademicLevels />
        <NewsSection />
        <GallerySection />
        <AdmissionsCTA />
        <Testimonials />
        <ContactSection />
      </main>

      {/* Footer Credentials */}
      <Footer onNavigate={handleNavigate} />

      {/* Float Actions */}
      <FloatingFeatures />

    </div>
  );
}
