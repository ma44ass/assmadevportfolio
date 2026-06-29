// App.tsx
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectSwitcher from './components/ProjectSwitcher';
import Certificates from './components/Certificates';
import TerminalContact from './components/TerminalContact';
import FloatingThemeToggle from './components/FloatingThemeToggle';
import { ThemeProvider } from './context/ThemeContext';

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen flex flex-col relative selection:bg-primary selection:text-canvas transition-colors duration-300">
        {/* 
          Optional Background texture: 
          We use a very subtle grid overlay on the canvas 
        */}
        <div
          className="fixed inset-0 pointer-events-none opacity-[0.03] z-[-1]"
          style={{
            backgroundImage: 'linear-gradient(var(--text-primary) 1px, transparent 1px), linear-gradient(90deg, var(--text-primary) 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }}
        ></div>

        <Navbar />

        <main className="flex-grow">
          <Hero />

          {/* Section Divider */}
          <div className="w-full max-w-6xl mx-auto px-4 py-8">
            <div className="h-2 w-full bg-charcoal transition-colors duration-300"></div>
          </div>

          <ProjectSwitcher />

          <div className="w-full max-w-6xl mx-auto px-4 py-8">
            <div className="h-2 w-full bg-charcoal transition-colors duration-300"></div>
          </div>

          <Certificates />

          <div className="w-full max-w-6xl mx-auto px-4 py-8">
            <div className="h-2 w-full bg-charcoal transition-colors duration-300"></div>
          </div>

          <TerminalContact />
        </main>

        {/* Footer */}
        <footer className="border-t-2 border-charcoal bg-card py-6 mt-12 text-center font-mono text-sm font-bold text-charcoal transition-colors duration-300">
          <p>&copy; {new Date().getFullYear()} Assma. All rights reserved.</p>
          <p className="mt-2 text-xs opacity-80"></p>
        </footer>

        <FloatingThemeToggle />
      </div>
    </ThemeProvider>
  );
}

export default App;
