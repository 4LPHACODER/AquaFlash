import React from 'react';
import { motion } from 'framer-motion';
import { CheckIcon, MailIcon } from 'lucide-react';
const inclusions = [
'Smart watering system device',
'Water pump module',
'Moisture sensing unit',
'Tubing & accessories kit',
'Quick-start setup guide'];

export function PricingSection() {
  return (
    <section className="py-24 relative bg-navy overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[500px] bg-cyan-accent/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{
            opacity: 0,
            y: 20
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}>

          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Get AquaFlash</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Everything you need for a smarter garden in one complete package.
          </p>
        </motion.div>

        <motion.div
          className="max-w-lg mx-auto"
          initial={{
            opacity: 0,
            scale: 0.95
          }}
          whileInView={{
            opacity: 1,
            scale: 1
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 0.6
          }}>

          <div className="glass-strong animate-pulse-glow rounded-3xl p-8 md:p-10 relative overflow-hidden">
            {/* Top Label */}
            <div className="inline-block px-4 py-1.5 rounded-full bg-cyan-accent/10 border border-cyan-accent/30 text-cyan-accent text-sm font-bold tracking-wider mb-8 uppercase">
              AquaFlash Complete Kit
            </div>

            {/* Price */}
            <div className="mb-8">
              <div className="flex items-start">
                <span className="text-3xl font-heading text-cyan-accent mt-2">
                  ₱
                </span>
                <span className="text-6xl md:text-7xl font-heading font-black gradient-text tracking-tight">
                  2,999
                </span>
              </div>
            </div>

            {/* Mockup Area */}
            <div className="w-full h-48 rounded-2xl bg-deep-navy/50 border border-navy-light mb-8 relative flex items-center justify-center overflow-hidden group">
              <div className="absolute inset-0 grid-bg opacity-30" />

              {/* Top-down device illustration */}
              <div className="relative w-24 h-24 z-10">
                {/* Central Hub */}
                <div className="absolute inset-0 rounded-full border-2 border-cyan-accent bg-navy-light flex items-center justify-center z-20 group-hover:glow-cyan transition-shadow duration-500">
                  <div className="w-8 h-8 rounded-full bg-cyan-accent/20 border border-cyan-accent/50 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-green-accent animate-pulse" />
                  </div>
                </div>

                {/* Radiating Tubes */}
                <div className="absolute top-1/2 -right-12 w-16 h-1 bg-gradient-to-r from-cyan-accent/50 to-transparent -translate-y-1/2" />
                <div className="absolute top-1/2 -left-12 w-16 h-1 bg-gradient-to-l from-cyan-accent/50 to-transparent -translate-y-1/2" />
                <div className="absolute -top-12 left-1/2 w-1 h-16 bg-gradient-to-t from-cyan-accent/50 to-transparent -translate-x-1/2" />
                <div className="absolute -bottom-12 left-1/2 w-1 h-16 bg-gradient-to-b from-cyan-accent/50 to-transparent -translate-x-1/2" />
              </div>
            </div>

            {/* Checklist */}
            <ul className="space-y-4 mb-10">
              {inclusions.map((item, index) =>
              <li
                key={index}
                className="flex items-center gap-3 text-gray-300">

                  <div className="shrink-0 w-6 h-6 rounded-full bg-green-accent/20 flex items-center justify-center">
                    <CheckIcon className="w-4 h-4 text-green-accent" />
                  </div>
                  <span>{item}</span>
                </li>
              )}
            </ul>

            {/* CTA */}
            <a
              href="mailto:michaela122307@gmail.com"
              className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-gradient-to-r from-cyan-accent to-green-accent text-deep-navy font-heading font-bold text-lg hover:scale-[1.02] transition-transform duration-300 glow-cyan">

              <MailIcon className="w-5 h-5" />
              Order Now — Send Email
            </a>
          </div>
        </motion.div>
      </div>
    </section>);

}