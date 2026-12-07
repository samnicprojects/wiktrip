import React from 'react';
import { useApp } from '../context/AppContext';
import { SafeImage } from './SafeImage';
import {
  Tent,
  Calendar,
  MapPin,
  Music,
  Flame,
  Car,
  Zap,
  Utensils,
  Bath,
  CheckCircle2,
  Sparkles,
  PhoneCall,
  ArrowRight,
  Coffee,
  Compass,
  ShieldCheck,
  FileText
} from 'lucide-react';

interface TentPackage {
  id: string;
  name: string;
  subtitle: string;
  occupancy: string;
  price: number;
  image: string;
  badge?: string;
  description: string;
  features: string[];
  waMessage: string;
}

export const HornbillCampsiteSection: React.FC = () => {
  const { setCurrentPage } = useApp();

  const handleOpenTermsPage = () => {
    setCurrentPage('campsite-terms');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const tentPackages: TentPackage[] = [
    {
      id: 'premium-tent',
      name: 'Premium Tent',
      subtitle: 'Spacious Cabin Tent',
      occupancy: '4-Person Occupancy',
      price: 2150,
      image: '/premium_tent.jpg',
      badge: 'Best for Groups & Families',
      description:
        'Weatherproof high-clearance premium safari-style cabin tent. Pre-pitched with thick mats and sleeping bags for maximum comfort.',
      features: [
        'Pre-pitched 4-person cabin tent',
        'Weatherproof dual-layer canopy',
        'Warm sleeping bags & comfy mats',
        'Pillows & ambient tent lamp',
        'Welcome drinks & snacks included',
        'Free access to food court & music'
      ],
      waMessage:
        'Hi Wiktrip! I would like to book the Premium Tent (4-Person Occupancy at ₹2,150/day) at Wiktrip Campsite for Hornbill Festival 2026. Please share slot availability.'
    },
    {
      id: 'dome-tent',
      name: 'Dome Tent',
      subtitle: 'Alpine Weatherproof Tent',
      occupancy: '2-Person Occupancy',
      price: 1280,
      image: '/dom.jpg',
      badge: 'Most Popular for Duos',
      description:
        'Classic alpine high-elevation dome tent. Compact, warm, wind-resistant and perfect for couples or solo travelers sharing a cozy campsite vibe.',
      features: [
        'Pre-pitched 2-person dome tent',
        'Waterproof rainfly & ground sheet',
        '2 warm sleeping bags & sleeping mats',
        'Pillows & portable tent lamp',
        'Welcome drinks & snacks included',
        'Access to multiple charging points'
      ],
      waMessage:
        'Hi Wiktrip! I would like to book the Dome Tent (2-Person Occupancy at ₹1,280/day) at Wiktrip Campsite for Hornbill Festival 2026. Please share slot availability.'
    },
    {
      id: 'byot-tent',
      name: 'BYOT (Bring Your Own Tent)',
      subtitle: 'Self-Camping Pitch',
      occupancy: 'Self-Camping Option',
      price: 1000,
      image: '/images/events/pitch-tent.jpg',
      badge: 'Adventurer Choice',
      description:
        'Pitch your own tent on curated, leveled and secured campsite grounds. Complete access to all festival amenities, bathrooms, food court, and campfire.',
      features: [
        'Designated clean campsite ground pitch',
        'Round-the-clock campsite security',
        'Access to clean toilets & running water',
        'Access to evening campfire & music night',
        'Device charging stations access',
        'Food court & cabs on demand'
      ],
      waMessage:
        'Hi Wiktrip! I would like to book a BYOT Self-Camping Pitch (₹1,000/day) at Wiktrip Campsite for Hornbill Festival 2026. Please share slot availability.'
    }
  ];

  const includedItems = [
    {
      icon: '🏮',
      title: 'Tent Lamp',
      desc: 'Ambient LED lantern provided in every tent for night illumination'
    },
    {
      icon: '🛏️',
      title: 'Pillows',
      desc: 'Freshly sanitized, clean pillows for deep mountain sleep'
    },
    {
      icon: '🟨',
      title: 'Sleeping Mats',
      desc: 'High-density insulated foam mats keeping ground cold away'
    },
    {
      icon: '🛌',
      title: 'Sleeping Bags',
      desc: 'Himalayan-grade winter sleeping bags rated for cold Kohima nights'
    },
    {
      icon: '☕',
      title: 'Welcome Drinks & Snacks',
      desc: 'Hot tea, coffee and traditional welcome treats upon arrival'
    }
  ];

  const campsiteAmenities = [
    {
      icon: Music,
      title: 'Music Nights',
      desc: 'Acoustic jam sessions, tribal folk vibes & after-hours music'
    },
    {
      icon: Flame,
      title: 'Campfire',
      desc: 'Nightly bonfire gathering (₹70/person up to 4 hours · T&C apply)'
    },
    {
      icon: Car,
      title: 'Parking Space',
      desc: 'Dedicated on-site parking for two-wheelers and four-wheelers'
    },
    {
      icon: Zap,
      title: 'Multiple Charging Points',
      desc: 'Multi-plug charging hubs for cameras, phones & powerbanks'
    },
    {
      icon: Utensils,
      title: 'Our Own Food Court',
      desc: 'Delicious hot meals, local Naga delicacies & continental staples'
    },
    {
      icon: Compass,
      title: 'Cabs on Demand',
      desc: 'Festival shuttles, Kohima airport/railway transfers & sightseeing'
    },
    {
      icon: Bath,
      title: 'Clean Toilets & Bathrooms',
      desc: 'Hygienic Western/Indian toilets with running water facilities'
    },
    {
      icon: ShieldCheck,
      title: 'First Aid & Security',
      desc: '24/7 on-ground volunteers, basic medical kits & perimeter safety'
    }
  ];

  const openWhatsApp = (customMessage?: string) => {
    const defaultMsg =
      'Hi Wiktrip! I am interested in booking a stay / tent at Wiktrip Campsite for Hornbill Music Festival 2026. Please share available slots and pricing.';
    const encoded = encodeURIComponent(customMessage || defaultMsg);
    window.open(`https://wa.me/919711720218?text=${encoded}`, '_blank');
  };

  return (
    <section className="relative py-16 sm:py-24 bg-[#0A0D0B] text-white border-b border-white/10 overflow-hidden">
      {/* Background Ambience Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#F97316]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#556B2F]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* =========================================================================
            SECTION HEADER
            ========================================================================= */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#F97316]/20 to-[#556B2F]/20 border border-[#F97316]/40 text-xs font-bold uppercase tracking-wider text-[#F97316] mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '4s' }} />
            <span>Official Festival Stay Partner · Kisama, Kohima</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
            Your Base Camp for the{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F97316] via-[#FB923C] to-[#FACC15]">
              Hornbill Festival 2026
            </span>
          </h2>

          <p className="text-sm sm:text-base text-neutral-300 mt-3.5 leading-relaxed max-w-2xl mx-auto">
            Stay just <span className="font-bold text-white underline decoration-[#F97316] decoration-2">1.2 km from the festival grounds</span> at
            Kisama Heritage Village. Pre-pitched luxury tents, dome stays, BYOT camping, campfires, music nights & hot food.
          </p>

          {/* Key Quick Highlights Bar */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 mt-6 text-xs text-neutral-300">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 font-medium">
              <Calendar className="w-3.5 h-3.5 text-[#F97316]" />
              <span>1 – 12 December 2026</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 font-medium">
              <MapPin className="w-3.5 h-3.5 text-[#25D366]" />
              <span>Kisama Heritage Village, Kohima</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-300 font-semibold">
              <Coffee className="w-3.5 h-3.5" />
              <span>Welcome Drinks & Snacks Included</span>
            </span>
          </div>
        </div>

        {/* =========================================================================
            3 CAMPSITE TENT PACKAGES (CARDS)
            ========================================================================= */}
        <div className="mb-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <div>
              <span className="text-xs uppercase font-bold tracking-widest text-[#F97316]">
                Choose Your Accommodation
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-black text-white mt-1">
                Hornbill Campsite Tent Options
              </h3>
            </div>
            <p className="text-xs text-neutral-400 max-w-md">
              All tent bookings include sleeping accessories, clean washroom access, charging hub usage, and evening campfire gathering.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {tentPackages.map((pkg) => (
              <div
                key={pkg.id}
                className="group relative bg-[#131714] border border-white/10 hover:border-[#F97316]/60 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-orange-500/10 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Image & Badge */}
                <div>
                  <div className="relative h-52 sm:h-56 w-full overflow-hidden bg-neutral-900">
                    <SafeImage
                      src={pkg.image}
                      alt={pkg.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#131714] via-transparent to-black/30" />

                    {pkg.badge && (
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wide uppercase bg-[#F97316] text-white shadow-md">
                        {pkg.badge}
                      </span>
                    )}

                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white text-xs">
                      <span className="bg-black/70 px-2.5 py-1 rounded-md backdrop-blur-md font-semibold text-neutral-200">
                        {pkg.occupancy}
                      </span>
                      <span className="text-[11px] font-bold text-amber-300 bg-black/60 px-2 py-0.5 rounded">
                        1.2 km from Fest
                      </span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="font-display text-xl font-bold text-white group-hover:text-[#F97316] transition-colors">
                          {pkg.name}
                        </h4>
                        <p className="text-xs text-neutral-400 mt-0.5">{pkg.subtitle}</p>
                      </div>
                    </div>

                    {/* Price Block */}
                    <div className="mt-4 p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] uppercase font-bold text-neutral-400 block tracking-wider">
                          Festival Tariff
                        </span>
                        <div className="flex items-baseline gap-1 mt-0.5">
                          <span className="font-display text-2xl font-black text-white">
                            ₹{pkg.price.toLocaleString('en-IN')}
                          </span>
                          <span className="text-xs text-neutral-400 font-medium">/ tent / day</span>
                        </div>
                      </div>
                      <span className="text-[10px] font-bold text-[#25D366] bg-[#25D366]/10 border border-[#25D366]/30 px-2 py-1 rounded-full">
                        Limited Slots
                      </span>
                    </div>

                    <p className="text-xs text-neutral-300 mt-4 leading-relaxed line-clamp-2">
                      {pkg.description}
                    </p>

                    {/* Feature Checkmarks */}
                    <div className="mt-5 space-y-2 border-t border-white/10 pt-4">
                      {pkg.features.map((feat, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-neutral-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#25D366] shrink-0" />
                          <span className="truncate">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card CTA */}
                <div className="p-6 pt-0">
                  <button
                    onClick={() => openWhatsApp(pkg.waMessage)}
                    className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#F97316] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-md shadow-orange-500/20 active:scale-95 cursor-pointer"
                  >
                    <span>Book {pkg.name}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* =========================================================================
            INCLUDED IN YOUR TENT & CAMPSITE AMENITIES
            ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          {/* Left: What's Included (5 cols) */}
          <div className="lg:col-span-5 bg-[#131714] border border-white/10 rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F97316] mb-2">
                <Tent className="w-4 h-4" />
                <span>Comfort & Hospitality</span>
              </div>
              <h3 className="font-display text-2xl font-black text-white">
                Included In Your Tent
              </h3>
              <p className="text-xs text-neutral-400 mt-1.5 leading-relaxed">
                Everything you need for warm, sound mountain sleep in Kohima winter conditions:
              </p>

              <div className="mt-6 space-y-4">
                {includedItems.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3.5 p-3 rounded-2xl bg-white/5 border border-white/5">
                    <span className="text-2xl leading-none select-none">{item.icon}</span>
                    <div>
                      <h4 className="text-sm font-bold text-white">{item.title}</h4>
                      <p className="text-xs text-neutral-400 mt-0.5 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 text-xs text-neutral-400 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#25D366]" />
              <span>Cleaned, disinfected & prepared before every check-in.</span>
            </div>
          </div>

          {/* Right: Campsite Amenities Grid (7 cols) */}
          <div className="lg:col-span-7 bg-[#131714] border border-white/10 rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#25D366] mb-2">
                <Compass className="w-4 h-4" />
                <span>Campground Infrastructure</span>
              </div>
              <h3 className="font-display text-2xl font-black text-white">
                Campsite Amenities
              </h3>
              <p className="text-xs text-neutral-400 mt-1.5 leading-relaxed">
                Designed to make your 10 days of Hornbill Festival memorable, safe, and stress-free:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                {campsiteAmenities.map((amenity, idx) => {
                  const IconComp = amenity.icon;
                  return (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/15 transition-all group"
                    >
                      <div className="w-9 h-9 rounded-xl bg-[#556B2F]/20 text-[#25D366] flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                        <IconComp className="w-4 h-4" />
                      </div>
                      <h4 className="text-sm font-bold text-white">{amenity.title}</h4>
                      <p className="text-xs text-neutral-400 mt-1 leading-relaxed">{amenity.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Nagaland exploration banner strip */}
            <div className="mt-6 pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-neutral-300">
              <div className="flex items-center gap-2">
                <span className="text-base">🚗</span>
                <span>Sightseeing, Dzukou Valley trek & local guide support arranged on request.</span>
              </div>
              <span className="font-bold text-[#F97316]">Cabs Available on Demand</span>
            </div>
          </div>
        </div>

        {/* =========================================================================
            CAMPSITE TERMS & CONDITIONS REDIRECT BUTTON
            ========================================================================= */}
        <div className="mb-10 rounded-2xl p-5 sm:p-6 bg-[#131714] border border-amber-400/25 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5 text-left">
            <div className="w-10 h-10 rounded-xl bg-amber-400/15 border border-amber-400/30 text-amber-300 flex items-center justify-center shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display text-base sm:text-lg font-black text-white">
                Campsite Terms &amp; Conditions
              </h3>
              <p className="text-xs text-neutral-400 mt-0.5">
                50% advance payment, non-refundable policy, ILP requirement, campfire &amp; pickup rules.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleOpenTermsPage}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#0B0D0C] font-black text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition-all shadow-md active:scale-95 cursor-pointer shrink-0"
          >
            <FileText className="w-4 h-4" />
            <span>View Terms &amp; Conditions</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* =========================================================================
            BOTTOM CALLOUT & DIRECT WHATSAPP ACTION
            ========================================================================= */}
        <div className="rounded-3xl p-6 sm:p-10 bg-gradient-to-r from-[#1E251F] via-[#161D18] to-[#121613] border border-[#556B2F]/30 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="max-w-xl">
            <span className="text-xs uppercase font-bold tracking-widest text-[#25D366]">
              Slots Filling Rapidly For December 2026
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-black text-white mt-1">
              Reserve Your Hornbill Campsite Today
            </h3>
            <p className="text-xs sm:text-sm text-neutral-300 mt-2 leading-relaxed">
              Kisama grounds fill up months in advance. Chat directly with our campsite team on WhatsApp for group discounts, custom dates, and instant confirmation.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3.5 w-full md:w-auto shrink-0">
            <button
              onClick={() => openWhatsApp()}
              className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1ebd5a] text-white font-bold text-sm flex items-center justify-center gap-2.5 transition-all shadow-lg shadow-emerald-500/20 active:scale-95 cursor-pointer"
            >
              <span className="text-lg">💬</span>
              <span>Book on WhatsApp</span>
            </button>

            <a
              href="tel:+919711720218"
              className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-sm flex items-center justify-center gap-2 transition-all border border-white/15"
            >
              <PhoneCall className="w-4 h-4 text-[#F97316]" />
              <span>+91 9711720218</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
