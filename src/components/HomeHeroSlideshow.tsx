'use client';

import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { withBasePath } from '@/lib/assets';

interface HeroSlide {
  id: string;
  image: string;
  destination: { id: string; en: string };
  region: { id: string; en: string };
  alt: { id: string; en: string };
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'wairinding',
    image: '/images/hero-slide-wairinding.jpg',
    destination: { id: 'Bukit Wairinding', en: 'Wairinding Savanna Hills' },
    region: { id: 'Sumba Timur', en: 'East Sumba' },
    alt: {
      id: 'Wisatawan berjalan di puncak perbukitan savana Bukit Wairinding Sumba Timur',
      en: 'Traveler walking along the golden savanna ridge of Wairinding Hills, East Sumba',
    },
  },
  {
    id: 'tanggedu',
    image: '/images/hero-slide-tanggedu.jpg',
    destination: { id: 'Air Terjun Tanggedu', en: 'Tanggedu Waterfall Canyon' },
    region: { id: 'Sumba Timur', en: 'East Sumba' },
    alt: {
      id: 'Traveler menikmati kolam biru toska di Air Terjun Tanggedu Sumba Timur',
      en: 'Traveler admiring turquoise limestone canyon pools at Tanggedu Waterfall, East Sumba',
    },
  },
  {
    id: 'walakiri',
    image: '/images/hero-slide-walakiri.jpg',
    destination: { id: 'Pantai Walakiri', en: 'Walakiri Sunset Beach' },
    region: { id: 'Sumba Timur', en: 'East Sumba' },
    alt: {
      id: 'Wisatawan berjalan di tepi siluet bakau menari saat senja di Pantai Walakiri Sumba Timur',
      en: 'Traveler walking beside dancing mangroves at twilight on Walakiri Beach, East Sumba',
    },
  },
  {
    id: 'weekuri',
    image: '/images/hero-slide-weekuri.jpg',
    destination: { id: 'Danau Weekuri', en: 'Weekuri Saltwater Lagoon' },
    region: { id: 'Sumba Barat Daya', en: 'Southwest Sumba' },
    alt: {
      id: 'Traveler di jembatan kayu menatap air pirus jernih Danau Weekuri Sumba Barat Daya',
      en: 'Traveler on the wooden deck overlooking crystal turquoise Weekuri Lagoon, Southwest Sumba',
    },
  },
  {
    id: 'ratenggaro',
    image: '/images/hero-slide-ratenggaro.jpg',
    destination: { id: 'Kampung Adat Ratenggaro', en: 'Ratenggaro Megalithic Village' },
    region: { id: 'Sumba Barat Daya', en: 'Southwest Sumba' },
    alt: {
      id: 'Traveler mengenakan selendang tenun ikat di Kampung Adat Ratenggaro Sumba Barat Daya',
      en: 'Traveler wearing traditional Sumba ikat shawl at Ratenggaro Village, Southwest Sumba',
    },
  },
];

export function HomeHeroSlideshow() {
  const { lang } = useApp();
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [paused]);

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      aria-label={lang === 'id' ? 'Galeri Destinasi Unggulan Sumba' : 'Featured Sumba Destinations Slideshow'}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="relative h-[320px] w-full overflow-hidden bg-slate-900 sm:h-[410px] lg:h-[470px] xl:h-[510px]"
    >
      {/* Slides */}
      {HERO_SLIDES.map((slide, idx) => {
        const isActive = idx === activeIndex;
        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              isActive ? 'z-10 opacity-100' : 'z-0 pointer-events-none opacity-0'
            }`}
          >
            <img
              src={withBasePath(slide.image)}
              alt={slide.alt[lang]}
              loading={idx === 0 ? 'eager' : 'lazy'}
              className="h-full w-full object-cover object-center"
            />
            {/* Subtle bottom vignette so pagination dots & destination badge always read clearly */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-slate-950/15"
            />
          </div>
        );
      })}

      {/* Subtle Destination & Region Badge (Bottom-Left) */}
      <div className="pointer-events-none absolute bottom-12 left-4 z-20 sm:bottom-8 sm:left-8 lg:left-12">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-slate-950/55 px-4 py-2 text-white shadow-lg backdrop-blur-md">
          <MapPin className="h-4 w-4 shrink-0 text-[#F97316]" />
          <div className="flex flex-wrap items-baseline gap-x-2">
            <span className="font-serif text-sm font-bold tracking-wide sm:text-base">
              {HERO_SLIDES[activeIndex].destination[lang]}
            </span>
            <span className="text-[11px] font-medium text-sky-200 sm:text-xs">
              • {HERO_SLIDES[activeIndex].region[lang]}
            </span>
          </div>
        </div>
      </div>

      {/* Left / Right Arrow Controls */}
      <button
        type="button"
        onClick={goPrev}
        aria-label={lang === 'id' ? 'Slide sebelumnya' : 'Previous slide'}
        className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-slate-950/40 text-white backdrop-blur-sm transition hover:bg-[#0288D1]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:left-6 sm:h-12 sm:w-12"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>

      <button
        type="button"
        onClick={goNext}
        aria-label={lang === 'id' ? 'Slide berikutnya' : 'Next slide'}
        className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-slate-950/40 text-white backdrop-blur-sm transition hover:bg-[#0288D1]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:right-6 sm:h-12 sm:w-12"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* Bottom Center Pagination Dots */}
      <div
        role="tablist"
        aria-label={lang === 'id' ? 'Pilih slide destinasi' : 'Select destination slide'}
        className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full bg-slate-950/40 px-3 py-1.5 backdrop-blur-sm"
      >
        {HERO_SLIDES.map((slide, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={active}
              aria-label={`${slide.destination[lang]} (${idx + 1}/${HERO_SLIDES.length})`}
              onClick={() => setActiveIndex(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                active
                  ? 'w-7 bg-[#F97316] shadow-sm'
                  : 'w-2.5 bg-white/65 hover:bg-white'
              }`}
            />
          );
        })}
      </div>
    </section>
  );
}
