import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Activity, Zap } from 'lucide-react';
import LandingPage from './components/LandingPage';
import Dashboard from './components/Dashboard';
import { cn } from './lib/utils';

export type View = 'landing' | 'dashboard';

export default function App() {
  const [view, setView] = useState<View>('landing');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-[#00FF00] selection:text-black">
      {/* Navigation */}
      <nav 
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
          isScrolled 
            ? "bg-black/80 backdrop-blur-md border-white/10 py-4" 
            : "bg-transparent border-transparent py-6"
        )}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => setView('landing')}
          >
            <div className="w-10 h-10 bg-[#00FF00] rounded-lg flex items-center justify-center rotate-3 group-hover:rotate-12 transition-transform">
              <Activity className="text-black w-6 h-6" />
            </div>
            <span className="text-2xl font-bold tracking-tighter uppercase italic">MyoScan AI</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-widest text-white/60">
            <button 
              onClick={() => setView('landing')}
              className={cn("hover:text-[#00FF00] transition-colors", view === 'landing' && "text-[#00FF00]")}
            >
              Home
            </button>
            <button 
              onClick={() => setView('dashboard')}
              className={cn("hover:text-[#00FF00] transition-colors", view === 'dashboard' && "text-[#00FF00]")}
            >
              Analyze
            </button>
          </div>

          <button 
            onClick={() => setView('dashboard')}
            className="bg-white text-black px-6 py-2 rounded-full font-bold text-sm uppercase tracking-tighter hover:bg-[#00FF00] transition-all active:scale-95"
          >
            Get Started
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-24">
        <AnimatePresence mode="wait">
          {view === 'landing' ? (
            <motion.div
              key="landing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <LandingPage onStart={() => setView('dashboard')} />
            </motion.div>
          ) : (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
            >
              <Dashboard />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12 mt-24">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Activity className="text-[#00FF00] w-6 h-6" />
              <span className="text-xl font-bold tracking-tighter uppercase italic">MyoScan AI</span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              Next-generation muscle mass analysis using advanced computer vision and AI. 
              Built for athletes, by athletes.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-[#00FF00] mb-6">Product</h4>
              <ul className="space-y-4 text-sm text-white/60">
                <li className="hover:text-white cursor-pointer transition-colors">Analysis</li>
                <li className="hover:text-white cursor-pointer transition-colors">Profiles</li>
                <li className="hover:text-white cursor-pointer transition-colors">Benchmarks</li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-[#00FF00] mb-6">Company</h4>
              <ul className="space-y-4 text-sm text-white/60">
                <li className="hover:text-white cursor-pointer transition-colors">About</li>
                <li className="hover:text-white cursor-pointer transition-colors">Privacy</li>
                <li className="hover:text-white cursor-pointer transition-colors">Terms</li>
              </ul>
            </div>
          </div>

          <div className="bg-white/5 p-8 rounded-3xl border border-white/10">
            <h4 className="text-sm font-bold uppercase tracking-widest mb-4">Stay Updated</h4>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-black/50 border border-white/10 rounded-full px-4 py-2 text-sm w-full focus:outline-none focus:border-[#00FF00] transition-colors"
              />
              <button className="bg-[#00FF00] text-black p-2 rounded-full hover:scale-110 transition-transform">
                <Zap className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-12 pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/20 uppercase tracking-widest">© 2026 MyoScan AI. All rights reserved.</p>
          <div className="flex gap-6 text-xs text-white/20 uppercase tracking-widest">
            <span>Twitter</span>
            <span>Instagram</span>
            <span>GitHub</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
