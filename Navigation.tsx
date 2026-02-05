
import React, { useState, useEffect } from 'react';

const Navigation: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-forest text-cream py-4 shadow-lg' : 'bg-transparent text-cream py-6'
    }`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Brand Group - Text Only */}
        <a href="#" className="flex items-center group hover:scale-[1.02] transition-transform duration-300">
          <div className="text-xl md:text-2xl font-bold tracking-[0.3em] uppercase serif drop-shadow-sm">
            INNER LATITUDE
          </div>
        </a>

        <div className="hidden md:flex items-center space-x-8 text-sm uppercase tracking-widest font-medium">
          <a href="#approach" className="hover:opacity-70 transition-opacity">Approach</a>
          <a href="#location" className="hover:opacity-70 transition-opacity">Location</a>
          <a href="#investment" className="hover:opacity-70 transition-opacity">Investment</a>
          <a href="https://forms.gle/YKv9JwNcxeRSngUW6" target="_blank" className="bg-clay px-6 py-2.5 rounded-full text-white hover:bg-opacity-90 transition-all inline-flex items-center justify-center font-bold">Apply</a>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
