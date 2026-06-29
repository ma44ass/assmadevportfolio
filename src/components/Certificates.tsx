import React, { useRef, useState, useEffect, useCallback } from 'react';
import { Award, ChevronLeft, ChevronRight, X } from 'lucide-react';

interface Certificate {
  id: string;
  name: string;
  issuer: string;
  date: string;
  credentialId?: string;
  skills: string[];
  description?: string;
}

const certificates: Certificate[] = [

  {
    id: 'cert-1',
    name: 'Meta Back-End Developer Professional Certificate',
    issuer: 'Meta',
    date: 'Feb 2026',
    credentialId: 'YD97GERTKQBB',
    skills: ['Python', 'Django', 'REST APIs', 'Databases', 'Version Control'],
    description: 'Professional-level back-end development training covering Python, Django, REST API design, and database management for production-grade web applications.'
  },
  {
    id: 'cert-2',
    name: 'Meta Front-End Developer Specialization',
    issuer: 'Meta',
    date: 'Oct 2024',
    credentialId: '91BPYDX038ZC',
    skills: ['React.js', 'Front-End Development', 'JavaScript', 'CSS', 'Responsive Design'],
    description: 'Advanced front-end specialisation covering React component architecture, JavaScript fundamentals, CSS layouts, and building production-quality responsive interfaces.'
  },
  {
    id: 'cert-3',
    name: 'Google UX Design Professional Certificate',
    issuer: 'Google',
    date: 'May 2025',
    credentialId: 'EYZ55JLJB118',
    skills: ['Figma', 'User Experience Design', 'Wireframing', 'Prototyping', 'Usability Testing'],
    description: 'End-to-end UX design training covering empathy mapping, wireframing, high-fidelity prototyping, and usability testing to create inclusive, user-centred products.'
  },
  {
    id: 'cert-4',
    name: 'Google Data Analytics Professional Certificate',
    issuer: 'Google',
    date: 'Jan 2025',
    credentialId: 'FBGNJ6TTMB0E',
    skills: ['Data Analysis', 'SQL', 'R Programming', 'Tableau', 'Data Visualisation'],
    description: 'Comprehensive program covering the complete data analysis lifecycle — from data cleaning and SQL querying to visualisation and decision-making with data.'
  },
];

const Certificates: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  const checkScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(Math.ceil(scrollLeft + clientWidth) < scrollWidth);
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 360;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const openModal = useCallback((cert: Certificate) => {
    setSelectedCert(cert);
    // showModal() renders in the browser's native top layer
    requestAnimationFrame(() => {
      dialogRef.current?.showModal();
    });
  }, []);

  const closeModal = useCallback(() => {
    dialogRef.current?.close();
  }, []);

  // Sync state when dialog closes (handles Escape key too)
  const handleDialogClose = useCallback(() => {
    setSelectedCert(null);
  }, []);

  // Close when clicking the backdrop
  const handleBackdropClick = useCallback((e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      closeModal();
    }
  }, [closeModal]);

  return (
    <section id="certificates" className="py-24 max-w-6xl mx-auto px-4">
      <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">/System_Credentials</h2>
          <p className="text-xl font-medium max-w-2xl text-muted">
            Verified skills and certifications logged in the system.
          </p>
        </div>

        {/* Navigation Arrows */}
        <div className="flex gap-2">
          <button
            onClick={() => scroll('left')}
            disabled={!canScrollLeft}
            className={`brutal-btn-secondary py-2 px-3 ${!canScrollLeft ? 'cursor-not-allowed shadow-none translate-y-[2px] translate-x-[2px] hover:translate-y-[2px] hover:translate-x-[2px]' : ''}`}
            aria-label="Scroll left"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={() => scroll('right')}
            disabled={!canScrollRight}
            className={`brutal-btn-secondary py-2 px-3 ${!canScrollRight ? 'cursor-not-allowed shadow-none translate-y-[2px] translate-x-[2px] hover:translate-y-[2px] hover:translate-x-[2px]' : ''}`}
            aria-label="Scroll right"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <div className="brutal-window">
        <div className="brutal-window-header bg-card border-b-2 border-charcoal text-charcoal">
          <span>C:\System\Credentials\*.cert</span>
        </div>

        <div className="p-6 md:p-8 bg-canvas">
          <div
            ref={scrollContainerRef}
            onScroll={checkScroll}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' } as React.CSSProperties}
          >
            <style>{`
              #certificates .overflow-x-auto::-webkit-scrollbar { display: none; }
            `}</style>

            {certificates.map((cert) => (
              <div
                key={cert.id}
                onClick={() => openModal(cert)}
                className="brutal-card p-6 flex flex-col group cursor-pointer hover:-translate-y-[4px] hover:-translate-x-[4px] hover:shadow-retro-lg transition-all min-w-[300px] w-[300px] sm:min-w-[340px] sm:w-[340px] flex-shrink-0 snap-start"
              >
                <div className="w-16 h-16 rounded-none brutal-border bg-badge flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Award size={32} className="text-charcoal" />
                </div>

                <div className="flex-1 flex flex-col font-mono">
                  <h3 className="font-bold text-lg mb-2 leading-tight">{cert.name}</h3>

                  <div className="mt-auto space-y-1 text-sm pt-4 border-t-2 border-charcoal border-dashed">
                    <div className="flex justify-between items-end gap-2">
                      <span className="text-charcoal/60 whitespace-nowrap">Issuer:</span>
                      <span className="font-bold text-right">{cert.issuer}</span>
                    </div>
                    <div className="flex justify-between items-end gap-2">
                      <span className="text-charcoal/60 whitespace-nowrap">Date:</span>
                      <span className="font-bold">{cert.date}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Native <dialog> — renders in browser's top layer, no z-index issues, no StrictMode glitches */}
      <dialog
        ref={dialogRef}
        onClose={handleDialogClose}
        onClick={handleBackdropClick}
        className="cert-dialog bg-transparent p-0 border-none outline-none max-w-lg w-full"
      >
        {selectedCert && (
          <div className="brutal-window bg-card text-charcoal w-full">
            {/* Title Bar */}
            <div className="brutal-window-header bg-primary border-b-2 border-charcoal flex justify-between items-center text-canvas">
              <span>{selectedCert.id}.details</span>
              <button
                onClick={closeModal}
                className="hover:scale-110 transition-transform"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 md:p-8 font-mono">
              <div className="flex items-start sm:items-center flex-col sm:flex-row gap-4 mb-6">
                <div className="w-16 h-16 rounded-none brutal-border bg-badge flex items-center justify-center flex-shrink-0">
                  <Award size={32} className="text-charcoal" />
                </div>
                <div>
                  <h3 className="font-bold text-xl md:text-2xl leading-tight mb-1">{selectedCert.name}</h3>
                  <p className="text-sm font-bold text-muted">{selectedCert.issuer} • {selectedCert.date}</p>
                </div>
              </div>

              {selectedCert.description && (
                <p className="text-sm mb-6 leading-relaxed bg-canvas p-4 brutal-border">
                  {selectedCert.description}
                </p>
              )}

              <div>
                <h4 className="font-bold text-sm mb-3 border-b-2 border-charcoal/20 pb-1">Skills Acquired:</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedCert.skills.map((skill, i) => (
                    <span key={i} className="text-xs font-bold bg-primary/20 brutal-border px-2 py-1">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {selectedCert.credentialId && (
                <div className="mt-8 pt-4 border-t-2 border-charcoal border-dashed text-xs flex justify-between">
                  <span className="opacity-60">Credential ID:</span>
                  <span className="font-bold">{selectedCert.credentialId}</span>
                </div>
              )}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
};

export default Certificates;
