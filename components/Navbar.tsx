import Link from 'next/link';
import { Download, Menu } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-[#0b1326]/80 backdrop-blur-xl shadow-2xl shadow-black/40 h-20 flex justify-between items-center px-8 max-w-full">
      <div className="text-xl font-bold tracking-tighter text-slate-100 font-manrope">Junaid Peters</div>
      <div className="hidden md:flex items-center space-x-8">
        <Link className="font-manrope font-bold tracking-tight text-[#ffb95f] border-b-2 border-[#ffb95f] pb-1" href="#hero">Hero</Link>
        <Link className="font-manrope font-bold tracking-tight text-slate-400 hover:text-slate-100 transition-colors" href="#about">About</Link>
        <Link className="font-manrope font-bold tracking-tight text-slate-400 hover:text-slate-100 transition-colors" href="#skills">Skills</Link>
        <Link className="font-manrope font-bold tracking-tight text-slate-400 hover:text-slate-100 transition-colors" href="#projects">Projects</Link>
        <Link className="font-manrope font-bold tracking-tight text-slate-400 hover:text-slate-100 transition-colors" href="#experience">Experience</Link>
        <Link className="font-manrope font-bold tracking-tight text-slate-400 hover:text-slate-100 transition-colors" href="#contact">Contact</Link>
      </div>
      <div className="flex items-center gap-4">
        <a className="hidden md:flex items-center gap-2 bg-gradient-to-br from-tertiary to-on-tertiary-container text-on-tertiary font-bold px-5 py-2 rounded-md hover:scale-95 active:scale-90 transition-all duration-300" download="Junaid_Peters_CV.pdf" href="/cv/Junaid_Peters_CV.pdf">
          <span>Download CV</span>
          <Download className="w-4 h-4" />
        </a>
        <button className="md:hidden text-on-surface">
          <Menu className="w-6 h-6" />
        </button>
      </div>
    </nav>
  );
}
