import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Folder, ExternalLink, X, Maximize2, ChevronLeft, ChevronRight } from 'lucide-react';
import { OSWindow } from './OSWindow';

const Github = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5 0-1.4-.5-2.5-1.5-3.4.1-.3.6-1.6-.1-3.3 0 0-1.2-.4-3.9 1.4a12.3 12.3 0 0 0-7 0C6 2.7 4.8 3.1 4.8 3.1c-.8 1.7-.2 3 .1 3.3-1 1-1.5 2-1.5 3.4 0 5 3 6.2 6 6.5-.4.4-.8 1.1-.9 2.2-.8.4-2.8 1-4-1.1 0 0-.7-1.3-2-1.4 0 0-1.2 0-.1.8 0 0 .8 1.2 1.4 2.4 0 0 1.3 3.9 7 2.6v2" />
  </svg>
);

type Project = {
  id: string;
  name: string;
  role?: string;
  summary: string;
  architecture: string;
  tech: string[];
  liveUrl: string;
  githubUrl: string;
  images?: string[];
};

const projects: Project[] = [
  {
  id: 'upconnect',
  name: 'UpConnect Agency & Solutions',
  role: 'Frontend Developer',
  summary: "Official corporate site for UpConnect agency, delivering an editorial 'Quiet Luxury' design system equipped with seamless dark mode switching and optimized core web vitals.",
  architecture: "Component driven SPA architecture optimized with route based lazy loading and lazy image loading. Implements interactive animated SVG background meshes with Framer Motion and scalable document head SEO control.",
  tech: [
    'React 19',
    'TypeScript',
    'Vite',
    'Tailwind CSS v4',
    'Framer Motion',
    'React Helmet Async',
    'Lucide React'
  ],
  liveUrl: 'https://upconnectagency.vercel.app/',
  githubUrl: '',
  images: ['/upconnect-1.png','/upconnect-2.png','upconnect-3.png']
  },
   {
    id: 'codearena',
    name: 'CodeArena',
    role: 'Backend Developer',
    summary: 'A competitive platform for developers featuring real-time multiplayer true/false quizzes, daily challenges, interactive leaderboards, and a dedicated admin panel for content management.',
    architecture: 'Built on the MERN stack using Socket.IO for live matchmaking and real-time communication. Features secure authentication with JWT and bcrypt, request validation via Zod, and automated email services through Brevo.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.IO', 'Tailwind CSS', 'JWT'],
    liveUrl: '',
    githubUrl: 'https://github.com/maryamKR/CodeArena-Project',
    images: ['/codearena-1.png', '/codearena-2.png', '/codearena-3.png', '/codearena-4.png', '/codearena-5.png']
  },
  {
    id: 'taskflow',
    name: 'TaskFlow',
    role: 'Backend Developer',
    summary:'A real-time collaborative Kanban workspace featuring drag-and-drop boards, automated overdue email reminders, and a productivity analytics dashboard.',
    architecture: 'Built on the MERN stack with Socket.IO for live multi-user board synchronization, secured via httpOnly JWT cookies and rate limiting, and integrated with Gemini 2.5 Flash for AI-assisted task prioritization',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.IO', 'Gemini AI', 'Brevo', 'JWT'],
    liveUrl:'',
    githubUrl: 'https://github.com/maryamKR/TaskFlow-Project',
    images: ['/taskflow-1.png', '/taskflow-2.png', '/taskflow-3.png', '/taskflow-4.png']
  },
{
    id: 'algovault',
    name: 'AlgoVault',
    role: 'Frontend Developer',
    summary:
      'A personal algorithm archive for storing, searching, and comparing multi-approach coding solutions across languages, difficulty levels, and problem categories.',
    architecture:
      'Built as a responsive React SPA styled with Tailwind CSS, featuring multi-criteria filtering, paginated solution views, and an embedded Ace Editor for syntax-highlighted code display. Automated build and deployment via GitHub Actions CI/CD.',
    tech: ['React', 'JavaScript', 'Tailwind CSS', 'Ace Editor', 'Vite', 'GitHub Actions'],
    liveUrl: 'https://ma44ass.github.io/algovault/',
    githubUrl: 'https://github.com/ma44ass/algovault',
    images: ['/algovault-2.png', '/algovault-1.png', '/algovault-3.png'],
  },
 
  // {
  //   id: 'b2b-platform',
  //   name: 'Deep-Sea Fishing & Storage SPA',
  //   role: 'Frontend Developer',
  //   summary: 'A bilingual B2B platform for a deep-sea fishing and cold storage enterprise. Designed to showcase international shipping capabilities, facility capacities, and drive client conversions.',
  //   architecture: 'Built with React 18 and Vite. Features a custom translation engine for instant locale switching, Framer Motion for fluid UI transitions, and robust anti-scraping protections.',
  //   tech: ['React 18', 'Vite', 'Tailwind CSS', 'Framer Motion'],
  //   liveUrl: 'https://oceancatchinter.vercel.app/',
  //   githubUrl: '',
  //   images: ['/b2b-1.png', '/b2b-2.png', '/b2b-3.png', '/b2b-4.png']
  // }
];

const ProjectSwitcher: React.FC = () => {
  const [activeProjectId, setActiveProjectId] = useState<string>(projects[0].id);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const activeProject = projects.find(p => p.id === activeProjectId) || projects[0];

  // Slideshow logic (pauses when lightbox is open)
  useEffect(() => {
    if (!activeProject.images || activeProject.images.length <= 1 || isLightboxOpen) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % activeProject.images!.length);
    }, 4000); // Change image every 4 seconds

    return () => clearInterval(interval);
  }, [activeProject, currentImageIndex, isLightboxOpen]);

  return (
    <section id="projects" className="pt-8 pb-16 md:py-24 max-w-6xl mx-auto px-4">
      <div className="mb-8 md:mb-12">
        <h2 className="text-3xl md:text-5xl font-bold mb-2 md:mb-4">/Selected_Works</h2>
        <p className="text-lg md:text-xl font-medium max-w-2xl text-muted">
          A showcase of system architectures and pixel perfect interfaces.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        {/* Filesystem Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-4 brutal-scroll">
          {projects.map((project) => (
            <button
              key={project.id}
              onClick={() => {
                setActiveProjectId(project.id);
                setCurrentImageIndex(0);
              }}
              className={`flex items-center gap-2 px-4 py-2 font-mono font-bold brutal-border brutal-shadow-sm transition-all whitespace-nowrap
                ${activeProjectId === project.id
                  ? 'bg-primary text-canvas translate-y-[2px] translate-x-[2px] shadow-none'
                  : 'bg-card hover:-translate-y-[2px] hover:-translate-x-[2px] hover:shadow-retro'
                }`}
            >
              <Folder size={16} className={activeProjectId === project.id ? 'text-canvas' : 'text-primary'} />
              {project.name}
            </button>
          ))}
        </div>

        {/* Project Window */}
        <OSWindow title={`C:\\Projects\\${activeProject.name}.exe`} className="min-h-[500px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="p-4 md:p-8 grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 h-full"
            >
              <div className="flex flex-col gap-4">
                {/* Image / Mockup Area with Slideshow */}
                <div
                  className="aspect-video bg-charcoal brutal-border shadow-retro-sm relative group md:hover:-translate-y-1 md:hover:-translate-x-1 md:hover:shadow-retro transition-all duration-300 md:cursor-zoom-in overflow-hidden"
                  onClick={() => window.innerWidth >= 768 && activeProject.images && setIsLightboxOpen(true)}
                >
                  {/* Overlay icon on hover */}
                  {activeProject.images && activeProject.images.length > 0 && (
                    <div className="absolute inset-0 bg-charcoal/40 opacity-0 md:group-hover:opacity-100 transition-opacity z-20 hidden md:flex items-center justify-center backdrop-blur-[2px]">
                      <div className="bg-primary text-canvas font-mono font-bold px-4 py-2 brutal-border flex items-center gap-2">
                        <Maximize2 size={18} /> Enlarge
                      </div>
                    </div>
                  )}

                  {activeProject.images && activeProject.images.length > 0 ? (
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={`${activeProject.id}-${currentImageIndex}`}
                        src={activeProject.images[currentImageIndex]}
                        alt={`${activeProject.name} interface view ${currentImageIndex + 1}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5 }}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                    </AnimatePresence>
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center p-6 text-center bg-canvas">
                      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#4F4F4F 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
                      <div className="bg-canvas brutal-border p-6 shadow-retro relative z-10 text-center max-w-[80%]">
                        <div className="font-heading font-bold text-2xl mb-2">{activeProject.name}</div>
                        <div className="font-mono text-xs opacity-70">[Image Asset Pending]</div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Slideshow Progress Dots */}
                {activeProject.images && activeProject.images.length > 1 && (
                  <div className="flex justify-center gap-2">
                    {activeProject.images.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentImageIndex(idx)}
                        className={`h-2 rounded-full border border-charcoal transition-all ${idx === currentImageIndex ? 'bg-primary w-6' : 'bg-charcoal/20 w-2 hover:bg-primary/50'}`}
                        aria-label={`Go to slide ${idx + 1}`}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Project Details */}
              <div className="flex flex-col">
                <h3 className="text-2xl md:text-3xl font-bold mb-4">{activeProject.name}</h3>

                <div className="space-y-6 flex-1">
                  {activeProject.role && (
                    <div>
                      <h4 className="font-mono font-bold text-sm bg-primary/30 inline-block px-2 mb-2">Role</h4>
                      <p className="font-medium text-muted leading-relaxed">{activeProject.role}</p>
                    </div>
                  )}
                  <div>
                    <h4 className="font-mono font-bold text-sm bg-primary/30 inline-block px-2 mb-2">Summary</h4>
                    <p className="font-medium text-muted leading-relaxed">{activeProject.summary}</p>
                  </div>

                  <div>
                    <h4 className="font-mono font-bold text-sm bg-primary/30 inline-block px-2 mb-2">Architecture</h4>
                    <p className="font-medium text-muted leading-relaxed">{activeProject.architecture}</p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {activeProject.tech.map((t, i) => (
                      <span key={i} className="text-xs font-mono font-bold bg-canvas brutal-border px-2 py-1">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4 mt-8 pt-6 border-t-2 border-charcoal border-dashed">
                  {activeProject.liveUrl && activeProject.liveUrl.trim() !== '' && (
                    <a 
                    href={activeProject.liveUrl} 
                    target="_blank" rel="noreferrer" 
                    className="brutal-btn bg-primary text-sm py-2 px-4 flex-1 sm:flex-none whitespace-nowrap">
                      View Live <ExternalLink size={16} />
                    </a>
                  )}
                  {activeProject.githubUrl && activeProject.githubUrl.trim() !== "" && (
                    <a href={activeProject.githubUrl} 
                    target="_blank" rel="noreferrer" 
                    className="brutal-btn-secondary text-sm py-2 px-4 flex-1 sm:flex-none whitespace-nowrap">
                      Source <Github size={16} />
                  </a>
                  )}
                  
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </OSWindow>
      </div>

      {/* Lightbox Overlay */}
      <AnimatePresence>
        {isLightboxOpen && activeProject.images && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-12 cursor-zoom-out text-charcoal"
            onClick={() => setIsLightboxOpen(false)}
          >
            {/* Neo-Brutalist Backdrop */}
            <div className="absolute inset-0 bg-canvas/95" />
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#4F4F4F 1px, transparent 1px)', backgroundSize: '20px 20px' }} />

            {/* Close Button */}
            <button
              className="absolute top-4 right-4 md:top-8 md:right-8 brutal-btn bg-primary text-canvas !p-2 z-[110]"
              onClick={() => setIsLightboxOpen(false)}
            >
              <X size={24} />
            </button>

            {/* Navigation Arrows */}
            {activeProject.images.length > 1 && (
              <>
                <button
                  className="absolute left-2 md:left-8 top-1/2 -translate-y-1/2 brutal-btn bg-canvas text-charcoal !p-2 md:!p-4 z-[110] disabled:hover:translate-x-0 disabled:hover:translate-y-0 disabled:shadow-none disabled:cursor-not-allowed"
                  disabled={currentImageIndex === 0}
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentImageIndex(prev => prev - 1);
                  }}
                >
                  <ChevronLeft size={32} />
                </button>
                <button
                  className="absolute right-2 md:right-8 top-1/2 -translate-y-1/2 brutal-btn bg-canvas text-charcoal !p-2 md:!p-4 z-[110] disabled:hover:translate-x-0 disabled:hover:translate-y-0 disabled:shadow-none disabled:cursor-not-allowed"
                  disabled={currentImageIndex === activeProject.images.length - 1}
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentImageIndex(prev => prev + 1);
                  }}
                >
                  <ChevronRight size={32} />
                </button>
              </>
            )}

            {/* Expanded Image */}
            <AnimatePresence mode="wait">
              <motion.img
                key={`lightbox-${activeProject.id}-${currentImageIndex}`}
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                src={activeProject.images[currentImageIndex]}
                alt="Expanded view"
                className="relative z-10 max-w-full max-h-full object-contain brutal-border shadow-retro-lg cursor-default"
                onClick={(e) => e.stopPropagation()} // Prevent closing when clicking the image itself
              />
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProjectSwitcher;
