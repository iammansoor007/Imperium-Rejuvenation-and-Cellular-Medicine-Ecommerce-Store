"use client";

import HeroSlider from '../app/components/heroslider';
import HealthSection from '../app/components/HealthSection';
import Model from '../app/components/Model';
import Darkmodel from '../app/components/Darkmodel';
import SuccessStories from '../app/components/SuccessStories';
import { Weight } from 'lucide-react';
import WeightLossPlanner from './components/WeightLoss';
import Model3 from '../app/components/Model3';
import Cta from '../app/components/Cta';
import CategorySlider from './components/CategorySlider';
import TrustSection from './components/TrustSection';
import Ffaq from './components/Ffaq';
import WhyImperium from './components/Whychooseus';

export default function Home() {
  return (
    <main className='suppressHydrationWarning'>
      <HeroSlider />
      <HealthSection />
      <CategorySlider />
      <Model />
      <TrustSection />
      <SuccessStories />
      <Darkmodel />
      <WeightLossPlanner />
      <WhyImperium />
      <Model3 />
      <CategorySlider />
      <Ffaq />
      <Cta />
    </main>
  );
}