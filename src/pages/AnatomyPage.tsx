import React from 'react';
import { MuscleAnatomyExplorer } from '../components/MuscleAnatomyExplorer';
import { ShieldCheck, Calendar, ArrowRight } from 'lucide-react';
import { MuscleGroupId } from '../data/muscleAnatomyData';

interface AnatomyPageProps {
  initialMuscle?: MuscleGroupId;
  openBooking: () => void;
}

export const AnatomyPage: React.FC<AnatomyPageProps> = ({ initialMuscle, openBooking }) => {
  return (
    <div className="bg-gradient-to-b from-blue-50/60 via-white to-slate-50/40 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        {/* Page Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <span className="text-xs uppercase tracking-widest text-blue-600 font-bold flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-blue-600" />
              <span>Interactive Human Muscle Guide</span>
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold font-athletic uppercase tracking-tight text-[#0F172A]">
              Full-Body Anatomy & Animated Workouts
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Tap any muscle on the front or back body model below to immediately explore the best science-backed exercises for that body part — complete with live animated step-by-step form demonstrations, slow-motion playback, and breathing cues.
            </p>
          </div>

          <button
            onClick={openBooking}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-sm transition-all self-start lg:self-auto shrink-0"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Form Review</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Interactive Anatomy Model + Animated Workout Player */}
        <MuscleAnatomyExplorer initialMuscle={initialMuscle} />
      </div>
    </div>
  );
};
