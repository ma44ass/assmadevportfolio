import React, { useState, useEffect } from 'react';
import { Terminal, Menu, X, Sun, Moon, Zap } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('');
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, cycleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['projects', 'certificates', 'contact'];
      let current = '';
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= window.innerHeight / 2) current = section;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on scroll
  useEffect(() => {
    const close = () => setMenuOpen(false);
    if (menuOpen) window.addEventListener('scroll', close, { once: true });
    return () => window.removeEventListener('scroll', close);
  }, [menuOpen]);

  const scrollToSection = (id: string) => {
    setMenuOpen(false);
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }, 200);
  };

  const ThemeIcon = theme === 'light' ? Sun : theme === 'dark' ? Moon : Zap;

  return (
    <nav className="sticky top-0 z-50 bg-card border-b-2 border-charcoal shadow-retro-sm transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <div
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => { setMenuOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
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

        {/* Mobile Right Controls */}
        <div className="flex md:hidden items-center gap-2">
          {/* Theme Toggle (mobile only) */}
          <button
            onClick={cycleTheme}
            aria-label="Cycle theme"
            className="w-9 h-9 brutal-border bg-canvas flex items-center justify-center hover:bg-primary hover:text-canvas transition-colors duration-200"
          >
            <ThemeIcon size={18} className="text-primary" />
          </button>

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(prev => !prev)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className="w-9 h-9 brutal-border bg-canvas flex items-center justify-center hover:bg-primary hover:text-canvas transition-colors duration-200"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden border-t-2 border-charcoal bg-card"
          >
            <div className="flex flex-col font-mono font-bold text-base px-4 py-4 gap-1">
              {[
                { id: 'projects', label: '/projects' },
                { id: 'certificates', label: '/certificates' },
                { id: 'contact', label: '/contact' },
              ].map(({ id, label }) => (
                <button
                  key={id}
                  onClick={() => scrollToSection(id)}
                  className={`text-left px-3 py-3 border-b border-charcoal/30 last:border-b-0 transition-colors hover:text-primary hover:bg-primary/5 ${activeSection === id ? 'text-primary' : ''}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
