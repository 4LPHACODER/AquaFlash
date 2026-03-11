import React from 'react';
import { HeroSection } from './components/HeroSection';
import { CarouselSection } from './components/CarouselSection';
import { BenefitsSection } from './components/BenefitsSection';
import { PricingSection } from './components/PricingSection';
import { BoxContentsSection } from './components/BoxContentsSection';
import { OrderFormSection } from './components/OrderFormSection';
import { FooterSection } from './components/FooterSection';
export function App() {
  return (
    <main className="min-h-screen bg-deep-navy text-white font-body selection:bg-cyan-accent/30 selection:text-cyan-accent">
      <HeroSection />
      <CarouselSection />
      <BenefitsSection />
      <PricingSection />
      <BoxContentsSection />
      <OrderFormSection />
      <FooterSection />
    </main>);

}