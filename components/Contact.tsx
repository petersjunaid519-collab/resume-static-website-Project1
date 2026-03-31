import { Mail, Share2 } from 'lucide-react';

export default function Contact() {
  return (
    <section className="py-24 bg-surface relative" id="contact">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto bg-surface-container rounded-2xl overflow-hidden shadow-2xl flex flex-col lg:flex-row border border-outline-variant/10">
          <div className="lg:w-1/2 p-12 bg-gradient-to-br from-primary-container to-surface">
            <h3 className="text-4xl font-headline font-bold text-on-surface mb-6">Let&apos;s Connect</h3>
            <p className="text-on-surface-variant text-lg mb-10 leading-relaxed">
              Interested in scaling your infrastructure or securing your cloud footprint? I&apos;m currently open to new opportunities and collaborations.
            </p>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-tertiary/20 rounded-lg flex items-center justify-center text-tertiary">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm font-label uppercase text-on-surface-variant">Email</div>
                  <div className="text-lg font-bold text-on-surface">petersjunaid519@gmail.com</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center text-primary">
                  <Share2 className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm font-label uppercase text-on-surface-variant">LinkedIn</div>
                  <a className="text-lg font-bold text-on-surface hover:text-tertiary transition-colors" href="https://www.linkedin.com/in/junaidpeters" target="_blank" rel="noopener noreferrer">www.linkedin.com/in/junaidpeters</a>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2 p-12 bg-surface">
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-label uppercase text-on-surface-variant mb-2">Your Name</label>
                <input className="w-full bg-surface-container-high border-none rounded-md px-4 py-3 text-on-surface focus:ring-2 focus:ring-tertiary transition-all" placeholder="John Doe" type="text" />
              </div>
              <div>
                <label className="block text-sm font-label uppercase text-on-surface-variant mb-2">Your Email</label>
                <input className="w-full bg-surface-container-high border-none rounded-md px-4 py-3 text-on-surface focus:ring-2 focus:ring-tertiary transition-all" placeholder="john@example.com" type="email" />
              </div>
              <div>
                <label className="block text-sm font-label uppercase text-on-surface-variant mb-2">Message</label>
                <textarea className="w-full bg-surface-container-high border-none rounded-md px-4 py-3 text-on-surface focus:ring-2 focus:ring-tertiary transition-all" placeholder="Tell me about your project..." rows={4}></textarea>
              </div>
              <button className="w-full py-4 bg-tertiary text-on-tertiary font-bold rounded-md hover:bg-tertiary-fixed-dim transition-all shadow-lg shadow-tertiary/20" type="button">
                Send Secure Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
