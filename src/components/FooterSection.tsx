import React from 'react';
import { MailIcon, LeafIcon } from 'lucide-react';
export function FooterSection() {
  return (
    <footer className="bg-navy-light pt-20 pb-10 relative overflow-hidden border-t border-cyan-accent/10">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Transform Your Garden?
          </h2>
          <p className="text-gray-400 text-lg mb-10">
            Order your AquaFlash today and give your plants the smart care they
            deserve.
          </p>

          <a
            href="mailto:michaela122307@gmail.com"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-cyan-accent/10 border border-cyan-accent text-cyan-accent font-heading font-bold text-lg hover:bg-cyan-accent hover:text-deep-navy transition-all duration-300 glow-cyan">

            <MailIcon className="w-5 h-5" />
            Order via Email
          </a>

          <div className="mt-6 text-gray-400">
            Contact us:{' '}
            <a
              href="mailto:michaela122307@gmail.com"
              className="text-cyan-accent hover:underline">

              michaela122307@gmail.com
            </a>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-gray-400">
            <LeafIcon className="w-5 h-5 text-green-accent" />
            <span className="font-heading font-bold text-white tracking-wider">
              AquaFlash
            </span>
          </div>

          <div className="text-gray-500 text-sm text-center md:text-right">
            <p>© 2026 AquaFlash. All rights reserved.</p>
            <p className="mt-1">Smart Gardening System</p>
          </div>
        </div>
      </div>
    </footer>);

}