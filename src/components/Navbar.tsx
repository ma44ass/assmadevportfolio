import React, { useState, useEffect } from 'react';
import { Terminal } from 'lucide-react';

const Navbar: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['projects', 'certificates', 'contact'];
      let current = '';
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          // If the section is scrolled into the top half of the screen
          if (rect.top <= window.innerHeight / 2) {
            current = section;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Trigger once on load
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-card border-b-2 border-charcoal shadow-retro-sm transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <div
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <div className="bg-primary p-1.5 brutal-border group-hover:-translate-y-[1px] group-hover:-translate-x-[1px] transition-transform">
            <Terminal size={20} className="text-canvas" />
          </div>
          <span className="font-heading font-bold text-xl tracking-tight">ASSMA</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6 font-mono font-bold text-sm">
          <button
            onClick={() => scrollToSection('projects')}
            className={`hover:text-primary hover:underline decoration-2 underline-offset-4 transition-colors ${activeSection === 'projects' ? 'text-primary underline' : ''}`}
          >
            /projects
          </button>
          <button
            onClick={() => scrollToSection('certificates')}
            className={`hover:text-primary hover:underline decoration-2 underline-offset-4 transition-colors ${activeSection === 'certificates' ? 'text-primary underline' : ''}`}
          >
            /certificates
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className={`hover:text-primary hover:underline decoration-2 underline-offset-4 transition-colors ${activeSection === 'contact' ? 'text-primary underline' : ''}`}
          >
            /contact
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
