import Image from 'next/image';

export default function About() {
  return (
    <section className="py-24 bg-surface-container-low relative" id="about">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 relative group">
            <div className="absolute -inset-4 bg-tertiary/10 rounded-xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            <div className="relative bg-surface-container-high rounded-xl overflow-hidden aspect-square shadow-2xl">
              <Image 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAKtHMMU3Zx0wLCyl25RWoeSrlR0Ny_l_HdPMlLLK13vWejGIo9MhIbxnMIEpWwaYT9GzfWTTbvxMJcA5T4JZ97qtsWnC_QxOWsXawo49UGa5qiwCrAxli6mdF61_BGZunPOULrErFEftnpOpQnBUI_Ypx9OljURRaqwQ_njKrso6NGeSWx9j8SXhxH-DqO2gxugqLQyi1yrV2Vp-PrHzMEPXUcVnwSy8yrrWqitEUPqLg61xzW6zzTf7FDThENc07s3M9_C0JoGJM" 
                alt="Technology and Cloud Infrastructure" 
                fill
                className="object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" 
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          <div className="lg:w-1/2">
            <h2 className="text-sm font-label uppercase tracking-[0.2em] text-tertiary mb-4">Professional Summary</h2>
            <h3 className="text-4xl font-headline font-bold mb-6 text-on-surface tracking-tight">Architecting the Future of Enterprise Cloud</h3>
            <div className="space-y-4 text-on-surface-variant text-lg leading-relaxed">
              <p>
                As a motivated Cloud Engineer, I specialize in designing and deploying robust infrastructure across <span className="text-on-surface">AWS and Azure</span>. My approach combines technical precision with a focus on high-availability and security.
              </p>
              <p>
                With a strong foundation in <span className="text-on-surface">networking, Linux administration, and modern DevOps practices</span>, I bridge the gap between complex business requirements and scalable technical solutions. I am driven by the challenge of troubleshooting intricate cloud environments and optimizing for performance and cost.
              </p>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-6">
              <div className="p-6 bg-surface rounded-xl border-l-4 border-tertiary">
                <div className="text-2xl font-bold text-on-surface">AWS Certified</div>
                <div className="text-sm text-on-surface-variant">Cloud Practitioner Path</div>
              </div>
              <div className="p-6 bg-surface rounded-xl border-l-4 border-primary">
                <div className="text-2xl font-bold text-on-surface">Azure Expert</div>
                <div className="text-sm text-on-surface-variant">Fundamentals & Infrastructure</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
