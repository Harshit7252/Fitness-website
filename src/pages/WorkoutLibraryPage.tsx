import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { WORKOUT_SPLITS } from '../data/workoutSplitsData';
import { WorkoutSplit, SplitDay, SplitExercise } from '../types';
import { MuscleAnatomyExplorer } from '../components/MuscleAnatomyExplorer';
import { Activity, 
  Search, 
  Dumbbell, 
  Wind, 
  AlertTriangle, 
  ShieldCheck, 
  ChevronDown, 
  ChevronUp, 
  Sparkles,
  Calendar,
  Layers,
  Flame,
  CheckCircle2,
  Clock,
  ArrowRight,
  Maximize2,
  X,
  Share2,
  Copy,
  Check
} from 'lucide-react';

export const WorkoutLibraryPage: React.FC = () => {
  const { exercises } = useApp();

  // Primary Tab: 'anatomy' (Muscle Map) | 'splits' (Workout Splits) | 'exercises' (Movement Biomechanics)
  const [activeView, setActiveView] = useState<'anatomy' | 'splits' | 'exercises'>('anatomy');

  // Split view state
  const [selectedSplitId, setSelectedSplitId] = useState<string>('split-2-day');
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Beginner' | 'Beginner & Intermediate'>('All');
  const [activeDayIndex, setActiveDayIndex] = useState<number>(0);
  const [viewAllDays, setViewAllDays] = useState<boolean>(false);
  const [copiedSplit, setCopiedSplit] = useState<boolean>(false);

  // Exercise Lightbox modal
  const [previewExercise, setPreviewExercise] = useState<SplitExercise | null>(null);

  // Exercise Biomechanics Tab state
  const [selectedMuscle, setSelectedMuscle] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedExerciseId, setExpandedExerciseId] = useState<string | null>(exercises[0]?.id || null);

  const muscleGroups: string[] = [
    'All',
    'Chest',
    'Back',
    'Shoulders',
    'Biceps',
    'Triceps',
    'Legs',
    'Abs & Core',
    'Mobility & Warm-up'
  ];

  const filteredSplits = WORKOUT_SPLITS.filter((split) => {
    if (selectedCategory === 'All') return true;
    return split.category === selectedCategory;
  });

  const activeSplit = WORKOUT_SPLITS.find((s) => s.id === selectedSplitId) || WORKOUT_SPLITS[0];

  const filteredExercises = exercises.filter((ex) => {
    const matchesSearch =
      ex.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ex.targetMuscles.some((m) => m.toLowerCase().includes(searchQuery.toLowerCase())) ||
      ex.equipment.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesMuscle = selectedMuscle === 'All' || ex.muscleGroup === selectedMuscle;
    return matchesSearch && matchesMuscle;
  });

  const toggleExpand = (id: string) => {
    setExpandedExerciseId((prev) => (prev === id ? null : id));
  };

  const handleCopyRoutine = (split: WorkoutSplit, day?: SplitDay) => {
    let text = `${split.title} — Coach Harshit Tyagi\n\n`;
    if (day) {
      text += `--- ${day.dayTitle} (${day.focus}) ---\n`;
      if (day.isRest) {
        text += `Rest & Active Recovery Day. Prioritize hydration, 8 hours of sleep, and light walking.\n`;
      } else {
        day.exercises.forEach((ex) => {
          text += `${ex.order}. ${ex.name}: ${ex.prescription} [${ex.targetMuscle}]\n`;
        });
      }
    } else {
      split.days.forEach((d) => {
        text += `\n--- ${d.dayTitle} (${d.focus}) ---\n`;
        if (d.isRest) {
          text += `Rest & Active Recovery Day.\n`;
        } else {
          d.exercises.forEach((ex) => {
            text += `${ex.order}. ${ex.name}: ${ex.prescription}\n`;
          });
        }
      });
    }

    navigator.clipboard.writeText(text);
    setCopiedSplit(true);
    setTimeout(() => setCopiedSplit(false), 2500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="space-y-4">
        <span className="text-xs uppercase tracking-widest text-[#2563EB] font-bold flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>EVIDENCE-BASED BIOMECHANICS & PROGRAMMING</span>
        </span>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-4xl sm:text-5xl font-bold font-athletic uppercase tracking-tight text-[#0F172A]">
              EDUCATIONAL WORKOUT LIBRARY
            </h1>
            <p className="text-sm text-[#475569] max-w-2xl leading-relaxed mt-2">
              Structured progressive workout splits and comprehensive biomechanical execution guides. Built with calibrated volume, form cues, and real exercise demonstrations.
            </p>
          </div>

          {/* Primary View Toggle (Anatomy Map vs Splits vs Exercises) */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-slate-200 shadow-sm rounded-xl self-start md:self-auto shrink-0">
            <button
              onClick={() => setActiveView('anatomy')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
                activeView === 'anatomy'
                  ? 'bg-[#2563EB] text-white shadow-md'
                  : 'text-[#475569] hover:text-blue-700'
              }`}
            >
              <Activity className="w-3.5 h-3.5" />
              <span>Muscle Map</span>
            </button>
            <button
              onClick={() => setActiveView('splits')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
                activeView === 'splits'
                  ? 'bg-[#2563EB] text-white shadow-md'
                  : 'text-[#475569] hover:text-blue-700'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Splits ({WORKOUT_SPLITS.length})</span>
            </button>
            <button
              onClick={() => setActiveView('exercises')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
                activeView === 'exercises'
                  ? 'bg-[#2563EB] text-white shadow-md'
                  : 'text-[#475569] hover:text-blue-700'
              }`}
            >
              <Dumbbell className="w-3.5 h-3.5" />
              <span>Guides ({exercises.length})</span>
            </button>
          </div>
        </div>
      </div>

      {/* VIEW 0: INTERACTIVE MUSCLE ANATOMY MAP */}
      {activeView === 'anatomy' && (
        <MuscleAnatomyExplorer />
      )}

      {/* VIEW 1: WORKOUT SPLITS */}
      {activeView === 'splits' && (
        <div className="space-y-8 animate-in fade-in duration-200">
          {/* Split Selector Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {WORKOUT_SPLITS.map((split) => {
              const isSelected = selectedSplitId === split.id;
              return (
                <div
                  key={split.id}
                  onClick={() => {
                    setSelectedSplitId(split.id);
                    setActiveDayIndex(0);
                  }}
                  className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between group ${
                    isSelected
                      ? 'bg-[#EFF6FF] border-[#2563EB] shadow-xl shadow-blue-50 ring-1 ring-[#2563EB]'
                      : 'bg-[#F8FAFC] border-[#E2E8F0] hover:border-blue-400 hover:bg-[#EFF6FF]'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[11px] uppercase tracking-wider font-semibold text-[#475569]">
                        {split.category}
                      </span>
                      <span className={`text-[11px] font-mono-numbers px-2 py-0.5 rounded ${
                        isSelected ? 'bg-[#2563EB] text-white font-bold' : 'bg-[#FFFFFF] text-slate-700 border border-[#E2E8F0]'
                      }`}>
                        {split.frequency}
                      </span>
                    </div>

                    <h3 className={`text-lg font-bold font-athletic uppercase tracking-tight transition-colors ${
                      isSelected ? 'text-[#0F172A]' : 'text-slate-800 group-hover:text-blue-700'
                    }`}>
                      {split.title}
                    </h3>

                    <p className="text-xs text-[#475569] line-clamp-2 leading-relaxed">
                      {split.description}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-[#E2E8F0] flex items-center justify-between text-xs">
                    <span className="text-slate-500">
                      {split.days.filter(d => !d.isRest).length} Workouts / Week
                    </span>
                    <span className={`font-semibold inline-flex items-center gap-1 ${
                      isSelected ? 'text-[#2563EB]' : 'text-slate-500 group-hover:text-blue-700'
                    }`}>
                      <span>{isSelected ? 'Active Plan' : 'Select'}</span>
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Active Split Blueprint Box */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-8">
            {/* Split Top Overview */}
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-6 border-b border-[#E2E8F0]">
              <div className="space-y-3 max-w-3xl">
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="px-2.5 py-1 rounded bg-[#FFFFFF] text-[#2563EB] border border-[#E2E8F0] font-semibold uppercase tracking-wider">
                    {activeSplit.category} PROTOCOL
                  </span>
                  <span className="text-slate-500">·</span>
                  <span className="text-[#0F172A] font-mono-numbers font-medium">
                    {activeSplit.frequency}
                  </span>
                  <span className="text-slate-500">·</span>
                  <span className="text-slate-700">
                    Target: {activeSplit.targetAudience}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-bold font-athletic uppercase text-[#0F172A]">
                  {activeSplit.title}
                </h2>

                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  {activeSplit.description}
                </p>

                {/* Coach Tips & Recovery Callouts */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] space-y-1 text-xs">
                    <span className="text-[#2563EB] font-bold uppercase tracking-wider block">
                      Coach Harshit's Strategy:
                    </span>
                    <p className="text-slate-700 leading-relaxed">
                      {activeSplit.coachTips}
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] space-y-1 text-xs">
                    <span className="text-emerald-600 font-bold uppercase tracking-wider block">
                      Recovery & Rest Cadence:
                    </span>
                    <p className="text-slate-700 leading-relaxed">
                      {activeSplit.restSchedule}
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons: Copy / Print */}
              <div className="flex items-center gap-2.5 shrink-0 self-start">
                <button
                  onClick={() => handleCopyRoutine(activeSplit)}
                  className="px-4 py-2.5 rounded-lg bg-[#FFFFFF] hover:bg-[#E0F2FE] border border-[#E2E8F0] hover:border-blue-500 text-[#0F172A] text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-2"
                >
                  {copiedSplit ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600" />
                      <span className="text-emerald-600">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#475569]" />
                      <span>Copy Full Routine</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => setViewAllDays(!viewAllDays)}
                  className={`px-4 py-2.5 rounded-lg border text-xs font-semibold uppercase tracking-wider transition-all ${
                    viewAllDays
                      ? 'bg-[#2563EB] text-white border-[#2563EB]'
                      : 'bg-[#FFFFFF] text-slate-700 border-[#E2E8F0] hover:text-blue-700 hover:border-blue-500'
                  }`}
                >
                  {viewAllDays ? 'Single Day View' : 'Show All Days'}
                </button>
              </div>
            </div>

            {/* Day Selector (When not showing all days) */}
            {!viewAllDays && (
              <div className="space-y-4">
                <span className="text-xs uppercase tracking-wider text-slate-500 font-semibold block">
                  Select Training Session:
                </span>
                <div className="flex flex-wrap gap-2">
                  {activeSplit.days.map((day, idx) => {
                    const isActive = activeDayIndex === idx;
                    return (
                      <button
                        key={day.dayId}
                        onClick={() => setActiveDayIndex(idx)}
                        className={`px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
                          isActive
                            ? 'bg-blue-600 text-white shadow-md font-extrabold'
                            : day.isRest
                            ? 'bg-slate-50 border border-dashed border-slate-300 text-slate-500 hover:text-blue-700'
                            : 'bg-white border border-slate-200 text-slate-700 hover:text-blue-700 hover:border-blue-400'
                        }`}
                      >
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{day.dayTitle}</span>
                        {day.isRest && <span className="text-[10px] text-amber-600 font-normal">(Rest)</span>}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Exercise Content: Either Single Day or All Days */}
            <div className="space-y-10">
              {(viewAllDays ? activeSplit.days : [activeSplit.days[activeDayIndex]]).map((day) => (
                <div key={day.dayId} className="space-y-5">
                  {/* Day Header Banner */}
                  <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-base sm:text-lg font-bold font-athletic uppercase text-[#0F172A]">
                          {day.dayTitle}
                        </span>
                        {day.frequency && (
                          <span className="text-xs text-[#2563EB] font-semibold">
                            · {day.frequency}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#475569]">
                        Focus: <span className="text-slate-800 font-medium">{day.focus}</span>
                      </p>
                    </div>

                    {!day.isRest && (
                      <span className="text-xs text-slate-500 self-start sm:self-center font-mono-numbers bg-[#F8FAFC] px-3 py-1 rounded border border-[#E2E8F0]">
                        {day.exercises.length} Exercises Planned
                      </span>
                    )}
                  </div>

                  {/* Rest Day Content */}
                  {day.isRest ? (
                    <div className="p-10 rounded-2xl bg-[#FFFFFF] border border-dashed border-[#E2E8F0] text-center space-y-3">
                      <div className="w-12 h-12 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-600 flex items-center justify-center mx-auto">
                        <Clock className="w-6 h-6" />
                      </div>
                      <h4 className="text-base font-bold font-athletic uppercase text-[#0F172A]">
                        Scheduled Rest & Muscle Hypertrophy Recovery
                      </h4>
                      <p className="text-xs text-[#475569] max-w-lg mx-auto leading-relaxed">
                        Muscle tissue is rebuilt during sleep and nutritional re-feeding, not on the gym floor. Walk 7,000–10,000 light steps, consume high protein, hydrate with electrolytes, and perform light mobility drills.
                      </p>
                    </div>
                  ) : (
                    /* Exercise Cards Grid with 1 Realistic Image per Exercise */
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {day.exercises.map((exercise) => (
                        <div
                          key={exercise.order + exercise.name}
                          className="rounded-2xl bg-[#FFFFFF] border border-[#E2E8F0] hover:border-[#2563EB] overflow-hidden flex flex-col justify-between transition-all group"
                        >
                          <div>
                            {/* Realistic Photographic Image Container */}
                            <div 
                              onClick={() => setPreviewExercise(exercise)}
                              className="relative aspect-video overflow-hidden bg-slate-900/60 cursor-pointer"
                            >
                              <img
                                src={exercise.image}
                                alt={exercise.name}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-95"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/60 via-transparent to-transparent opacity-60" />

                              {/* Order Number Badge */}
                              <div className="absolute top-3 left-3 bg-white/95 shadow-sm backdrop-blur-md px-2.5 py-1 rounded-md text-xs font-mono-numbers font-bold text-[#0F172A] border border-[#E2E8F0]">
                                #{exercise.order < 10 ? `0${exercise.order}` : exercise.order}
                              </div>

                              {/* Zoom affordance */}
                              <button 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setPreviewExercise(exercise);
                                }}
                                className="absolute top-3 right-3 p-1.5 rounded-lg bg-[#FFFFFF]/80 backdrop-blur-md text-slate-700 hover:text-blue-700 border border-[#E2E8F0] opacity-0 group-hover:opacity-100 transition-opacity"
                                aria-label="Zoom image"
                              >
                                <Maximize2 className="w-3.5 h-3.5" />
                              </button>

                              {/* Prescribed Sets & Reps Banner */}
                              <div className="absolute bottom-3 left-3 right-3 bg-white/95 shadow-sm backdrop-blur-md p-2.5 rounded-xl border border-[#E2E8F0] flex items-center justify-between">
                                <span className="text-[11px] text-[#475569] uppercase tracking-wider font-semibold">
                                  Prescription:
                                </span>
                                <span className="text-xs font-bold text-[#0F172A] font-mono-numbers tracking-tight">
                                  {exercise.prescription}
                                </span>
                              </div>
                            </div>

                            {/* Exercise Details */}
                            <div className="p-5 space-y-3">
                              <div>
                                <span className="text-[11px] uppercase tracking-wider text-[#2563EB] font-semibold block">
                                  {exercise.targetMuscle}
                                </span>
                                <h4 className="text-lg font-bold font-athletic uppercase text-[#0F172A] mt-0.5">
                                  {exercise.name}
                                </h4>
                              </div>

                              <div className="flex items-center gap-2 text-xs text-slate-500">
                                <span>Equipment:</span>
                                <span className="text-slate-800 font-medium">{exercise.equipment}</span>
                              </div>

                              {/* Biomechanical Cues */}
                              {exercise.cues && exercise.cues.length > 0 && (
                                <div className="pt-2 border-t border-[#E2E8F0] space-y-1.5">
                                  <span className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold block">
                                    Execution Benchmarks:
                                  </span>
                                  <ul className="space-y-1 text-xs text-slate-700">
                                    {exercise.cues.map((cue, cIdx) => (
                                      <li key={cIdx} className="flex items-start gap-1.5">
                                        <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB] shrink-0 mt-0.5" />
                                        <span className="leading-snug">{cue}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="p-5 pt-0">
                            <button
                              onClick={() => setPreviewExercise(exercise)}
                              className="w-full py-2 bg-slate-50 hover:bg-[#2563EB] text-[#0F172A] hover:text-white text-xs font-bold uppercase tracking-wider rounded-lg border border-slate-200 hover:border-transparent transition-all flex items-center justify-center gap-2"
                            >
                              <span>View Form Breakdown</span>
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* VIEW 2: EXERCISE BIOMECHANICS GUIDES */}
      {activeView === 'exercises' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          {/* Filter and Search Bar */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
            <div className="relative">
              <Search className="w-4 h-4 text-[#475569] absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder="Search exercise by name, target muscle, or equipment..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#FFFFFF] border border-[#E2E8F0] focus:border-[#2563EB] rounded-lg pl-10 pr-4 py-2.5 text-xs sm:text-sm text-[#0F172A] placeholder:text-slate-500 outline-none"
              />
            </div>

            {/* Muscle Group Buttons */}
            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#E2E8F0]">
              <span className="text-xs text-[#475569] mr-2">Target Group:</span>
              {muscleGroups.map((group) => {
                const isSelected = selectedMuscle === group;
                return (
                  <button
                    key={group}
                    onClick={() => setSelectedMuscle(group)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      isSelected
                        ? 'bg-[#2563EB] text-white shadow'
                        : 'bg-[#FFFFFF] border border-[#E2E8F0] text-[#475569] hover:text-blue-700 hover:border-blue-400'
                    }`}
                  >
                    {group}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Exercise List Accordion */}
          <div className="space-y-6">
            {filteredExercises.length === 0 ? (
              <div className="p-16 text-center rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
                <Dumbbell className="w-10 h-10 text-[#475569] mx-auto" />
                <h3 className="text-base font-bold text-[#0F172A] uppercase font-athletic">No Exercises Found</h3>
                <p className="text-xs text-[#475569]">
                  No exercises match your filter. Try choosing "All" or a different search term.
                </p>
              </div>
            ) : (
              filteredExercises.map((exercise) => {
                const isExpanded = expandedExerciseId === exercise.id;

                return (
                  <div
                    key={exercise.id}
                    className="rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-blue-300 transition-all overflow-hidden"
                  >
                    {/* Header row */}
                    <div
                      onClick={() => toggleExpand(exercise.id)}
                      className="p-6 cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 select-none"
                    >
                      <div className="flex items-start sm:items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] flex items-center justify-center text-[#2563EB] shrink-0">
                          <Dumbbell className="w-6 h-6" />
                        </div>

                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[#475569]">
                            <span className="font-semibold text-[#0F172A]">{exercise.muscleGroup}</span>
                            <span aria-hidden="true">·</span>
                            <span>{exercise.equipment}</span>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#2563EB]">{exercise.difficulty}</span>
                          </div>
                          <h3 className="text-xl font-bold font-athletic uppercase text-[#0F172A] mt-1">
                            {exercise.name}
                          </h3>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 self-end sm:self-center">
                        <span className="text-xs text-slate-500 hidden sm:inline">
                          {isExpanded ? 'Hide Instructions' : 'View Full Biomechanics'}
                        </span>
                        <button
                          className="p-2 rounded-lg bg-[#FFFFFF] border border-[#E2E8F0] text-slate-700 hover:text-blue-700"
                          aria-label="Toggle details"
                        >
                          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    {/* Expanded Biomechanical Detail */}
                    {isExpanded && (
                      <div className="p-6 pt-0 border-t border-[#E2E8F0] space-y-6 animate-in fade-in duration-200">
                        {exercise.image && (
                          <div className="relative aspect-[21/9] sm:aspect-[16/6] rounded-xl overflow-hidden border border-[#E2E8F0] bg-slate-900/50 mt-6">
                            <img
                              src={exercise.image}
                              alt={exercise.name}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover filter brightness-90"
                            />
                          </div>
                        )}

                        {/* Target Muscles */}
                        <div className="space-y-1.5 pt-2">
                          <span className="text-xs uppercase tracking-wider text-slate-500 font-semibold block">
                            Target Anatomy & Prime Movers:
                          </span>
                          <div className="flex flex-wrap gap-2">
                            {exercise.targetMuscles.map((m, idx) => (
                              <span
                                key={idx}
                                className="px-2.5 py-1 rounded-md bg-[#FFFFFF] border border-[#E2E8F0] text-xs text-slate-800 font-medium"
                              >
                                {m}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Starting Position */}
                        <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] space-y-1">
                          <h4 className="text-xs uppercase tracking-wider text-[#2563EB] font-bold">
                            Starting Setup & Joint Positioning
                          </h4>
                          <p className="text-xs text-slate-700 leading-relaxed">
                            {exercise.startingPosition}
                          </p>
                        </div>

                        {/* Execution Instructions */}
                        <div className="space-y-2">
                          <h4 className="text-xs uppercase tracking-wider text-[#0F172A] font-bold">
                            Execution Instructions
                          </h4>
                          <ol className="space-y-2 text-xs text-slate-700 list-decimal list-inside leading-relaxed">
                            {exercise.instructions.map((step, idx) => (
                              <li key={idx} className="pl-1">
                                {step}
                              </li>
                            ))}
                          </ol>
                        </div>

                        {/* Breathing Guidance */}
                        <div className="p-4 rounded-xl bg-sky-50 border border-sky-200 space-y-1 text-xs">
                          <h4 className="font-bold text-sky-800 uppercase flex items-center gap-1.5">
                            <Wind className="w-4 h-4 text-sky-600" />
                            <span>Breathing & Intra-Abdominal Pressure Guidance</span>
                          </h4>
                          <p className="text-sky-900 leading-relaxed">
                            {exercise.breathingGuidance}
                          </p>
                        </div>

                        {/* Common Mistakes & Modifications Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 space-y-2 text-xs">
                            <h4 className="font-bold text-blue-800 uppercase flex items-center gap-1.5">
                              <AlertTriangle className="w-4 h-4 text-blue-600" />
                              <span>Frequent Technical Mistakes</span>
                            </h4>
                            <ul className="space-y-1.5 text-slate-700 list-disc list-inside">
                              {exercise.commonMistakes.map((mistake, idx) => (
                                <li key={idx}>{mistake}</li>
                              ))}
                            </ul>
                          </div>

                          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-2 text-xs">
                            <h4 className="font-bold text-emerald-800 uppercase flex items-center gap-1.5">
                              <Sparkles className="w-4 h-4 text-emerald-600" />
                              <span>Beginner Regressions & Variations</span>
                            </h4>
                            <ul className="space-y-1.5 text-emerald-900 list-disc list-inside">
                              {exercise.beginnerModifications.map((mod, idx) => (
                                <li key={idx}>{mod}</li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {/* Safety Precautions */}
                        {exercise.safetyPrecautions && exercise.safetyPrecautions.length > 0 && (
                          <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] space-y-1 text-xs text-slate-500">
                            <strong className="text-slate-700 uppercase tracking-wide block">
                              Safety & Structural Notes:
                            </strong>
                            <ul className="list-disc list-inside space-y-1 text-[#475569]">
                              {exercise.safetyPrecautions.map((p, idx) => (
                                <li key={idx}>{p}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* Realistic Exercise Image Lightbox Modal */}
      {previewExercise && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/75 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-3xl bg-[#FFFFFF] border border-[#E2E8F0] rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
              <div>
                <span className="text-xs uppercase tracking-wider text-[#2563EB] font-semibold">
                  Exercise Biomechanics Demo
                </span>
                <h3 className="text-2xl font-bold font-athletic uppercase text-[#0F172A] mt-0.5">
                  {previewExercise.name}
                </h3>
              </div>
              <button
                onClick={() => setPreviewExercise(null)}
                className="p-2 rounded-xl text-slate-500 hover:text-blue-700 hover:bg-[#F8FAFC]"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* High-Resolution Exercise Image */}
            <div className="relative aspect-[4/3] max-h-[55vh] rounded-2xl overflow-hidden bg-black/95 border border-[#E2E8F0] flex items-center justify-center">
              <img
                src={previewExercise.image}
                alt={previewExercise.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain filter brightness-95"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm space-y-1.5 text-xs">
                <span className="text-slate-500 uppercase tracking-wider font-semibold block">
                  Target Muscle Group
                </span>
                <span className="text-[#0F172A] font-bold text-sm block">
                  {previewExercise.targetMuscle}
                </span>
                <span className="text-[#475569] block">
                  Equipment: {previewExercise.equipment}
                </span>
              </div>

              <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm space-y-1.5 text-xs">
                <span className="text-slate-500 uppercase tracking-wider font-semibold block">
                  Prescription Benchmark
                </span>
                <span className="text-[#2563EB] font-bold text-sm block font-mono-numbers">
                  {previewExercise.prescription}
                </span>
                <span className="text-[#475569] block">
                  Progression: Log weight & add reps first
                </span>
              </div>
            </div>

            {previewExercise.cues && previewExercise.cues.length > 0 && (
              <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm space-y-2 text-xs">
                <span className="text-[#2563EB] font-bold uppercase tracking-wider block">
                  Technique Checkpoints:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {previewExercise.cues.map((cue, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-slate-800">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{cue}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
