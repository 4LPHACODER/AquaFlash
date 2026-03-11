import React from 'react';
import { motion } from 'framer-motion';
import { DropletIcon, MailIcon } from 'lucide-react';
export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-16">
      {/* Background Elements */}
      <div className="absolute inset-0 grid-bg opacity-60 z-0" />

      {/* Floating Orbs */}
      <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-cyan-accent rounded-full blur-[100px] opacity-20 animate-float-slow z-0" />
      <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-green-accent rounded-full blur-[120px] opacity-20 animate-float z-0" />
      <div className="absolute top-1/2 left-2/3 w-20 h-20 bg-cyan-accent rounded-full blur-[80px] opacity-30 animate-float-fast z-0" />

      <div className="container mx-auto px-4 z-10 relative">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
          {/* Text Content */}
          <motion.div
            className="flex-1 text-center lg:text-left"
            initial={{
              opacity: 0,
              x: -50
            }}
            animate={{
              opacity: 1,
              x: 0
            }}
            transition={{
              duration: 0.8,
              ease: 'easeOut'
            }}>

            <motion.div
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              transition={{
                delay: 0.2,
                duration: 0.6
              }}>

              <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-black mb-4 tracking-tight">
                <span className="text-glow-cyan gradient-text">AquaFlash</span>
              </h1>
              <h2 className="font-heading text-2xl md:text-3xl text-cyan-accent/80 font-medium mb-6">
                A Smart Gardening System
              </h2>
            </motion.div>

            <motion.p
              className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
              initial={{
                opacity: 0
              }}
              animate={{
                opacity: 1
              }}
              transition={{
                delay: 0.4,
                duration: 0.6
              }}>

              Intelligent plant care that waters your garden automatically — so
              your plants thrive while you live your life.
            </motion.p>

            <motion.div
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              transition={{
                delay: 0.6,
                duration: 0.6
              }}>

              <a
                href="mailto:michaela122307@gmail.com"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-cyan-accent to-green-accent text-deep-navy font-heading font-bold text-lg hover:scale-105 transition-transform duration-300 glow-cyan-strong">

                <MailIcon className="w-5 h-5" />
                Send an Email to Order
              </a>
            </motion.div>
          </motion.div>

          {/* Product Showcase */}
          <motion.div
            className="flex-1 w-full max-w-lg lg:max-w-none flex justify-center"
            initial={{
              opacity: 0,
              scale: 0.8
            }}
            animate={{
              opacity: 1,
              scale: 1
            }}
            transition={{
              duration: 1,
              ease: 'easeOut'
            }}>

            <div className="relative w-full aspect-square max-w-[500px] animate-float">
              {/* Outer glowing ring */}
              <div className="absolute inset-4 rounded-full border border-cyan-accent/30 shadow-[0_0_50px_rgba(0,212,255,0.2)] animate-[spin_20s_linear_infinite]" />

              {/* Inner dashed ring */}
              <div className="absolute inset-12 rounded-full border-2 border-dashed border-green-accent/40 animate-[spin_15s_linear_infinite_reverse]" />

              {/* Center Device Hub */}
              <div className="absolute inset-24 rounded-full overflow-hidden z-10 shadow-[0_0_40px_rgba(0,212,255,0.3)]">
                <img
                  src="/IoT_AquaSure.jpg"
                  alt="AquaFlash Smart Gardening Device"
                  className="w-full h-full object-cover" />

              </div>

              {/* Floating elements around the hub */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-green-accent glow-green" />
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-cyan-accent glow-cyan" />
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-cyan-accent glow-cyan" />
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-green-accent glow-green" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>);

}