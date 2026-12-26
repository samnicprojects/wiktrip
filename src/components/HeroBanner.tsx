import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { SafeImage } from './SafeImage';
import { PageView } from '../types';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Compass,
  Flame,
  Mountain,
  Sparkles,
  MessageCircle
} from 'lucide-react';

export interface HeroSlide {
  id: string;
  tabLabel: string;
  badge: string;
  title: string;
  highlight: string;
  subtitle: string;
  src: string;
  alt: string;
  highlights: string[];
  primaryBtnText: string;
  primaryTarget: PageView;
  secondaryBtnText: string;
  secondaryAction: 'whatsapp' | PageView;
  waMessage?: string;
}

export const HeroBanner: React.FC = () => {
  const { setCurrentPage } = useApp();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isSliderPaused, setIsSliderPaused] = useState(false);

  const navigateTo = (page: PageView) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openWhatsApp = (message: string) => {
    window.open(`https://wa.me/919711720218?text=${encodeURIComponent(message)}`, '_blank');
  };

  const slides: HeroSlide[] = [
    {
      id: 'hero-adventure-setup',
      tabLabel: 'Adventure Setup',
      badge: 'Destination Engineering & Setup',
      title: 'Build Your Own',
      highlight: 'Adventure Park',
      subtitle:
        'Transform your resort, land, or tourism destination with engineered ziplines, glass skywalks, bungee towers, high ropes courses, climbing walls & go-kart circuits.',
      src: '/images/banners/adventure-setup-hero.jpg',
      alt: 'Wiktrip Adventure Setup - Glass Skywalk, Zipline, Climbing Tower, High Ropes & Go-Kart Track',
      highlights: [
        'Zipline & Skywalk',
        'Bungee & High Ropes',
        'Go-Kart Circuits',
        'EN / ASTM Certified'
      ],
      primaryBtnText: 'Explore Adventure Setup',
      primaryTarget: 'adventure',
      secondaryBtnText: 'Request Feasibility Quote',
      secondaryAction: 'whatsapp',
      waMessage:
        'Hi Wiktrip Adventure Setup Desk! I want to build adventure attractions at my property. Please share setup options and site feasibility details.'
    },
    {
      id: 'hero-main-services',
      tabLabel: 'Tours & Stays',
      badge: 'All-In-One Travel & Expedition Platform',
      title: 'Explore More.',
      highlight: 'Experience More.',
      subtitle:
        'Curated Himalayan & coastal tour packages, verified mountain chalets & glamping stays, 4x4 cab charters, and wilderness expeditions customized around your journey.',
      src: '/images/banners/wiktrip-services-hero.jpg',
      alt: 'Wiktrip Travel Services - Mountain Chalets, Luxury Glamping Domes, 4x4 SUVs & Alpine Treks',
      highlights: ['Tour Packages', 'Hotels & Glamping', '4x4 Cab Fleet', 'Gear Store'],
      primaryBtnText: 'Explore Tour Packages',
      primaryTarget: 'tours',
      secondaryBtnText: 'Plan Custom Trip',
      secondaryAction: 'whatsapp',
      waMessage:
        'Hi Wiktrip! I would like to plan a customized trip (tours, stays, or cab rentals). Please share available itineraries and options.'
    },
    {
      id: 'hero-trekking-expeditions',
      tabLabel: 'Treks & Gear',
      badge: 'High-Altitude Trails & Basecamps',
      title: 'Summit Trails &',
      highlight: 'Alpine Camping',
      subtitle:
        'Safety-certified Himalayan pass crossovers, winter snow summit climbs, wild glamping basecamps, and technical expedition equipment from Wiktrip Store.',
      src: '/images/banners/hero_alpine_trek.jpg',
      alt: 'Wiktrip Himalayan Trekking and High-Altitude Expeditions',
      highlights: ['Hampta Pass', 'Kedarkantha Snow Trek', 'Triund Ridge', 'Certified Leaders'],
      primaryBtnText: 'Discover Treks & Camps',
      primaryTarget: 'trekking',
      secondaryBtnText: 'Shop Outdoor Gear',
      secondaryAction: 'store'
    }
  ];

  useEffect(() => {
    if (isSliderPaused || slides.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [isSliderPaused, slides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  const slide = slides[currentSlide];

  const getTabIcon = (index: number) => {
    if (index === 0) return Flame;
    if (index === 1) return Compass;
    return Mountain;
  };

  return (
    <section
      onMouseEnter={() => setIsSliderPaused(true)}
      onMouseLeave={() => setIsSliderPaused(false)}
      className="relative w-full bg-[#0B0D0C] text-white overflow-hidden select-none"
    >
      {/* Full-Width Panoramic Hero Container */}
      <div className="relative w-full min-h-[540px] sm:min-h-[600px] lg:min-h-[650px] flex flex-col justify-between">
        {/* Full-Bleed Background Image Layer (isolated absolute wrapper so SafeImage fills 100%) */}
        <div className="absolute inset-0 z-0">
          <SafeImage
            key={slide.id}
            src={slide.src}
            alt={slide.alt}
            className="w-full h-full object-cover object-center"
          />
          {/* Balanced editorial gradient: keeps landscape bright & vivid on right while ensuring crisp text readability on left */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0D0C]/85 via-[#0B0D0C]/45 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D0C]/85 via-transparent to-black/20" />
        </div>

        {/* Main Content Area */}
        <div className="relative z-10 flex-1 flex items-center w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-14 pb-24 sm:pt-16 sm:pb-24">
          <div className="max-w-xl lg:max-w-2xl space-y-5">
            {/* Eyebrow Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/45 border border-white/25 backdrop-blur-md text-[11px] sm:text-xs font-bold uppercase tracking-wider text-amber-300 shadow-lg">
              <Sparkles className="w-3.5 h-3.5 text-[#F97316]" />
              <span>{slide.badge}</span>
            </div>

            {/* Headline */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-black tracking-tight leading-[1.06] text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.6)]">
              {slide.title} <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F97316] via-[#FB923C] to-[#FACC15]">
                {slide.highlight}
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-base lg:text-lg text-neutral-100 leading-relaxed max-w-xl drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]">
              {slide.subtitle}
            </p>

            {/* Quick Feature Pills */}
            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              {slide.highlights.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 rounded-full bg-white/12 border border-white/20 backdrop-blur-md text-[11px] sm:text-xs font-semibold text-white shadow-sm"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => navigateTo(slide.primaryTarget)}
                className="px-6 sm:px-7 py-3.5 rounded-full bg-gradient-to-r from-[#F97316] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] text-white text-xs sm:text-sm font-black uppercase tracking-wide inline-flex items-center gap-2.5 shadow-[0_10px_28px_rgba(249,115,22,0.45)] hover:scale-[1.03] active:scale-95 transition-all cursor-pointer"
              >
                <span>{slide.primaryBtnText}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {slide.secondaryAction === 'whatsapp' ? (
                <button
                  type="button"
                  onClick={() => openWhatsApp(slide.waMessage || 'Hi Wiktrip! I would like to enquire.')}
                  className="px-5 sm:px-6 py-3.5 rounded-full bg-black/50 hover:bg-[#25D366] text-white border border-white/30 hover:border-[#25D366] backdrop-blur-md text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-all cursor-pointer shadow-lg"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{slide.secondaryBtnText}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => navigateTo(slide.secondaryAction as PageView)}
                  className="px-5 sm:px-6 py-3.5 rounded-full bg-black/50 hover:bg-white/20 text-white border border-white/30 backdrop-blur-md text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-all cursor-pointer shadow-lg"
                >
                  <span>{slide.secondaryBtnText}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Floating Slide Dock at Bottom-Left / Center (cleanly separated from bottom-right Chat widget) */}
        <div className="relative z-20 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pb-6 sm:pb-8">
          <div className="inline-flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-[#0B0D0C]/70 border border-white/15 backdrop-blur-xl shadow-2xl">
            {slides.map((s, idx) => {
              const IconComp = getTabIcon(idx);
              const isActive = idx === currentSlide;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setCurrentSlide(idx)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-[11px] sm:text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#F97316] text-white shadow-md'
                      : 'text-neutral-200 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <IconComp className="w-3.5 h-3.5 shrink-0" />
                  <span>{s.tabLabel}</span>
                </button>
              );
            })}

            <div className="hidden sm:flex items-center gap-1 pl-2 ml-1 border-l border-white/15">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous slide"
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-[#F97316] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next slide"
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-[#F97316] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
