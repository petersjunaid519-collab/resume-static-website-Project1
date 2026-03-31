import { Rocket, ShieldCheck, CircleDollarSign, ShieldAlert, Headset } from 'lucide-react';

export default function BusinessValue() {
  return (
    <section className="py-24 bg-surface relative overflow-hidden">
      <div className="absolute -right-20 top-0 w-80 h-80 bg-primary/5 rounded-full blur-[100px]"></div>
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-sm font-label uppercase tracking-[0.2em] text-tertiary mb-2">Business ROI</h2>
          <h3 className="text-4xl font-headline font-bold text-on-surface">What I Can Do For Your Business</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          <div className="bg-surface-container p-8 rounded-xl text-center flex flex-col items-center border border-outline-variant/5 hover:bg-surface-container-high transition-colors">
            <Rocket className="w-10 h-10 text-tertiary mb-6" />
            <h5 className="text-lg font-bold text-on-surface mb-2">Deploying Infrastructure</h5>
            <p className="text-sm text-on-surface-variant">Rapid provisioning of cloud resources with IaC.</p>
          </div>
          <div className="bg-surface-container p-8 rounded-xl text-center flex flex-col items-center border border-outline-variant/5 hover:bg-surface-container-high transition-colors">
            <ShieldCheck className="w-10 h-10 text-tertiary mb-6" />
            <h5 className="text-lg font-bold text-on-surface mb-2">High Reliability</h5>
            <p className="text-sm text-on-surface-variant">Fault-tolerant designs with 99.9% uptime targets.</p>
          </div>
          <div className="bg-surface-container p-8 rounded-xl text-center flex flex-col items-center border border-outline-variant/5 hover:bg-surface-container-high transition-colors">
            <CircleDollarSign className="w-10 h-10 text-tertiary mb-6" />
            <h5 className="text-lg font-bold text-on-surface mb-2">Cost Optimization</h5>
            <p className="text-sm text-on-surface-variant">Rightsizing instances and leveraging spot pools.</p>
          </div>
          <div className="bg-surface-container p-8 rounded-xl text-center flex flex-col items-center border border-outline-variant/5 hover:bg-surface-container-high transition-colors">
            <ShieldAlert className="w-10 h-10 text-tertiary mb-6" />
            <h5 className="text-lg font-bold text-on-surface mb-2">Security First</h5>
            <p className="text-sm text-on-surface-variant">Hardened network layers and encrypted storage.</p>
          </div>
          <div className="bg-surface-container p-8 rounded-xl text-center flex flex-col items-center border border-outline-variant/5 hover:bg-surface-container-high transition-colors">
            <Headset className="w-10 h-10 text-tertiary mb-6" />
            <h5 className="text-lg font-bold text-on-surface mb-2">IT Support</h5>
            <p className="text-sm text-on-surface-variant">Expert consultation and legacy tech migration.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
