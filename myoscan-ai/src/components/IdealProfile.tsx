import { motion } from 'motion/react';
import { Activity, Dumbbell, Target, Zap } from 'lucide-react';

const PROFILES = [
  {
    id: 1,
    name: "Elite Physique",
    category: "Professional",
    muscleMass: 9.8,
    bodyFat: "6-8%",
    description: "Maximum muscle mass with extreme definition. Requires years of dedicated hypertrophy training and strict nutrition.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=600",
    stats: [
      { label: "Vascularity", value: 95 },
      { label: "Symmetry", value: 98 },
      { label: "Core Strength", value: 92 }
    ]
  },
  {
    id: 2,
    name: "Athletic Build",
    category: "Performance",
    muscleMass: 8.2,
    bodyFat: "10-12%",
    description: "Balanced muscle mass with high functional performance. Focuses on explosive power and endurance.",
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&q=80&w=600",
    stats: [
      { label: "Agility", value: 88 },
      { label: "Power", value: 85 },
      { label: "Endurance", value: 94 }
    ]
  },
  {
    id: 3,
    name: "Lean Aesthetic",
    category: "Lifestyle",
    muscleMass: 7.4,
    bodyFat: "8-10%",
    description: "Moderate muscle mass with high clarity. Ideal for maintaining a sharp, defined look year-round.",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=600",
    stats: [
      { label: "Definition", value: 92 },
      { label: "Mobility", value: 80 },
      { label: "Recovery", value: 85 }
    ]
  }
];

export default function IdealProfile() {
  return (
    <div className="space-y-12">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h2 className="text-4xl font-black uppercase tracking-tighter mb-4">Ideal <span className="text-[#00FF00] italic">Benchmarks.</span></h2>
        <p className="text-white/40 uppercase tracking-widest text-xs font-bold leading-relaxed">
          Compare your current physique against elite-level benchmarks to identify areas for improvement and set realistic goals.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {PROFILES.map((profile, index) => (
          <motion.div
            key={profile.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group relative bg-white/5 border border-white/10 rounded-[3rem] overflow-hidden hover:bg-white/10 transition-all duration-500"
          >
            {/* Image Section */}
            <div className="aspect-[4/5] relative overflow-hidden">
              <img 
                src={profile.image} 
                alt={profile.name} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
              
              <div className="absolute top-6 left-6 flex gap-2">
                <div className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-bold uppercase tracking-widest">
                  {profile.category}
                </div>
              </div>
              
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="text-3xl font-black uppercase tracking-tighter mb-2">{profile.name}</h3>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1 text-[#00FF00]">
                    <Activity className="w-3 h-3" />
                    <span className="text-xs font-bold uppercase tracking-widest">{profile.muscleMass} Index</span>
                  </div>
                  <div className="flex items-center gap-1 text-white/40">
                    <Target className="w-3 h-3" />
                    <span className="text-xs font-bold uppercase tracking-widest">{profile.bodyFat} BF</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Details Section */}
            <div className="p-8 space-y-8">
              <p className="text-sm text-white/40 leading-relaxed italic">
                "{profile.description}"
              </p>

              <div className="space-y-4">
                {profile.stats.map((stat, i) => (
                  <div key={i} className="space-y-2">
                    <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-white/40">
                      <span>{stat.label}</span>
                      <span>{stat.value}%</span>
                    </div>
                    <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${stat.value}%` }}
                        transition={{ duration: 1.5, delay: 0.5 + index * 0.1 }}
                        className="h-full bg-[#00FF00]" 
                      />
                    </div>
                  </div>
                ))}
              </div>

              <button className="w-full py-4 rounded-2xl bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-widest hover:bg-[#00FF00] hover:text-black transition-all duration-300 flex items-center justify-center gap-2 group/btn">
                <Dumbbell className="w-4 h-4 group-hover/btn:rotate-12 transition-transform" />
                View Training Plan
              </button>
            </div>
            
            {/* Decorative Overlay */}
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-[#00FF00]/10 blur-[60px] rounded-full group-hover:bg-[#00FF00]/20 transition-colors" />
          </motion.div>
        ))}
      </div>

      {/* Comparison CTA */}
      <div className="mt-24 p-12 bg-white/5 border border-white/10 rounded-[3rem] flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden group">
        <div className="relative z-10">
          <h3 className="text-3xl font-black uppercase tracking-tighter mb-4">How do you <span className="text-[#00FF00] italic">stack up?</span></h3>
          <p className="text-white/40 text-sm max-w-md leading-relaxed">
            Upload your physique photo to get a direct comparison against these benchmarks and receive a personalized roadmap to your ideal profile.
          </p>
        </div>
        <button className="relative z-10 bg-white text-black px-10 py-5 rounded-full font-black text-xl uppercase tracking-tighter hover:bg-[#00FF00] transition-all active:scale-95 flex items-center gap-3">
          <Zap className="w-6 h-6" />
          Start Comparison
        </button>
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#00FF00]/5 blur-[100px] -mr-48 -mt-48 group-hover:bg-[#00FF00]/10 transition-colors" />
      </div>
    </div>
  );
}
