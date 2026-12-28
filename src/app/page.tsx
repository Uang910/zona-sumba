'use client';

import React from 'react';
import { HomeHeroSlideshow } from '@/components/HomeHeroSlideshow';
import { HomeDreamTourSearch } from '@/components/HomeDreamTourSearch';

export default function HomePage() {
  return (
    <div className="w-full animate-fade-up">
      {/* Full-Width Sumba Destination Slideshow with Travelers */}
      <HomeHeroSlideshow />

      {/* Textured Bright Blue "Search Your Dream Tour!" Panel */}
      <HomeDreamTourSearch />
    </div>
  );
}
