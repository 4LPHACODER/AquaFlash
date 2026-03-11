import React, { Children } from 'react';
import { motion } from 'framer-motion';
import { ClockIcon, ShieldIcon, HeartIcon, ZapIcon } from 'lucide-react';
const benefits = [
{
  title: 'Saves Your Time',
  icon: ClockIcon,
  description:
  'No more manual watering routines. AquaFlash automates your plant care schedule.',
  color: 'text-cyan-accent'
},
{
  title: 'Prevents Over & Under-Watering',
  icon: ShieldIcon,
  description:
  'Smart moisture sensors deliver the right amount of water every time.',
  color: 'text-green-accent'
},
{
  title: 'Keeps Plants Healthy',
  icon: HeartIcon,
  description:
  'Consistent, optimized watering helps your plants grow stronger and greener.',
  color: 'text-cyan-accent'
},
{
  title: 'Smart & Convenient',
  icon: ZapIcon,
  description:
  'Simple setup, intelligent operation. Modern gardening for modern lifestyles.',
  color: 'text-green-accent'
}];

const containerVariants = {
  hidden: {
    opacity: 0
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};
const itemVariants = {
  hidden: {
    opacity: 0,
    y: 30
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut'
    }
  }
};
export function BenefitsSection() {
  return (
    <section className="py-24 relative bg-deep-navy">
      <div className="container mx-auto px-4">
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
            <span className="gradient-text">Why AquaFlash?</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Smart technology meets effortless gardening
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            margin: '-100px'
          }}>

          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="glass rounded-2xl p-8 hover:bg-navy-light/60 transition-colors duration-300 group">

                <div className="flex items-start gap-6">
                  <div
                    className={`p-4 rounded-xl bg-navy-light shrink-0 group-hover:glow-cyan transition-shadow duration-300`}>

                    <Icon className={`w-8 h-8 ${benefit.color}`} />
                  </div>
                  <div>
                    <h3 className="font-heading text-xl font-bold text-white mb-3">
                      {benefit.title}
                    </h3>
                    <p className="text-gray-400 leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </motion.div>);

          })}
        </motion.div>
      </div>
    </section>);

}