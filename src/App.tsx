import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Info, Gamepad2, User, Home as HomeIcon } from 'lucide-react';
import Home from './components/Home';
import Learning from './components/Learning';
import Game from './components/Game';
import EasterEgg from './components/EasterEgg';

type Page = 'home' | 'learning' | 'game' | 'easter-egg';

export default function App() {
  const [currentPage, setCurrentPage] = React.useState<Page>('home');
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <Home onStart={() => setCurrentPage('learning')} />;
      case 'learning': return <Learning onPlay={() => setCurrentPage('game')} />;
      case 'game': return <Game onFinish={() => setCurrentPage('home')} />;
      case 'easter-egg': return <EasterEgg />;
      default: return <Home onStart={() => setCurrentPage('learning')} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-rose-500 selection:text-white">
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none opacity-20 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-rose-600 rounded-full blur-[120px]" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
      </div>

      {/* Header */}
      <header className="relative z-50 flex items-center justify-between px-6 py-4 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
        <div className="flex items-center gap-3">
          <img 
            src="/logo.png" 
            alt="SMAN 4 Jakarta" 
            className="w-10 h-10 object-contain drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://upload.wikimedia.org/wikipedia/commons/4/4c/Logo_SMAN_4_Jakarta.png';
            }}
          />
          <div>
            <h1 className="text-xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-rose-400 uppercase">
              Trigoverse
            </h1>
            <p className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">SMAN 4 Jakarta • Kelas X</p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <NavItem active={currentPage === 'home'} onClick={() => setCurrentPage('home')} icon={<HomeIcon size={18} />} label="Beranda" />
          <NavItem active={currentPage === 'learning'} onClick={() => setCurrentPage('learning')} icon={<Info size={18} />} label="Materi" />
          <NavItem active={currentPage === 'game'} onClick={() => setCurrentPage('game')} icon={<Gamepad2 size={18} />} label="Game Kuis" />
        </nav>

        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2 text-slate-400 hover:text-white transition-colors"
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-0 top-[73px] z-40 bg-slate-900 border-b border-slate-800 p-4 md:hidden flex flex-col gap-4"
          >
            <MobileNavItem onClick={() => { setCurrentPage('home'); setIsMenuOpen(false); }} icon={<HomeIcon />} label="Beranda" />
            <MobileNavItem onClick={() => { setCurrentPage('learning'); setIsMenuOpen(false); }} icon={<Info />} label="Materi" />
            <MobileNavItem onClick={() => { setCurrentPage('game'); setIsMenuOpen(false); }} icon={<Gamepad2 />} label="Game Kuis" />
            <div className="h-px bg-slate-800 my-2" />
            <button 
              onClick={() => { setCurrentPage('easter-egg'); setIsMenuOpen(false); }} 
              className="text-xs text-slate-500 font-mono flex items-center gap-2 hover:text-rose-400 transition-colors"
            >
              [ ACCESS_RESTRICTED: TACTICAL_INTEL ]
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="relative z-10 container mx-auto px-4 py-8 max-w-6xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="relative z-10 mt-auto border-t border-slate-800 bg-slate-950/50 p-8">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <p className="text-slate-500 text-sm font-mono uppercase tracking-widest mb-1 font-bold">
              © 2024 TRIGOVERSE PROJECT
            </p>
            <p className="text-slate-400 text-xs">
              Dibuat oleh <span className="text-rose-400">Gilang Satria (X-E3)</span> & Kelompok 1 SMAN 4 Jakarta
            </p>
          </div>
          <div className="flex gap-4">
             <button 
                onClick={() => setCurrentPage('easter-egg')}
                className="p-3 bg-slate-900 border border-slate-700 rounded-full hover:border-rose-500 hover:text-rose-500 transition-all duration-300"
                title="Tactical Intel"
             >
               <User size={20} />
             </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

function NavItem({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={`flex items-center gap-2 font-medium tracking-tight transition-all duration-300 ${active ? 'text-rose-400 scale-105' : 'text-slate-400 hover:text-slate-100'}`}
    >
      {icon}
      <span>{label}</span>
      {active && <motion.div layoutId="nav-pill" className="w-1 h-1 bg-rose-400 rounded-full ml-auto" />}
    </button>
  );
}

function MobileNavItem({ onClick, icon, label }: { onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button 
      onClick={onClick}
      className="flex items-center gap-4 p-3 bg-slate-800/50 rounded-xl text-slate-100 hover:bg-slate-800 transition-all"
    >
      {icon}
      <span className="font-semibold uppercase tracking-wide text-xs">{label}</span>
    </button>
  );
}
