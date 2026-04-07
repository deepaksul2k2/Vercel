import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, Loader2, Upload, X, Zap, User } from 'lucide-react';
import { analyzeMuscleMass, MuscleAnalysis } from '../services/gemini';

interface UploadDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onAnalysisComplete: (data: MuscleAnalysis) => void;
}

export default function UploadDialog({ isOpen, onClose, onAnalysisComplete }: UploadDialogProps) {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;

    setIsAnalyzing(true);
    setError(null);

    try {
      const reader = new FileReader();
      reader.onload = async () => {
        const base64 = (reader.result as string).split(',')[1];
        try {
          const result = await analyzeMuscleMass(base64, file.type);
          onAnalysisComplete(result);
          onClose();
        } catch (err) {
          setError("Analysis failed. Please try a clearer image.");
          setIsAnalyzing(false);
        }
      };
      reader.readAsDataURL(file);
    } catch (err) {
      setError("Failed to process image.");
      setIsAnalyzing(false);
    }
  }, [onAnalysisComplete, onClose]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': [] },
    multiple: false,
    disabled: isAnalyzing
  } as any);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/90 backdrop-blur-xl"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-2xl bg-[#0a0a0a] border border-white/10 rounded-[3rem] overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)]"
          >
            <div className="p-12">
              <div className="flex items-center justify-between mb-12">
                <div>
                  <h2 className="text-3xl font-black uppercase tracking-tighter mb-2">Upload Physique</h2>
                  <p className="text-white/40 uppercase tracking-widest text-[10px] font-bold">Supported formats: JPG, PNG, WEBP</p>
                </div>
                <button 
                  onClick={onClose}
                  className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {isAnalyzing ? (
                <div className="py-20 flex flex-col items-center justify-center text-center">
                  <div className="relative mb-8">
                    <div className="w-24 h-24 rounded-full border-4 border-[#00FF00]/20 border-t-[#00FF00] animate-spin" />
                    <Camera className="absolute inset-0 m-auto w-8 h-8 text-[#00FF00]" />
                  </div>
                  <h3 className="text-2xl font-black uppercase tracking-tighter mb-4 animate-pulse">Analyzing Physique...</h3>
                  <p className="text-white/40 text-sm max-w-xs mx-auto">
                    Our CNN is processing your muscle mass index and body composition data.
                  </p>
                </div>
              ) : (
                <div 
                  {...getRootProps()} 
                  className={`
                    relative group cursor-pointer py-24 border-2 border-dashed rounded-[2rem] transition-all duration-500
                    ${isDragActive ? 'border-[#00FF00] bg-[#00FF00]/5' : 'border-white/10 hover:border-white/20 hover:bg-white/5'}
                  `}
                >
                  <input {...getInputProps()} />
                  <div className="flex flex-col items-center justify-center text-center">
                    <div className="w-20 h-20 rounded-3xl bg-white/5 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                      <Upload className="w-10 h-10 text-white/40 group-hover:text-[#00FF00]" />
                    </div>
                    <h3 className="text-xl font-bold uppercase tracking-tighter mb-2">
                      {isDragActive ? 'Drop it here' : 'Drag & Drop Image'}
                    </h3>
                    <p className="text-white/40 text-sm">or click to browse files</p>
                  </div>
                </div>
              )}

              {error && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-8 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-500 text-center text-sm font-bold uppercase tracking-widest"
                >
                  {error}
                </motion.div>
              )}

              <div className="mt-12 grid grid-cols-3 gap-6">
                {[
                  { label: "Good Lighting", icon: <Zap className="w-4 h-4" /> },
                  { label: "Clear View", icon: <Camera className="w-4 h-4" /> },
                  { label: "Front Pose", icon: <User className="w-4 h-4" /> }
                ].map((tip, i) => (
                  <div key={i} className="flex flex-col items-center gap-3 text-center">
                    <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/20">
                      {tip.icon}
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">{tip.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
