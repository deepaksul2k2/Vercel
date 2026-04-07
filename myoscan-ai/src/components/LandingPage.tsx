import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Shield, Zap } from 'lucide-react';

interface LandingPageProps {
  onStart: () => void;
}

export default function LandingPage({ onStart }: LandingPageProps) {
  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-20 pb-32 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00FF00]/10 border border-[#00FF00]/20 text-[#00FF00] text-xs font-bold uppercase tracking-widest mb-8">
              <Zap className="w-3 h-3" />
              <span>AI-Powered Vision v2.0</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] uppercase mb-8">
              Scan Your <br />
              <span className="text-[#00FF00] italic">Potential.</span>
            </h1>
            <p className="text-xl text-white/60 mb-12 max-w-lg leading-relaxed">
              The world's most advanced AI muscle analysis tool. Upload a photo and get instant insights into your muscle mass, definition, and body composition.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={onStart}
                className="bg-[#00FF00] text-black px-8 py-4 rounded-full font-black text-lg uppercase tracking-tighter flex items-center justify-center gap-2 hover:scale-105 transition-all active:scale-95 group"
              >
                Start Analysis
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="bg-white/5 border border-white/10 text-white px-8 py-4 rounded-full font-bold text-lg uppercase tracking-tighter hover:bg-white/10 transition-all">
                View Demo
              </button>
            </div>
            
            <div className="mt-16 flex items-center gap-8">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-12 h-12 rounded-full border-4 border-[#050505] bg-white/10 overflow-hidden">
                    <img 
                      src={`https://picsum.photos/seed/user${i}/100/100`} 
                      alt="User" 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 text-[#00FF00]">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Zap key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-xs font-bold uppercase tracking-widest text-white/40 mt-1">
                  Trusted by 10k+ Athletes
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative z-10 rounded-[2.5rem] overflow-hidden border border-white/10 bg-white/5 p-4 backdrop-blur-3xl">
              <img 
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1000" 
                alt="Fitness Analysis" 
                className="rounded-[2rem] w-full aspect-[4/5] object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-12 left-12 right-12">
                <div className="bg-black/80 backdrop-blur-md border border-white/10 p-6 rounded-2xl">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold uppercase tracking-widest text-white/40">Real-time Scan</span>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-[#00FF00] rounded-full animate-pulse" />
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#00FF00]">Active</span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: "85%" }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="h-full bg-[#00FF00]" 
                      />
                    </div>
                    <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                      <span>Muscle Mass</span>
                      <span className="text-[#00FF00]">85% Index</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-12 -right-12 w-64 h-64 bg-[#00FF00]/20 blur-[100px] rounded-full" />
            <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-blue-500/20 blur-[100px] rounded-full" />
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-6 py-32 border-t border-white/10">
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6">
            Precision <span className="text-[#00FF00] italic">Engineering.</span>
          </h2>
          <p className="text-white/40 uppercase tracking-widest text-sm font-bold">Advanced features for elite performance</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: <Zap className="w-8 h-8" />,
              title: "Instant Analysis",
              desc: "Get comprehensive results in under 5 seconds using our proprietary CNN models."
            },
            {
              icon: <Shield className="w-8 h-8" />,
              title: "Privacy First",
              desc: "Your data is encrypted and never stored on our servers. You own your physique data."
            },
            {
              icon: <CheckCircle2 className="w-8 h-8" />,
              title: "Expert Insights",
              desc: "Receive personalized training and nutrition tips based on your unique body composition."
            }
          ].map((feature, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="bg-white/5 border border-white/10 p-12 rounded-[2.5rem] hover:bg-white/10 transition-all group"
            >
              <div className="w-16 h-16 bg-[#00FF00] rounded-2xl flex items-center justify-center text-black mb-8 group-hover:rotate-6 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold uppercase tracking-tighter mb-4">{feature.title}</h3>
              <p className="text-white/40 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
