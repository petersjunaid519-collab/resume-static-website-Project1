import { Cloud, LayoutGrid, Network, Shield, Settings, Zap } from 'lucide-react';

export default function Skills() {
  return (
    <section className="py-24 bg-surface relative" id="skills">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-label uppercase tracking-[0.2em] text-tertiary mb-2">Technical Arsenal</h2>
          <h3 className="text-4xl font-headline font-bold text-on-surface">Core Infrastructure Skills</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* AWS Card */}
          <div className="bg-surface-container-high p-8 rounded-xl group hover:-translate-y-2 transition-all duration-300 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Cloud className="w-16 h-16" />
            </div>
            <div className="w-12 h-12 bg-tertiary/20 rounded-lg flex items-center justify-center text-tertiary mb-6">
              <Cloud className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-bold mb-4 text-on-surface">Amazon Web Services</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-on-surface-variant">
                <span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span> EC2 Compute Clusters
              </li>
              <li className="flex items-center gap-2 text-on-surface-variant">
                <span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span> S3 Storage Solutions
              </li>
              <li className="flex items-center gap-2 text-on-surface-variant">
                <span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span> IAM Policy Management
              </li>
              <li className="flex items-center gap-2 text-on-surface-variant">
                <span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span> VPC & CloudFront
              </li>
            </ul>
          </div>
          {/* Azure Card */}
          <div className="bg-surface-container-high p-8 rounded-xl group hover:-translate-y-2 transition-all duration-300 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <LayoutGrid className="w-16 h-16" />
            </div>
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center text-primary mb-6">
              <LayoutGrid className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-bold mb-4 text-on-surface">Microsoft Azure</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-on-surface-variant">
                <span className="w-1.5 h-1.5 rounded-full bg-primary"></span> Entra ID (AD)
              </li>
              <li className="flex items-center gap-2 text-on-surface-variant">
                <span className="w-1.5 h-1.5 rounded-full bg-primary"></span> Virtual Machines
              </li>
              <li className="flex items-center gap-2 text-on-surface-variant">
                <span className="w-1.5 h-1.5 rounded-full bg-primary"></span> App Services
              </li>
              <li className="flex items-center gap-2 text-on-surface-variant">
                <span className="w-1.5 h-1.5 rounded-full bg-primary"></span> Resource Groups
              </li>
            </ul>
          </div>
          {/* Networking Card */}
          <div className="bg-surface-container-high p-8 rounded-xl group hover:-translate-y-2 transition-all duration-300 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Network className="w-16 h-16" />
            </div>
            <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center text-secondary mb-6">
              <Network className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-bold mb-4 text-on-surface">Networking</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-on-surface-variant">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span> TCP/IP & DNS Configuration
              </li>
              <li className="flex items-center gap-2 text-on-surface-variant">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span> Load Balancing (ELB/ALB)
              </li>
              <li className="flex items-center gap-2 text-on-surface-variant">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span> VPN & Direct Connect
              </li>
              <li className="flex items-center gap-2 text-on-surface-variant">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span> Subnetting (CIDR)
              </li>
            </ul>
          </div>
          {/* Linux/Cloud Security/Troubleshooting */}
          <div className="bg-surface-container-high p-8 rounded-xl group hover:-translate-y-2 transition-all duration-300 relative overflow-hidden">
            <div className="w-12 h-12 bg-error-container/40 rounded-lg flex items-center justify-center text-error mb-6">
              <Shield className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-bold mb-4 text-on-surface">Cloud Security</h4>
            <p className="text-on-surface-variant mb-4">Implementing zero-trust architecture and identity management protocols to ensure data integrity.</p>
          </div>
          <div className="bg-surface-container-high p-8 rounded-xl group hover:-translate-y-2 transition-all duration-300 relative overflow-hidden">
            <div className="w-12 h-12 bg-secondary-container/40 rounded-lg flex items-center justify-center text-on-secondary-container mb-6">
              <Settings className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-bold mb-4 text-on-surface">Linux Administration</h4>
            <p className="text-on-surface-variant mb-4">Expertise in Ubuntu, CentOS, and Bash scripting for automated resource management.</p>
          </div>
          <div className="bg-surface-container-high p-8 rounded-xl group hover:-translate-y-2 transition-all duration-300 relative overflow-hidden">
            <div className="w-12 h-12 bg-tertiary-container/40 rounded-lg flex items-center justify-center text-tertiary mb-6">
              <Zap className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-bold mb-4 text-on-surface">Troubleshooting</h4>
            <p className="text-on-surface-variant mb-4">Rapid incident response and root-cause analysis for mission-critical cloud outages.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
