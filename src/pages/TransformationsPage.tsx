import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { TransformationStory } from '../types';
import { 
  CheckCircle2, 
  Clock, 
  Target, 
  Calendar, 
  ShieldCheck, 
  ArrowRight,
  X
} from 'lucide-react';

export const TransformationsPage: React.FC<{ openBooking: () => void }> = ({ openBooking }) => {
  const { transformations } = useApp();
  const [selectedStory, setSelectedStory] = useState<TransformationStory | null>(null);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Header */}
      <div className="space-y-3">
        <span className="text-xs uppercase tracking-widest text-[#2563EB] font-bold flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>VERIFIED ATHLETE PROGRESS</span>
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold font-athletic uppercase tracking-tight text-[#0F172A]">
          TRANSFORMATION GALLERY
        </h1>
        <p className="text-sm text-[#475569] max-w-2xl leading-relaxed">
          Honest physical progressions documented with client consent. No manipulated lighting, digital distortions, or deceptive 30-day crash claims.
        </p>
      </div>

      {/* Stories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {transformations.map((trans) => (
          <div
            key={trans.id}
            className="rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-[#2563EB] overflow-hidden flex flex-col justify-between transition-all"
          >
            <div>
              {/* Media Container */}
              <div 
                onClick={() => setSelectedStory(trans)}
                className="relative aspect-square overflow-hidden bg-slate-900/60 cursor-pointer group"
              >
                <img
                  src={trans.afterImage}
                  alt={trans.clientName}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain sm:object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-95"
                />
                <div className="absolute top-3 left-3 bg-white/95 shadow-sm backdrop-blur-md px-2.5 py-1 rounded text-[11px] font-semibold text-emerald-600 border border-[#E2E8F0] flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Verified Transformation</span>
                </div>
                <div className="absolute bottom-3 right-3 bg-white/95 shadow-sm backdrop-blur-md px-2.5 py-1 rounded text-[11px] font-mono-numbers text-[#0F172A] border border-[#E2E8F0]">
                  Timeline: {trans.duration}
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-[#475569] font-semibold block">
                      Client Profile
                    </span>
                    <h3 className="text-xl font-bold font-athletic uppercase text-[#0F172A]">
                      {trans.clientName}
                    </h3>
                  </div>
                  <span className="text-xs text-[#2563EB] font-semibold border border-[#E2E8F0] bg-[#FFFFFF] px-2.5 py-1 rounded">
                    Goal: {trans.goal}
                  </span>
                </div>

                <p className="text-xs text-[#475569] leading-relaxed">
                  "{trans.story}"
                </p>
              </div>
            </div>

            <div className="p-6 pt-0 border-t border-[#E2E8F0] mt-4 flex items-center justify-between">
              <span className="text-xs text-slate-500">
                Shared with explicit client authorization
              </span>
              <button
                onClick={() => setSelectedStory(trans)}
                className="text-xs font-bold uppercase tracking-wider text-[#0F172A] hover:text-[#2563EB] transition-colors"
              >
                View Full Story
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedStory && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-2xl bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
              <div>
                <span className="text-xs uppercase tracking-wider text-[#2563EB] font-semibold">
                  Client Progress Story
                </span>
                <h3 className="text-2xl font-bold font-athletic uppercase text-[#0F172A] mt-0.5">
                  {selectedStory.clientName} · {selectedStory.duration}
                </h3>
              </div>
              <button
                onClick={() => setSelectedStory(null)}
                className="p-1.5 rounded-lg text-slate-500 hover:text-blue-700 hover:bg-[#F8FAFC]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative aspect-square max-h-[55vh] rounded-xl overflow-hidden bg-slate-900/75 border border-[#E2E8F0] flex items-center justify-center">
              <img
                src={selectedStory.afterImage}
                alt={selectedStory.clientName}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="space-y-3">
              <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm">
                <strong className="text-xs uppercase text-slate-700 block mb-1">
                  Primary Objective:
                </strong>
                <span className="text-sm text-[#0F172A] font-medium">{selectedStory.goal}</span>
              </div>

              <div className="space-y-1">
                <strong className="text-xs uppercase text-slate-700 block">
                  Coaching Journey & Outcome:
                </strong>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  {selectedStory.story}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E2E8F0] flex justify-between items-center">
              <span className="text-xs text-emerald-600 font-semibold flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                <span>Verified Client History</span>
              </span>
              <button
                onClick={() => {
                  setSelectedStory(null);
                  openBooking();
                }}
                className="px-5 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors"
              >
                Start Your Journey
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
