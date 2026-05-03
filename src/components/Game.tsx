import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, XCircle, Trophy, RefreshCcw, ArrowRight, Zap } from 'lucide-react';
import { QUESTIONS } from '../constants';

export default function Game({ onFinish }: { onFinish: () => void }) {
  const [currentStep, setCurrentStep] = React.useState(0);
  const [score, setScore] = React.useState(0);
  const [showResult, setShowResult] = React.useState(false);
  const [isWrong, setIsWrong] = React.useState<boolean | null>(null);
  const [selectedIdx, setSelectedIdx] = React.useState<number | null>(null);

  const current = QUESTIONS[currentStep];

  const handleAnswer = (idx: number) => {
    if (selectedIdx !== null) return;
    
    setSelectedIdx(idx);
    const correct = idx === current.correctAnswer;
    setIsWrong(!correct);
    
    if (correct) {
      setScore(s => s + 25);
    }

    setTimeout(() => {
      if (currentStep < QUESTIONS.length - 1) {
        setCurrentStep(s => s + 1);
        setIsWrong(null);
        setSelectedIdx(null);
      } else {
        setShowResult(true);
      }
    }, 1500);
  };

  const restart = () => {
    setCurrentStep(0);
    setScore(0);
    setShowResult(false);
    setIsWrong(null);
    setSelectedIdx(null);
  };

  if (showResult) {
    return (
      <div className="max-w-2xl mx-auto flex flex-col items-center justify-center min-h-[50vh] text-center gap-8">
        <motion.div
           initial={{ scale: 0 }}
           animate={{ scale: 1 }}
           className="relative"
        >
          <div className="absolute inset-0 bg-yellow-500/20 blur-3xl rounded-full" />
          <Trophy size={120} className="text-yellow-500 drop-shadow-[0_0_20px_rgba(234,179,8,0.5)]" />
        </motion.div>

        <div className="space-y-2">
          <h2 className="text-5xl font-black italic uppercase tracking-tighter">Mission Accomplished!</h2>
          <p className="text-slate-400 font-mono tracking-widest text-sm">TOTAL SCORE: <span className="text-rose-500">{score}/100</span></p>
        </div>

        <div className="grid grid-cols-2 gap-4 w-full">
            <div className="p-6 bg-slate-900 border border-slate-800 rounded-3xl">
                <p className="text-xs text-slate-500 font-mono mb-1 uppercase">Accuracy</p>
                <p className="text-3xl font-black">{(score / 100) * 100}%</p>
            </div>
            <div className="p-6 bg-slate-900 border border-slate-800 rounded-3xl">
                <p className="text-xs text-slate-500 font-mono mb-1 uppercase">Rank</p>
                <p className="text-3xl font-black text-rose-500">{score === 100 ? 'S-TIER' : score >= 75 ? 'A-TIER' : 'B-TIER'}</p>
            </div>
        </div>

        <div className="flex gap-4">
            <button 
                onClick={restart}
                className="px-8 py-3 bg-slate-900 border border-slate-700 rounded-full font-bold flex items-center gap-2 hover:border-slate-100 transition-all"
            >
                <RefreshCcw size={18} />
                ULANGI?
            </button>
            <button 
                onClick={onFinish}
                className="px-8 py-3 bg-rose-500 text-white rounded-full font-bold flex items-center gap-2 hover:bg-rose-600 transition-all"
            >
                KEMBALI KE HOME
                <ArrowRight size={18} />
            </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* HUD Bar */}
      <div className="flex items-center justify-between px-6 py-3 bg-slate-900 border border-slate-800 rounded-2xl font-mono text-[10px] tracking-widest text-slate-400">
        <div className="flex items-center gap-4">
            <span className="font-bold text-rose-500">PLAYER: GILANG_SATRIA</span>
            <div className="w-px h-4 bg-slate-800" />
            <span>LEVEL: TRIG_CLASS_X</span>
        </div>
        <div className="flex items-center gap-2">
            <Zap size={10} className="text-yellow-500 fill-yellow-500" />
            <span>PROGRESS: {currentStep + 1}/{QUESTIONS.length}</span>
        </div>
      </div>

      <div className="space-y-12 min-h-[400px]">
        <div className="text-center space-y-6">
            <motion.h3 
                key={current.id}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="text-3xl md:text-4xl font-black italic text-white line-height-tight"
            >
                {current.text}
            </motion.h3>
            
            <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${((currentStep + 1) / QUESTIONS.length) * 100}%` }}
                    className="h-full bg-rose-500"
                />
            </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {current.options.map((option, idx) => {
            const isSelected = selectedIdx === idx;
            const isCorrect = idx === current.correctAnswer;
            
            let btnClass = "bg-slate-900 border-slate-800 text-slate-100";
            if (isSelected) {
                btnClass = isCorrect ? "bg-emerald-500 border-emerald-400 scale-105" : "bg-rose-600 border-rose-500 scale-105";
            } else if (selectedIdx !== null && isCorrect) {
                btnClass = "bg-emerald-900/50 border-emerald-500 text-emerald-400";
            }

            return (
              <motion.button
                key={idx}
                whileHover={selectedIdx === null ? { scale: 1.02, x: 5 } : {}}
                whileTap={selectedIdx === null ? { scale: 0.98 } : {}}
                onClick={() => handleAnswer(idx)}
                className={`p-6 rounded-2xl border-2 font-bold text-lg text-left flex items-center justify-between transition-all duration-300 md:h-24 ${btnClass}`}
              >
                <span>{option}</span>
                {selectedIdx !== null && isCorrect && <CheckCircle2 size={24} />}
                {selectedIdx === idx && !isCorrect && <XCircle size={24} />}
              </motion.button>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selectedIdx !== null && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`p-6 rounded-3xl border ${isWrong ? 'bg-rose-500/10 border-rose-500/20 text-rose-200' : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-200'}`}
          >
            <p className="text-xs font-mono uppercase tracking-[0.3em] font-bold mb-2">Technical Insight:</p>
            <p className="font-medium">{current.explanation}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
