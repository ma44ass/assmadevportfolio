import React, { useState, useEffect } from 'react';
import { ArrowRight, Code2 } from 'lucide-react';
import { motion } from 'framer-motion';

const stackCategories = [
  "Full Stack Development",
  "UI/UX Design",
  "Data Analytics",
  "Accessible Interfaces"
];

const Hero: React.FC = () => {
  const [currentStackIndex, setCurrentStackIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStackIndex((prev) => (prev + 1) % stackCategories.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-[calc(100vh-4rem)] flex items-center pt-6 pb-12 md:py-0">
      <div className="max-w-6xl mx-auto px-4 w-full grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-center">

        {/* Left Column - Typography */}
        <div className="flex flex-col items-start">

          {/* Tight text block */}
          <div className="flex flex-col gap-3 md:gap-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex self-start items-center gap-2 bg-badge border-2 border-charcoal px-3 py-1 font-mono text-xs md:text-sm font-bold shadow-retro-sm"
            >
              <span>System Status:</span>
              <span className="text-charcoal flex items-center gap-1.5">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#88D498] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#88D498]"></span>
                </span>
                ONLINE
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl md:text-6xl font-bold leading-[1.1]"
            >
              Hello! <br />I'm Assma.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base md:text-xl font-medium max-w-md text-muted"
            >
              Full Stack Developer building performant, data‑informed web applications where analytics shapes UX decisions and clean logic powers accessible, intuitive interfaces.
            </motion.p>
          </div>

          {/* CTA — immediately below text, thumb-friendly */}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            onClick={scrollToProjects}
            className="brutal-btn mt-5 md:mt-8 text-base md:text-lg px-6 md:px-8 py-3 md:py-4"
          >
            View Work <ArrowRight size={20} />
          </motion.button>
        </div>

        {/* Right Column - Mock Monitor */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="relative w-full max-w-sm mx-auto md:max-w-none"
        >
          {/* Monitor Frame */}
          <div className="brutal-window aspect-[4/3] relative z-10 bg-card">
            {/* Monitor Header */}
            <div className="brutal-window-header justify-between">
              <div className="flex gap-2">
                <div className="brutal-window-dot bg-[#FF5F56]"></div>
                <div className="brutal-window-dot bg-[#FFBD2E]"></div>
                <div className="brutal-window-dot bg-[#27C93F]"></div>
              </div>
              <span className="text-xs">stack_analyzer.exe</span>
            </div>

            {/* Monitor Screen */}
            <div className="flex-1 bg-termBg text-termCmd p-4 md:p-6 font-mono overflow-hidden relative flex flex-col justify-center transition-colors duration-300">
              <div className="absolute top-3 left-4 flex items-center gap-2 text-xs opacity-50">
                <Code2 size={14} /> /bin/bash
              </div>

              <div className="mt-4 space-y-2 md:space-y-4">
                <p className="text-xs md:text-sm">{'>'} Initialize system...</p>
                <p className="text-xs md:text-sm">{'>'} Loading core modules...</p>
                <div className="flex items-center gap-2 text-base md:text-2xl font-bold text-primary mt-2 md:mt-4">
                  <span>{'>'}</span>
                  <span className="relative">
                    {stackCategories[currentStackIndex]}
                    <motion.span
                      animate={{ opacity: [1, 0] }}
                      transition={{ repeat: Infinity, duration: 0.8 }}
                      className="absolute -right-4 top-0 bottom-0 w-3 bg-primary"
                    />
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Decorative Stand */}
          <div className="w-32 h-6 bg-card brutal-border brutal-shadow-lg mx-auto -mt-2 relative z-0"></div>
          <div className="w-48 h-4 bg-card brutal-border brutal-shadow-lg mx-auto"></div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
