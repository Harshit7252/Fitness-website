import React from 'react';
import { TrainingProgram } from '../types';
import { useApp } from '../context/AppContext';
import { 
  X, 
  Calendar, 
  Dumbbell, 
  CheckCircle2, 
  Clock, 
  Flame, 
  ShieldCheck, 
  Layers, 
  FileText 
} from 'lucide-react';

interface ProgramDetailModalProps {
  program: TrainingProgram | null;
  onClose: () => void;
  onOpenDashboard: () => void;
}

export const ProgramDetailModal: React.FC<ProgramDetailModalProps> = ({
  program,
  onClose,
  onOpenDashboard
}) => {
  const { purchasedProgramIds, enrollInProgram } = useApp();

  if (!program) return null;

  const isEnrolled = purchasedProgramIds.includes(program.id);

  const handleEnroll = () => {
    enrollInProgram(program.id);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative w-full max-w-3xl bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl shadow-2xl overflow-hidden my-8">
        {/* Header Image & Close Button */}
        <div className="relative aspect-[21/9] sm:aspect-[16/6] overflow-hidden bg-slate-900/60">
          <img
            src={program.image}
            alt={program.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover filter brightness-75"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#FFFFFF] via-transparent to-transparent" />

          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-[#FFFFFF]/80 border border-[#E2E8F0] text-slate-700 hover:text-blue-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-6">
            <span className="text-xs uppercase tracking-wider text-[#2563EB] font-bold">
              {program.category} · {program.difficulty} Level
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-athletic uppercase text-[#0F172A] mt-0.5">
              {program.title}
            </h2>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[75vh] overflow-y-auto">
          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-sm">
              <span className="text-[#475569] block">Duration</span>
              <strong className="text-[#0F172A] font-mono-numbers text-sm">{program.durationWeeks} Weeks</strong>
            </div>
            <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-sm">
              <span className="text-[#475569] block">Frequency</span>
              <strong className="text-[#0F172A] font-mono-numbers text-sm">{program.frequencyPerWeek} Days/Week</strong>
            </div>
            <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-sm">
              <span className="text-[#475569] block">Level</span>
              <strong className="text-[#0F172A] text-sm">{program.difficulty}</strong>
            </div>
            <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-sm">
              <span className="text-[#475569] block">Investment</span>
              <strong className="text-[#2563EB] font-mono-numbers text-sm">₹{program.price.toLocaleString('en-IN')}</strong>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h3 className="text-xs uppercase tracking-wider text-slate-700 font-bold">
              Program Overview
            </h3>
            <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
              {program.description}
            </p>
          </div>

          {/* Target Audience & Split */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm space-y-1">
              <h4 className="text-xs uppercase tracking-wider text-[#0F172A] font-bold flex items-center gap-1.5">
                <Dumbbell className="w-3.5 h-3.5 text-[#2563EB]" />
                <span>Intended Audience</span>
              </h4>
              <p className="text-xs text-[#475569] leading-relaxed">
                {program.targetAudience}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm space-y-1">
              <h4 className="text-xs uppercase tracking-wider text-[#0F172A] font-bold flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-[#2563EB]" />
                <span>Training Split Structure</span>
              </h4>
              <p className="text-xs text-[#475569] leading-relaxed">
                {program.split}
              </p>
            </div>
          </div>

          {/* Equipment Required */}
          <div className="space-y-2">
            <h4 className="text-xs uppercase tracking-wider text-slate-700 font-bold">
              Required Equipment
            </h4>
            <div className="flex flex-wrap gap-2">
              {program.equipmentRequired.map((eq, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 shadow-sm text-xs text-slate-700"
                >
                  {eq}
                </span>
              ))}
            </div>
          </div>

          {/* Features Included */}
          <div className="space-y-2">
            <h4 className="text-xs uppercase tracking-wider text-slate-700 font-bold">
              Key Features & Inclusions
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
              {program.features.map((feat, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Curriculum Preview */}
          {program.curriculum && program.curriculum.length > 0 && (
            <div className="space-y-3 pt-2">
              <h4 className="text-xs uppercase tracking-wider text-[#0F172A] font-bold flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#2563EB]" />
                <span>Sample Week 1 Workout Breakdown</span>
              </h4>

              <div className="space-y-3">
                {program.curriculum[0].days.map((day, dIdx) => (
                  <div key={dIdx} className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm space-y-2.5">
                    <div className="flex items-center justify-between text-xs border-b border-[#E2E8F0] pb-2">
                      <span className="font-bold text-[#0F172A] font-athletic uppercase text-sm">
                        {day.dayName}
                      </span>
                      <span className="text-[#2563EB]">{day.focus}</span>
                    </div>

                    <div className="space-y-2 text-xs">
                      {day.exercises.map((ex, eIdx) => (
                        <div key={eIdx} className="flex items-start justify-between text-slate-700">
                          <div>
                            <span className="font-semibold text-[#0F172A] block">{ex.name}</span>
                            <span className="text-[11px] text-[#475569]">{ex.notes}</span>
                          </div>
                          <div className="text-right shrink-0 font-mono-numbers">
                            <span className="text-[#0F172A]">{ex.sets} sets × {ex.reps}</span>
                            <span className="block text-[10px] text-slate-500">{ex.restSeconds}s rest</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-6 border-t border-[#E2E8F0] bg-[#F8FAFC] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="text-xs text-[#475569] block">Lifetime Curriculum Access</span>
            <span className="text-xl font-bold font-mono-numbers text-[#0F172A]">
              ₹{program.price.toLocaleString('en-IN')}
            </span>
          </div>

          <div className="flex gap-3 w-full sm:w-auto">
            {isEnrolled ? (
              <button
                onClick={() => {
                  onClose();
                  onOpenDashboard();
                }}
                className="w-full sm:w-auto px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Access in My Dashboard</span>
              </button>
            ) : (
              <button
                onClick={handleEnroll}
                className="w-full sm:w-auto px-6 py-3 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors flex items-center justify-center gap-2 shadow-lg"
              >
                <span>Enroll Now (₹{program.price.toLocaleString('en-IN')})</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="py-3 px-4 rounded-lg border border-[#E2E8F0] text-slate-700 hover:text-blue-700 text-xs font-semibold uppercase transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
