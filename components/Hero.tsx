import Link from 'next/link';
import { ArrowUpRight, Download, ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden" id="hero">
      <div className="absolute inset-0 grid-pattern pointer-events-none opacity-40"></div>
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-tertiary/5 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      <div className="container mx-auto px-6 relative z-10 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-high border border-outline-variant/20 mb-6">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-tertiary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-tertiary"></span>
          </span>
          <span className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant">Cloud Infrastructure Specialist</span>
        </div>
        <h1 className="text-5xl md:text-8xl font-headline font-extrabold tracking-tighter text-on-surface mb-6">
          Junaid <span className="text-tertiary">Peters</span>
        </h1>
        <p className="text-xl md:text-2xl font-light text-on-surface-variant max-w-2xl mx-auto mb-10 leading-relaxed">
          Cloud Engineer | <span className="text-on-surface font-medium">AWS & Azure Enthusiast</span>. Building scalable, secure, and efficient cloud solutions that drive business growth.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a className="w-full sm:w-auto px-8 py-4 bg-gradient-to-br from-tertiary to-on-tertiary-container text-on-tertiary font-bold rounded-md flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(255,185,95,0.3)] transition-all" href="https://www.linkedin.com/in/junaidpeters" target="_blank" rel="noopener noreferrer">
            View My LinkedIn
            <ArrowUpRight className="w-5 h-5" />
          </a>
          <a className="w-full sm:w-auto px-8 py-4 bg-surface-container-highest/40 backdrop-blur-md border border-outline-variant/15 text-on-surface font-bold rounded-md flex items-center justify-center gap-2 hover:bg-surface-container-highest transition-all" download="Junaid_Peters_CV.pdf" href="/cv/Junaid_Peters_CV.pdf">
            Download CV
            <Download className="w-5 h-5" />
          </a>
        </div>
      </div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
        <ChevronDown className="w-8 h-8" />
      </div>
    </section>
  );
}
