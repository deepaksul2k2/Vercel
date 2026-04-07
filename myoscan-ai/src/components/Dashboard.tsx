import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Activity, Camera, Dumbbell, History, Info, LayoutDashboard, Target, TrendingUp, User, Zap } from 'lucide-react';
import UploadDialog from './UploadDialog';
import IdealProfile from './IdealProfile';
import { MuscleAnalysis } from '../services/gemini';
import { cn } from '../lib/utils';

type Tab = 'analysis' | 'profile' | 'history';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<Tab>('analysis');
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [analysis, setAnalysis] = useState<MuscleAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalysisComplete = (data: MuscleAnalysis) => {
    setAnalysis(data);
    setIsAnalyzing(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
        <div>
          <h1 className="text-5xl font-black uppercase tracking-tighter mb-2">Command Center</h1>
          <p className="text-white/40 uppercase tracking-widest text-xs font-bold">Manage your physique evolution</p>
        </div>
        
        <div className="flex bg-white/5 p-1 rounded-full border border-white/10">
          {[
            { id: 'analysis', label: 'Analysis', icon: <Activity className="w-4 h-4" /> },
            { id: 'profile', label: 'Ideal Profile', icon: <Target className="w-4 h-4" /> },
            { id: 'history', label: 'History', icon: <History className="w-4 h-4" /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as Tab)}
              className={cn(
                "flex items-center gap-2 px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all",
                activeTab === tab.id 
                  ? "bg-[#00FF00] text-black shadow-[0_0_20px_rgba(0,255,0,0.3)]" 
                  : "text-white/40 hover:text-white"
              )}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        {activeTab === 'analysis' && (
          <motion.div
            key="analysis"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          >
            {/* Main Action Card */}
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-12 relative overflow-hidden group">
                <div className="relative z-10">
                  <h2 className="text-3xl font-black uppercase tracking-tighter mb-6">New Scan</h2>
                  <p className="text-white/60 mb-12 max-w-md">
                    Upload a high-quality photo of your physique. For best results, ensure good lighting and a clear view of muscle groups.
                  </p>
                  <button 
                    onClick={() => setIsUploadOpen(true)}
                    className="bg-white text-black px-10 py-5 rounded-full font-black text-xl uppercase tracking-tighter flex items-center gap-3 hover:bg-[#00FF00] transition-all active:scale-95"
                  >
                    <Camera className="w-6 h-6" />
                    Upload Photo
                  </button>
                </div>
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#00FF00]/10 blur-[80px] -mr-32 -mt-32 group-hover:bg-[#00FF00]/20 transition-colors" />
                <Dumbbell className="absolute bottom-12 right-12 w-32 h-32 text-white/5 -rotate-12 group-hover:rotate-0 transition-transform duration-700" />
              </div>

              {analysis && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white/5 border border-white/10 rounded-[2.5rem] p-12"
                >
                  <div className="flex items-center justify-between mb-12">
                    <h2 className="text-3xl font-black uppercase tracking-tighter">Analysis Results</h2>
                    <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
                      <TrendingUp className="w-4 h-4 text-[#00FF00]" />
                      <span className="text-xs font-bold uppercase tracking-widest text-[#00FF00]">Confidence: {(analysis.confidenceScore * 100).toFixed(0)}%</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="space-y-8">
                      <div>
                        <div className="flex justify-between items-end mb-4">
                          <span className="text-xs font-bold uppercase tracking-widest text-white/40">Muscle Mass Index</span>
                          <span className="text-4xl font-black italic text-[#00FF00]">{analysis.muscleMassIndex}/10</span>
                        </div>
                        <div className="h-4 bg-white/5 rounded-full overflow-hidden p-1">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${analysis.muscleMassIndex * 10}%` }}
                            transition={{ duration: 1.5, ease: "easeOut" }}
                            className="h-full bg-[#00FF00] rounded-full shadow-[0_0_15px_rgba(0,255,0,0.5)]" 
                          />
                        </div>
                      </div>

                      <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-white/40 block mb-2">Body Fat Estimate</span>
                        <p className="text-2xl font-bold italic">{analysis.bodyFatEstimate}</p>
                      </div>

                      <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-white/40 block mb-2">Muscle Definition</span>
                        <p className="text-sm text-white/60 leading-relaxed">{analysis.muscleDefinition}</p>
                      </div>
                    </div>

                    <div className="space-y-6">
                      <h3 className="text-sm font-bold uppercase tracking-widest text-[#00FF00]">Recommendations</h3>
                      <div className="space-y-4">
                        {analysis.recommendations.map((rec, i) => (
                          <div key={i} className="flex gap-4 p-4 bg-white/5 rounded-2xl border border-white/10 hover:border-[#00FF00]/30 transition-colors">
                            <div className="w-8 h-8 rounded-full bg-[#00FF00]/10 flex items-center justify-center text-[#00FF00] shrink-0">
                              {i + 1}
                            </div>
                            <p className="text-sm text-white/80 leading-snug">{rec}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-12 pt-8 border-t border-white/5 flex items-center gap-3 text-white/20">
                    <Info className="w-4 h-4" />
                    <p className="text-[10px] font-bold uppercase tracking-widest">Disclaimer: This is an AI-generated estimation for informational purposes only.</p>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Sidebar Stats */}
            <div className="space-y-8">
              <div className="bg-[#00FF00] text-black p-8 rounded-[2.5rem] relative overflow-hidden">
                <h3 className="text-xl font-black uppercase tracking-tighter mb-6">Current Status</h3>
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold uppercase tracking-widest opacity-60">Scans This Month</span>
                    <span className="text-2xl font-black italic">12</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold uppercase tracking-widest opacity-60">Peak Index</span>
                    <span className="text-2xl font-black italic">8.4</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold uppercase tracking-widest opacity-60">Global Rank</span>
                    <span className="text-2xl font-black italic">#422</span>
                  </div>
                </div>
                <Zap className="absolute -bottom-4 -right-4 w-24 h-24 opacity-10 -rotate-12" />
              </div>

              <div className="bg-white/5 border border-white/10 p-8 rounded-[2.5rem]">
                <h3 className="text-sm font-bold uppercase tracking-widest mb-6">Recent Activity</h3>
                <div className="space-y-6">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                        <Camera className="w-4 h-4 text-white/40" />
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-widest">Scan #{1024 - i}</p>
                        <p className="text-[10px] text-white/20 uppercase tracking-widest">2 days ago</p>
                      </div>
                      <div className="ml-auto text-[#00FF00] font-bold italic text-sm">
                        +0.2
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'profile' && (
          <motion.div
            key="profile"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <IdealProfile />
          </motion.div>
        )}

        {activeTab === 'history' && (
          <motion.div
            key="history"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-white/5 border border-white/10 rounded-[2.5rem] p-12 text-center"
          >
            <History className="w-16 h-16 text-white/10 mx-auto mb-6" />
            <h2 className="text-2xl font-bold uppercase tracking-tighter mb-4">No History Yet</h2>
            <p className="text-white/40 max-w-xs mx-auto">Start your first scan to begin tracking your physique evolution over time.</p>
          </motion.div>
        )}
      </AnimatePresence>

      <UploadDialog 
        isOpen={isUploadOpen} 
        onClose={() => setIsUploadOpen(false)} 
        onAnalysisComplete={handleAnalysisComplete}
      />
    </div>
  );
}
