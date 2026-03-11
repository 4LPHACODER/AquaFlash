import React, { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  DropletIcon,
  ActivityIcon,
  ClockIcon,
  HomeIcon,
  ChevronLeftIcon,
  ChevronRightIcon } from
'lucide-react';
const slides = [
{
  title: 'Automatic Plant Watering',
  icon: DropletIcon,
  description:
  'Set it and forget it. AquaFlash delivers precise water amounts to each plant on a smart schedule.',
  color: 'text-cyan-accent'
},
{
  title: 'Smart Moisture Monitoring',
  icon: ActivityIcon,
  description:
  'Real-time soil moisture sensing ensures your plants get water exactly when they need it.',
  color: 'text-green-accent'
},
{
  title: 'Convenient & Time-Saving',
  icon: ClockIcon,
  description:
  'Spend less time worrying about your garden. AquaFlash handles the daily care automatically.',
  color: 'text-cyan-accent'
},
{
  title: 'Ideal for Home Gardens',
  icon: HomeIcon,
  description:
  'Perfect for indoor plants, balcony gardens, and small outdoor setups. Smart gardening made simple.',
  color: 'text-green-accent'
}];

export function CarouselSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const nextSlide = useCallback(() => {
    setActiveIndex((current) => (current + 1) % slides.length);
  }, []);
  const prevSlide = useCallback(() => {
    setActiveIndex((current) => (current - 1 + slides.length) % slides.length);
  }, []);
  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [nextSlide, isHovered]);
  return (
    <section className="py-24 relative overflow-hidden bg-navy">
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
            <span className="gradient-text">Smart Features</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Discover how AquaFlash transforms your plant care routine.
          </p>
        </motion.div>

        <div
          className="relative max-w-5xl mx-auto"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}>

          {/* Carousel Track */}
          <div className="overflow-hidden px-4 md:px-12 py-8">
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{
                transform: `translateX(-${activeIndex * 100}%)`
              }}>

              {slides.map((slide, index) => {
                const Icon = slide.icon;
                const isActive = index === activeIndex;
                return (
                  <div key={index} className="w-full shrink-0 px-2 md:px-4">
                    <div
                      className={`glass-strong rounded-3xl p-8 md:p-12 h-full flex flex-col items-center text-center transition-all duration-700 ${isActive ? 'opacity-100 scale-100' : 'opacity-40 scale-90'}`}>

                      <div
                        className={`p-6 rounded-full bg-navy-light mb-8 relative ${isActive ? 'glow-cyan' : ''}`}>

                        <Icon className={`w-16 h-16 ${slide.color}`} />
                        {isActive &&
                        <div className="absolute inset-0 rounded-full border border-cyan-accent/50 animate-ping opacity-20" />
                        }
                      </div>

                      <h3 className="font-heading text-2xl md:text-3xl font-bold text-white mb-6">
                        {slide.title}
                      </h3>

                      <p className="text-gray-300 text-lg md:text-xl leading-relaxed max-w-2xl">
                        {slide.description}
                      </p>
                    </div>
                  </div>);

              })}
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full glass flex items-center justify-center text-white hover:bg-cyan-accent/20 hover:text-cyan-accent transition-colors z-10"
            aria-label="Previous slide">

            <ChevronLeftIcon className="w-6 h-6" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full glass flex items-center justify-center text-white hover:bg-cyan-accent/20 hover:text-cyan-accent transition-colors z-10"
            aria-label="Next slide">

            <ChevronRightIcon className="w-6 h-6" />
          </button>

          {/* Dots */}
          <div className="flex justify-center gap-3 mt-8">
            {slides.map((_, index) =>
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${index === activeIndex ? 'bg-cyan-accent w-8 glow-cyan' : 'bg-gray-600 hover:bg-gray-400'}`}
              aria-label={`Go to slide ${index + 1}`} />

            )}
          </div>
        </div>
      </div>
    </section>);

}