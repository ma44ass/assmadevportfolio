import React from 'react';
import { Sun, Moon, Zap } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { motion } from 'framer-motion';

const FloatingThemeToggle: React.FC = () => {
  const { theme, cycleTheme } = useTheme();

  return (
    <div className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-50 flex flex-col gap-4">
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        onClick={cycleTheme}
        aria-label="Cycle theme"
        className="w-14 h-14 rounded-full brutal-border brutal-shadow bg-canvas flex items-center justify-center hover:-translate-y-[2px] hover:-translate-x-[2px] hover:shadow-retro-lg active:translate-y-[2px] active:translate-x-[2px] active:shadow-none transition-all duration-300 group"
      >
        <div className="relative w-6 h-6">
          <motion.div
            key={theme}
            initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            {theme === 'light' && <Sun size={24} className="text-primary group-hover:scale-110 transition-transform" />}
            {theme === 'dark' && <Moon size={24} className="text-primary group-hover:scale-110 transition-transform" />}
            {theme === 'contrast' && <Zap size={24} className="text-primary group-hover:scale-110 transition-transform" />}
          </motion.div>
        </div>
      </motion.button>
    </div>
  );
};

export default FloatingThemeToggle;
