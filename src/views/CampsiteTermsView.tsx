import React from 'react';
import { useApp } from '../context/AppContext';
import { CampsiteTermsBlock } from '../components/CampsiteTermsBlock';
import { ArrowLeft, PhoneCall, Calendar } from 'lucide-react';

export const CampsiteTermsView: React.FC = () => {
  const { setCurrentPage } = useApp();

  const handleBack = (target: 'home' | 'events') => {
    setCurrentPage(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openWhatsApp = () => {
    const msg =
      'Hi Wiktrip! I have read the Hornbill Festival 2026 Campsite Terms & Conditions and would like to proceed with booking a stay/tent.';
    window.open(`https://wa.me/919711720218?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#0A0D0B] text-white py-10 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Back Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => handleBack('home')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs sm:text-sm font-bold text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-[#F97316]" />
            <span>Back to Home</span>
          </button>

          <button
            type="button"
            onClick={() => handleBack('events')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-neutral-300 hover:text-white transition-colors cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5 text-[#F97316]" />
            <span>Explore Events &amp; Festivals</span>
          </button>
        </div>

        {/* Full Official Terms & Conditions Content */}
        <CampsiteTermsBlock defaultExpanded={true} />

        {/* Bottom Confirmation & Booking Bar */}
        <div className="rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-[#1E251F] via-[#161D18] to-[#121613] border border-[#556B2F]/30 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="max-w-xl">
            <span className="text-xs uppercase font-bold tracking-widest text-[#25D366]">
              Ready To Confirm Your Slot?
            </span>
            <h2 className="font-display text-xl sm:text-2xl font-black text-white mt-1">
              Proceed With Your Hornbill Campsite Booking
            </h2>
            <p className="text-xs sm:text-sm text-neutral-300 mt-1.5 leading-relaxed">
              Share your guest details, check-in/out dates, tent choice, and meal package directly with our team on WhatsApp.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto shrink-0">
            <button
              type="button"
              onClick={openWhatsApp}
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
    </div>
  );
};
