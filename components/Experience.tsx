export default function Experience() {
  return (
    <section className="py-24 bg-surface-container-low" id="experience">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-label uppercase tracking-[0.2em] text-tertiary mb-2">Career Milestone</h2>
          <h3 className="text-4xl font-headline font-bold text-on-surface">Experience & Journey</h3>
        </div>
        <div className="max-w-4xl mx-auto relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-outline-variant/20 hidden md:block"></div>
          <div className="space-y-12">
            {/* Cert 1 */}
            <div className="flex flex-col md:flex-row items-center gap-8 relative">
              <div className="md:w-1/2 md:text-right">
                <h4 className="text-2xl font-bold text-on-surface">Microsoft IT Fundamentals</h4>
                <p className="text-tertiary font-mono mb-2">Certified Professional</p>
                <p className="text-on-surface-variant">Advanced understanding of operating systems, security models, and core IT infrastructure principles.</p>
              </div>
              <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-tertiary z-10 shadow-[0_0_15px_rgba(255,185,95,0.5)]"></div>
              <div className="md:w-1/2"></div>
            </div>
            {/* Cert 2 */}
            <div className="flex flex-col md:flex-row-reverse items-center gap-8 relative">
              <div className="md:w-1/2 text-left">
                <h4 className="text-2xl font-bold text-on-surface">Microsoft 365 Fundamentals</h4>
                <p className="text-tertiary font-mono mb-2">SaaS Specialization</p>
                <p className="text-on-surface-variant">Expertise in deploying and managing Microsoft cloud productivity services for modern enterprises.</p>
              </div>
              <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-tertiary z-10 shadow-[0_0_15px_rgba(255,185,95,0.5)]"></div>
              <div className="md:w-1/2"></div>
            </div>
            {/* Program 1 */}
            <div className="flex flex-col md:flex-row items-center gap-8 relative">
              <div className="md:w-1/2 md:text-right">
                <h4 className="text-2xl font-bold text-on-surface">RLabs Program</h4>
                <p className="text-secondary font-mono mb-2">Digital Innovation Hub</p>
                <p className="text-on-surface-variant">Participated in high-impact technology training, focusing on real-world problem solving and digital scaling.</p>
              </div>
              <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-secondary-container z-10"></div>
              <div className="md:w-1/2"></div>
            </div>
            {/* Program 2 */}
            <div className="flex flex-col md:flex-row-reverse items-center gap-8 relative">
              <div className="md:w-1/2 text-left">
                <h4 className="text-2xl font-bold text-on-surface">Zlto Platform</h4>
                <p className="text-secondary font-mono mb-2">Social Development</p>
                <p className="text-on-surface-variant">Collaborated on community-driven technology initiatives and capacity building programs.</p>
              </div>
              <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-secondary-container z-10"></div>
              <div className="md:w-1/2"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
