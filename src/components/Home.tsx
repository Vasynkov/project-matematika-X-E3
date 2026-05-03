import React from 'react';
import { motion } from 'motion/react';
import { Play, BookOpen, GraduationCap } from 'lucide-react';

export default function Home({ onStart }: { onStart: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center gap-8 relative">
      {/* Grids and Tech Lines */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_800px_at_100%_200px,#3b82f610,transparent)]" />
      </div>

      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="relative z-10"
      >
        <div className="absolute inset-0 bg-rose-500/20 blur-3xl rounded-full" />
        <h2 className="text-6xl md:text-9xl font-black italic tracking-tighter uppercase mb-2 leading-none">
          TRIG<span className="text-rose-500">OVERSE</span>
        </h2>
        <div className="flex items-center justify-center gap-3 font-mono text-slate-400 tracking-[0.5em] text-[10px] md:text-sm">
          <GraduationCap size={16} className="text-rose-500" />
          QUADRANT EXPEDITION • SMAN 4 JAKARTA
        </div>
      </motion.div>

      <motion.p 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="max-w-2xl text-slate-400 md:text-xl leading-relaxed font-medium mt-4"
      >
        "Bukan sekadar angka, tapi sebuah batas dunia." <br className="hidden md:block" /> 
        Kuasai 4 Kuadran utama dan buktikan ketajaman logikamu di medan tempur trigonometri!
      </motion.p>

      <div className="flex flex-col md:flex-row gap-4 mt-4">
        <motion.button
          whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(244,63,94,0.4)' }}
          whileTap={{ scale: 0.95 }}
          onClick={onStart}
          className="px-8 py-4 bg-rose-500 text-white rounded-full font-bold flex items-center justify-center gap-2 group transition-all"
        >
          <Play size={20} fill="currentColor" />
          MULAI BELAJAR
        </motion.button>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-4 border border-slate-700 bg-slate-900/50 hover:bg-slate-900 rounded-full font-bold text-slate-100 flex items-center justify-center gap-2 transition-all"
        >
          <BookOpen size={20} />
          PANDUAN SISWA
        </motion.button>
      </div>

      {/* Decorative Anime Element (Placeholder) */}
      <div className="absolute -bottom-20 -right-20 md:-bottom-10 md:right-0 w-64 h-64 opacity-20 pointer-events-none">
        <img 
          src="https://picsum.photos/seed/anime/400/400" 
          alt="Anime Mascot" 
          className="w-full h-full object-contain filter grayscale invert brightness-75"
        />
      </div>

      <div className="mt-12 flex flex-wrap justify-center gap-8">
        <div className="flex flex-col items-center italic">
          <span className="text-rose-500 font-bold text-xl">4</span>
          <span className="text-[10px] text-slate-500 font-mono tracking-widest uppercase">Kuadran Utama</span>
        </div>
        <div className="w-px h-12 bg-slate-800" />
        <div className="flex flex-col items-center italic">
          <span className="text-blue-500 font-bold text-xl">100%</span>
          <span className="text-[10px] text-slate-500 font-mono tracking-widest uppercase">Materi Kelas X</span>
        </div>
        <div className="w-px h-12 bg-slate-800" />
        <div className="flex flex-col items-center italic">
          <span className="text-yellow-500 font-bold text-xl">AI-DRIVEN</span>
          <span className="text-[10px] text-slate-500 font-mono tracking-widest uppercase">Learning Experience</span>
        </div>
      </div>
    </div>
  );
}
