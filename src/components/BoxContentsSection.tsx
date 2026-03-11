import React, { Children } from 'react';
import { motion } from 'framer-motion';
import {
  CpuIcon,
  DropletIcon,
  ActivityIcon,
  GitBranchIcon,
  BookOpenIcon } from
'lucide-react';
const contents = [
{
  name: 'AquaFlash Device',
  icon: CpuIcon,
  description:
  'The smart controller hub that manages your entire watering system.'
},
{
  name: 'Water Pump',
  icon: DropletIcon,
  description: 'Quiet, efficient pump that delivers water with precision.'
},
{
  name: 'Moisture Sensor',
  icon: ActivityIcon,
  description:
  'Detects soil moisture levels in real-time for smart watering decisions.'
},
{
  name: 'Tubing & Connectors',
  icon: GitBranchIcon,
  description:
  'Flexible tubing and connectors for easy routing to your plants.'
},
{
  name: 'Setup Guide',
  icon: BookOpenIcon,
  description:
  'Step-by-step instructions to get your AquaFlash running in minutes.'
}];

const containerVariants = {
  hidden: {
    opacity: 0
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};
const itemVariants = {
  hidden: {
    opacity: 0,
    y: 20
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5
    }
  }
};
export function BoxContentsSection() {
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
            <span className="gradient-text">What's in the Box</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Everything included to start your smart gardening journey.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            margin: '-50px'
          }}>

          {contents.map((item, index) => {
            const Icon = item.icon;
            // Make the last item span 2 columns on tablet, or center it
            const isLastOdd =
            index === contents.length - 1 && contents.length % 2 !== 0;
            const isLastInGrid3 =
            index === contents.length - 1 && contents.length % 3 !== 0;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`glass rounded-2xl p-6 flex flex-col items-center text-center hover:bg-navy-light/50 transition-colors ${isLastOdd ? 'md:col-span-2 lg:col-span-1' : ''} ${isLastInGrid3 ? 'lg:col-start-2' : ''}`}>

                <div className="w-16 h-16 rounded-full bg-navy-light border border-cyan-accent/20 flex items-center justify-center mb-6">
                  <Icon className="w-8 h-8 text-cyan-accent" />
                </div>
                <h3 className="font-heading text-xl font-bold text-white mb-3">
                  {item.name}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>);

          })}
        </motion.div>
      </div>
    </section>);

}