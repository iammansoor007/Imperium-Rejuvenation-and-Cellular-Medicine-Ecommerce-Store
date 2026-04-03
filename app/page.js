"use client";

import HeroSlider from '../app/components/heroslider';
import HealthSection from '../app/components/HealthSection';
import Model from '../app/components/Model';
import Darkmodel from '../app/components/Darkmodel';
import SuccessStories from '../app/components/SuccessStories';
import { Weight } from 'lucide-react';
import WeightLossPlanner from './components/WeightLoss';

export default function Home() {
  return (
    <main>
      <HeroSlider />
      <HealthSection />
      <Model />
      <SuccessStories />
      <WeightLossPlanner />
    </main>
  );
}