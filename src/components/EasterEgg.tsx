import React from 'react';
import { motion } from 'motion/react';
import { Shield, Target, Crosshair, Instagram, ExternalLink, Skull } from 'lucide-react';

export default function EasterEgg() {
  return (
    <div className="max-w-4xl mx-auto space-y-12">
      <div className="flex flex-col md:flex-row items-center gap-12">
        <motion.div 
          initial={{ rotate: -5, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          className="relative group shrink-0"
        >
          <div className="absolute inset-0 bg-rose-500 blur-2xl opacity-20 group-hover:opacity-40 transition-opacity" />
          <div className="relative w-72 h-96 bg-slate-900 border-4 border-slate-700 rounded-3xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-700 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            <img 
              src="https://picsum.photos/seed/tactical/500/700" 
              alt="Tactical Anime Profile" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
                <p className="text-[10px] font-mono text-rose-500 uppercase font-bold tracking-widest mb-1">Status: ACTIVE</p>
                <h3 className="text-2xl font-black italic uppercase tracking-tighter">CRY ESIX</h3>
            </div>
          </div>
          {/* Tactical overlays */}
          <div className="absolute -top-4 -right-4 bg-slate-950 border border-slate-800 p-2 rounded-xl shadow-xl">
            <Crosshair size={24} className="text-rose-500" />
          </div>
        </motion.div>

        <div className="space-y-6 flex-1">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-rose-500 text-xs font-mono uppercase tracking-[0.3em]">
              <Skull size={14} />
              Personnel File: G.S. XE3
            </div>
            <h2 className="text-5xl font-black italic uppercase tracking-tighter text-white">GILANG SATRIA</h2>
            <p className="text-slate-400 font-medium text-lg italic">
              "Keadilan tanpa kekuatan hanyalah angan-angan, kekuatan tanpa keadilan hanyalah kezaliman."
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <TacticalCard icon={<Shield className="text-blue-400" />} label="Role" value="Airsoft Specialist" />
            <TacticalCard icon={<Target className="text-rose-400" />} label="Specialty" value="Military Enthusiast" />
          </div>

          <p className="text-slate-500 text-sm leading-relaxed border-l-2 border-slate-800 pl-4 py-2">
            Seorang pelajar dari SMAN 4 Jakarta yang tidak hanya mahir dalam trigonometri, 
            tetapi juga memiliki dedikasi tinggi pada dunia militer dan simulasi tempur (Airsoft). 
            Dikenal dengan panggilan "Cryesix".
          </p>

          <div className="flex flex-wrap gap-4">
            <a 
              href="https://instagram.com/cryesix_" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-600 to-rose-500 px-6 py-3 rounded-full font-bold text-white shadow-lg shadow-rose-500/20 hover:scale-105 transition-transform"
            >
              <Instagram size={20} />
              FOLLOW @CRYESIX_
              <ExternalLink size={16} />
            </a>
          </div>
        </div>
      </div>

      <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-3xl relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-20 transition-opacity">
            <Target size={120} />
        </div>
        <h4 className="text-sm font-mono uppercase tracking-widest text-slate-500 mb-4 font-bold flex items-center gap-2">
            <div className="w-2 h-2 bg-rose-500 rounded-full animate-pulse" />
            System Message: Kelompok 1 & Kawan-kawan
        </h4>
        <p className="text-slate-400 text-sm italic leading-loose">
          Project ini adalah hasil kolaborasi solid antara Gilang Satria dan rekan-rekan Kelompok 1. 
          Kami percaya bahwa edukasi haruslah menyenangkan dan berjiwa muda. Terima kasih telah 
          mengikuti misi kami dalam menaklukkan Trigonometri! 
          <br/><br/>
          <span className="text-rose-400 font-mono text-[10px] uppercase tracking-widest">— MISSION COMPLETE. OVER AND OUT.</span>
        </p>
      </div>
    </div>
  );
}

function TacticalCard({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) {
  return (
    <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl flex items-center gap-4 hover:border-slate-700 transition-colors">
      <div className="p-2 bg-slate-950 rounded-lg">{icon}</div>
      <div>
        <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">{label}</p>
        <p className="font-black text-sm text-slate-200">{value}</p>
      </div>
    </div>
  );
}
