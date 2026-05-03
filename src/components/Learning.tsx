import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ChevronLeft, Lightbulb, PlayCircle, Star } from 'lucide-react';
import { FLASHCARDS } from '../constants';

export default function Learning({ onPlay }: { onPlay: () => void }) {
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const current = FLASHCARDS[currentIndex];

  return (
    <div className="max-w-4xl mx-auto space-y-12">
      <div className="text-center space-y-2">
        <h2 className="text-4xl font-black uppercase italic text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-rose-400">
          Module: Quadrant Intelligence
        </h2>
        <p className="text-slate-400 font-mono text-xs uppercase tracking-[0.4em]">Decoding Trigonometry Boundaries</p>
      </div>

      <div className="grid md:grid-cols-1 gap-8 items-center justify-center">
        <div className="relative flex items-center justify-center min-h-[400px]">
          {/* Navigation Buttons */}
          <button 
            disabled={currentIndex === 0}
            onClick={() => setCurrentIndex(p => Math.max(0, p - 1))}
            className="absolute left-[-20px] md:left-[-60px] z-20 p-4 bg-slate-900 border border-slate-800 rounded-full disabled:opacity-30 hover:border-rose-500 transition-all group"
          >
            <ChevronLeft className="group-hover:text-rose-500" />
          </button>

          <button 
            disabled={currentIndex === FLASHCARDS.length - 1}
            onClick={() => setCurrentIndex(p => Math.min(FLASHCARDS.length - 1, p + 1))}
            className="absolute right-[-20px] md:right-[-60px] z-20 p-4 bg-slate-900 border border-slate-800 rounded-full disabled:opacity-30 hover:border-rose-500 transition-all group"
          >
            <ChevronRight className="group-hover:text-rose-500" />
          </button>

          {/* Flashcard */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ scale: 0.9, opacity: 0, rotateY: 90 }}
              animate={{ scale: 1, opacity: 1, rotateY: 0 }}
              exit={{ scale: 0.9, opacity: 0, rotateY: -90 }}
              className="w-full max-w-lg bg-slate-900 rounded-3xl border-2 border-slate-800 overflow-hidden shadow-2xl relative"
            >
              <div className="bg-gradient-to-r from-slate-800 to-slate-900 px-8 py-6 border-b border-slate-800 flex justify-between items-center">
                <span className="font-mono text-rose-400 text-sm font-bold">DATA_ENTRY: {current.quadrant}/04</span>
                <div className="flex gap-1">
                  {[1, 2, 3, 4].map(q => (
                    <div key={q} className={`w-3 h-1 rounded-full ${q <= currentIndex + 1 ? 'bg-rose-500' : 'bg-slate-700'}`} />
                  ))}
                </div>
              </div>

              <div className="p-10 space-y-8">
                <div className="flex items-baseline gap-4">
                  <h3 className="text-6xl font-black italic text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">
                    KUADRAN {current.quadrant}
                  </h3>
                  <div className="bg-rose-500/10 text-rose-400 px-3 py-1 rounded-md text-[10px] font-bold font-mono border border-rose-500/20">
                    {current.angleRange}
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="text-xl text-slate-300 leading-relaxed font-medium">
                    {current.explanation}
                  </p>
                  
                  <div className="grid grid-cols-3 gap-3">
                    <StatusItem label="SIN" status={current.functions.sin} />
                    <StatusItem label="COS" status={current.functions.cos} />
                    <StatusItem label="TAN" status={current.functions.tan} />
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-800">
                  <div className="flex items-center gap-3 text-sm font-bold">
                    <Lightbulb className="text-yellow-400" size={18} />
                    <span className="text-slate-400 uppercase tracking-widest text-xs">Jembatan Keledai (Mnemonic)</span>
                  </div>
                  <p className="mt-2 text-2xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-amber-600">
                    "{current.mnemonic}"
                  </p>
                </div>
              </div>

              {/* Decorative math scribbles */}
              <div className="absolute top-20 right-4 text-xs font-mono text-slate-800 rotate-12 select-none pointer-events-none">
                sin²θ + cos²θ = 1<br/>tanθ = sinθ/cosθ
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="flex flex-col items-center gap-6">
        <div className="flex items-center gap-2 text-slate-500 font-mono text-[10px] uppercase tracking-widest">
          <Star size={12} />
          Selesaikan seluruh materi untuk membuka kuis
          <Star size={12} />
        </div>
        
        <button 
          onClick={onPlay}
          className="group relative px-12 py-5 bg-transparent border-2 border-rose-500 rounded-full font-black italic text-xl overflow-hidden text-rose-500 hover:text-white transition-all duration-500"
        >
          <div className="absolute inset-0 bg-rose-500 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
          <span className="relative z-10 flex items-center gap-3">
            <PlayCircle />
            LAUNCH QUIZ MISSION
          </span>
        </button>
      </div>
    </div>
  );
}

function StatusItem({ label, status }: { label: string, status: 'positive' | 'negative' }) {
  const isPos = status === 'positive';
  return (
    <div className={`p-3 rounded-2xl border flex flex-col items-center gap-1 transition-all ${isPos ? 'bg-emerald-500/5 border-emerald-500/20 text-emerald-400' : 'bg-slate-800 border-slate-700 text-slate-500'}`}>
      <span className="text-[10px] font-bold font-mono tracking-widest">{label}</span>
      <span className="text-lg font-black">{isPos ? '+' : '-'}</span>
      <span className="text-[8px] font-bold uppercase">{isPos ? 'POSITIVE' : 'NEGATIVE'}</span>
    </div>
  );
}
