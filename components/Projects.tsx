import Image from 'next/image';
import { ArrowRight, Gauge, Lock, Code, Database } from 'lucide-react';

export default function Projects() {
  return (
    <section className="py-24 bg-surface-container-low" id="projects">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-xl">
            <h2 className="text-sm font-label uppercase tracking-[0.2em] text-tertiary mb-2">Portfolio</h2>
            <h3 className="text-4xl font-headline font-bold text-on-surface">Deployed Architectures</h3>
          </div>
          <div className="flex items-center gap-2 text-on-surface-variant text-sm font-label uppercase tracking-widest">
            <span>Recent Works</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-auto md:h-[600px]">
          {/* Project 1 */}
          <div className="md:col-span-8 bg-surface rounded-xl overflow-hidden group relative cursor-pointer border border-outline-variant/10">
            <Image 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAsfvjgiQglmfuZbYtCWDaXPMozfQMzt_57Gzjp_rLle4qY4gtjEdHFMZ8t3CCxhxP0QYU9HaVw79KiEQHot3GxZ4XleRKJtOS4NlrpDR9nJTr3iE47oW9TaXwQEgv-YifwtIWmLho08gadjv5rd60BarNX2KV6_DQYKiNXKM_8AFpA2enXyyi5Z4Yg2Ti_BKxCYdzLU8Lm3kjmiAtn6SH9hIlb5n8kEH49BIJEo2zg5AisJe28ZIZpTkqNyHuzBoWZPB3YzozDqdc" 
              alt="Server Farm" 
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700 opacity-40" 
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/60 to-transparent p-8 flex flex-col justify-end">
              <div className="mb-4">
                <span className="px-3 py-1 bg-tertiary/20 text-tertiary text-[10px] font-label uppercase tracking-widest rounded-full">AWS Stack</span>
              </div>
              <h4 className="text-3xl font-headline font-bold text-on-surface mb-2">CloudFront + API Gateway</h4>
              <p className="text-on-surface-variant max-w-lg mb-6">High-performance content delivery network setup with secure API integration for low-latency user experiences globally.</p>
              <div className="flex gap-4">
                <Gauge className="w-6 h-6 text-tertiary" />
                <Lock className="w-6 h-6 text-tertiary" />
                <Code className="w-6 h-6 text-tertiary" />
              </div>
            </div>
          </div>
          {/* Project 2 */}
          <div className="md:col-span-4 bg-surface rounded-xl overflow-hidden group relative cursor-pointer border border-outline-variant/10">
            <Image 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDHzAmTlzVbv-qE6hJViCedL3I6f1TJ7pJpMUHvtY-w8JgsZ84fPqZpmwnimCxiD66_7yTOhigjtrTgL9jOVoLJf90CX54uD57j6LNdapisd9obvOUyLt6KSzpm6yt0Ug77hg3bApGOXAjYctWhoPyW1sE-W0maUuLYs-AMyKYAqnz5MtkMGNBvt-RaGXOrGb0-dqRrqSTvCoTm9Hs1bG5SSALb4tXTolo-0MOQ31OXQ85a3sC48U8czX8cf8gBx2-7GBiozrioC5M" 
              alt="Security Dashboard" 
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700 opacity-30" 
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/60 to-transparent p-8 flex flex-col justify-end">
              <div className="mb-4">
                <span className="px-3 py-1 bg-primary/20 text-primary text-[10px] font-label uppercase tracking-widest rounded-full">Security</span>
              </div>
              <h4 className="text-2xl font-headline font-bold text-on-surface mb-2">Domain + SSL Setup</h4>
              <p className="text-on-surface-variant mb-6">Securing communications via automated SSL certificate management and Route53 DNS optimization.</p>
            </div>
          </div>
          {/* Project 3 */}
          <div className="md:col-span-12 bg-surface rounded-xl overflow-hidden group relative cursor-pointer border border-outline-variant/10">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5"></div>
            <div className="p-10 flex flex-col md:flex-row items-center gap-8 h-full relative z-10">
              <div className="md:w-2/3">
                <div className="mb-4">
                  <span className="px-3 py-1 bg-secondary/20 text-secondary text-[10px] font-label uppercase tracking-widest rounded-full">Web Hosting</span>
                </div>
                <h4 className="text-3xl font-headline font-bold text-on-surface mb-4">Static Website Hosting on S3</h4>
                <p className="text-on-surface-variant text-lg mb-8">Architected a cost-optimized storage solution for hosting highly available static websites with automated deployments via CI/CD pipelines.</p>
                <div className="flex flex-wrap gap-3">
                  <span className="px-4 py-2 bg-surface-container-high rounded-md text-sm text-on-surface font-mono">#AWS_S3</span>
                  <span className="px-4 py-2 bg-surface-container-high rounded-md text-sm text-on-surface font-mono">#Route53</span>
                  <span className="px-4 py-2 bg-surface-container-high rounded-md text-sm text-on-surface font-mono">#IAM_Roles</span>
                </div>
              </div>
              <div className="md:w-1/3 flex justify-center">
                <div className="w-48 h-48 bg-tertiary/10 rounded-full flex items-center justify-center border border-tertiary/20 group-hover:scale-110 transition-transform duration-500">
                  <Database className="w-24 h-24 text-tertiary" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
