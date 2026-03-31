import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#060e20] w-full py-12 px-8 border-t border-slate-800/20">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 w-full max-w-7xl mx-auto">
        <div className="text-lg font-black text-slate-200 font-manrope">Junaid Peters</div>
        <div className="flex items-center gap-8">
          <a className="font-manrope text-sm tracking-wide text-slate-500 hover:text-[#ffb95f] transition-colors underline-offset-4 hover:underline" href="https://www.linkedin.com/in/junaidpeters" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a className="font-manrope text-sm tracking-wide text-slate-500 hover:text-[#ffb95f] transition-colors underline-offset-4 hover:underline" href="#">GitHub</a>
          <a className="font-manrope text-sm tracking-wide text-slate-500 hover:text-[#ffb95f] transition-colors underline-offset-4 hover:underline" href="#">Documentation</a>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            <span className="font-manrope text-sm tracking-wide text-slate-500">Cloud Status: Operational</span>
          </div>
        </div>
        <div className="font-manrope text-sm tracking-wide text-slate-500">
          © 2024 Junaid Peters. Engineered for Scale.
        </div>
      </div>
    </footer>
  );
}
