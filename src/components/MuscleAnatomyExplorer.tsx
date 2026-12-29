import React, { useState, useRef } from 'react';
import {
  MUSCLE_ANATOMY_DATA,
  MuscleGroupId,
  getMuscleById
} from '../data/muscleAnatomyData';
import { AnimatedExercisePlayer } from './AnimatedExercisePlayer';
import {
  Activity,
  CheckCircle2,
  AlertTriangle,
  Wind,
  Dumbbell,
  ChevronRight,
  Rotate3D,
  Sparkles,
  Target
} from 'lucide-react';

interface MuscleRegionProps {
  id: MuscleGroupId;
  label: string;
  selectedId: MuscleGroupId;
  hoveredId: MuscleGroupId | null;
  onSelect: (id: MuscleGroupId) => void;
  onHover: (id: MuscleGroupId | null) => void;
  children: React.ReactNode;
}

const MuscleRegion: React.FC<MuscleRegionProps> = ({
  id,
  label,
  selectedId,
  hoveredId,
  onSelect,
  onHover,
  children
}) => {
  const isSelected = selectedId === id;
  const isHovered = hoveredId === id;
  const fill = isSelected ? '#2563EB' : isHovered ? '#60A5FA' : '#CBD5E1';
  const stroke = isSelected ? '#1E3A8A' : isHovered ? '#1D4ED8' : '#FFFFFF';

  return (
    <g
      onClick={() => onSelect(id)}
      onMouseEnter={() => onHover(id)}
      onMouseLeave={() => onHover(null)}
      role="button"
      tabIndex={0}
      aria-label={`Select ${label} muscle group`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(id);
        }
      }}
      className={`cursor-pointer outline-none transition-all duration-150 ${
        isSelected ? 'muscle-active-glow' : ''
      }`}
      style={{
        fill,
        stroke,
        strokeWidth: 1.5,
        strokeLinejoin: 'round'
      }}
    >
      <title>{label} — Tap to view animated workouts</title>
      {children}
    </g>
  );
};

interface AnatomyExplorerProps {
  initialMuscle?: MuscleGroupId;
}

export const MuscleAnatomyExplorer: React.FC<AnatomyExplorerProps> = ({
  initialMuscle = 'chest'
}) => {
  const [selectedMuscleId, setSelectedMuscleId] = useState<MuscleGroupId>(initialMuscle);
  const [hoveredMuscleId, setHoveredMuscleId] = useState<MuscleGroupId | null>(null);
  const [regionFilter, setRegionFilter] = useState<'All' | 'Upper Body' | 'Core' | 'Lower Body'>('All');
  const [selectedWorkoutIdx, setSelectedWorkoutIdx] = useState<number>(0);
  const [mobileBodyView, setMobileBodyView] = useState<'front' | 'back'>('front');
  const detailsPanelRef = useRef<HTMLDivElement | null>(null);

  const activeMuscle = getMuscleById(selectedMuscleId);
  const activeWorkout = activeMuscle.workouts[selectedWorkoutIdx] || activeMuscle.workouts[0];
  const hoveredMuscle = hoveredMuscleId ? getMuscleById(hoveredMuscleId) : null;

  const handleSelectMuscle = (id: MuscleGroupId) => {
    setSelectedMuscleId(id);
    setSelectedWorkoutIdx(0);
    // Switch mobile view automatically if muscle belongs only to front or back
    const target = getMuscleById(id);
    if (target.views.length === 1) {
      setMobileBodyView(target.views[0]);
    }
    if (window.innerWidth < 1024 && detailsPanelRef.current) {
      detailsPanelRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const filteredChips = MUSCLE_ANATOMY_DATA.filter((m) =>
    regionFilter === 'All' ? true : m.region === regionFilter
  );

  // Reusable Front (Anterior) SVG Anatomical Figure
  const FrontBodySVG = (
    <div className="flex flex-col items-center">
      <span className="text-[11px] font-bold uppercase tracking-widest text-blue-700 mb-2">
        Front View (Anterior)
      </span>
      <svg
        viewBox="0 0 220 460"
        className="w-full max-w-[230px] h-auto select-none"
        aria-label="Interactive front human muscle anatomy"
      >
        {/* Base Head & Silhouette Outline */}
        <g pointerEvents="none">
          <ellipse cx={110} cy={38} rx={20} ry={24} fill="#E2E8F0" stroke="#94A3B8" strokeWidth={1.5} />
          <path d="M98 60 Q110 64 122 60 L124 72 L96 72 Z" fill="#E2E8F0" />
          {/* Hands */}
          <ellipse cx={28} cy={238} rx={9} ry={15} fill="#E2E8F0" stroke="#94A3B8" strokeWidth={1.2} />
          <ellipse cx={192} cy={238} rx={9} ry={15} fill="#E2E8F0" stroke="#94A3B8" strokeWidth={1.2} />
          {/* Knees */}
          <ellipse cx={86} cy={334} rx={11} ry={9} fill="#E2E8F0" stroke="#94A3B8" strokeWidth={1} />
          <ellipse cx={134} cy={334} rx={11} ry={9} fill="#E2E8F0" stroke="#94A3B8" strokeWidth={1} />
          {/* Feet */}
          <path d="M74 428 Q84 446 98 438 L94 422 Z" fill="#E2E8F0" stroke="#94A3B8" strokeWidth={1.2} />
          <path d="M146 428 Q136 446 122 438 L126 422 Z" fill="#E2E8F0" stroke="#94A3B8" strokeWidth={1.2} />
        </g>

        {/* NECK */}
        <MuscleRegion id="neck" label="Neck" selectedId={selectedMuscleId} hoveredId={hoveredMuscleId} onSelect={handleSelectMuscle} onHover={setHoveredMuscleId}>
          <path d="M98 60 L103 82 L117 82 L122 60 Z" />
        </MuscleRegion>

        {/* TRAPS */}
        <MuscleRegion id="traps" label="Traps" selectedId={selectedMuscleId} hoveredId={hoveredMuscleId} onSelect={handleSelectMuscle} onHover={setHoveredMuscleId}>
          <path d="M96 70 Q80 80 68 88 L88 94 L103 82 Z" />
          <path d="M124 70 Q140 80 152 88 L132 94 L117 82 Z" />
        </MuscleRegion>

        {/* FRONT DELTS */}
        <MuscleRegion id="front-delts" label="Front Shoulders" selectedId={selectedMuscleId} hoveredId={hoveredMuscleId} onSelect={handleSelectMuscle} onHover={setHoveredMuscleId}>
          <path d="M68 88 Q60 98 60 116 L76 116 L79 94 Z" />
          <path d="M152 88 Q160 98 160 116 L144 116 L141 94 Z" />
        </MuscleRegion>

        {/* SIDE DELTS */}
        <MuscleRegion id="side-delts" label="Side Shoulders" selectedId={selectedMuscleId} hoveredId={hoveredMuscleId} onSelect={handleSelectMuscle} onHover={setHoveredMuscleId}>
          <path d="M60 92 Q48 102 47 122 L60 124 L62 100 Z" />
          <path d="M160 92 Q172 102 173 122 L160 124 L158 100 Z" />
        </MuscleRegion>

        {/* CHEST (PECTORALS) */}
        <MuscleRegion id="chest" label="Chest" selectedId={selectedMuscleId} hoveredId={hoveredMuscleId} onSelect={handleSelectMuscle} onHover={setHoveredMuscleId}>
          <path d="M80 94 L108 92 L108 134 Q88 138 74 128 L76 102 Z" />
          <path d="M140 94 L112 92 L112 134 Q132 138 146 128 L144 102 Z" />
        </MuscleRegion>

        {/* BICEPS */}
        <MuscleRegion id="biceps" label="Biceps" selectedId={selectedMuscleId} hoveredId={hoveredMuscleId} onSelect={handleSelectMuscle} onHover={setHoveredMuscleId}>
          <path d="M47 126 Q42 150 40 174 L58 174 Q64 148 62 126 Z" />
          <path d="M173 126 Q178 150 180 174 L162 174 Q156 148 158 126 Z" />
        </MuscleRegion>

        {/* FOREARMS */}
        <MuscleRegion id="forearms" label="Forearms" selectedId={selectedMuscleId} hoveredId={hoveredMuscleId} onSelect={handleSelectMuscle} onHover={setHoveredMuscleId}>
          <path d="M39 178 Q31 204 26 226 L38 228 Q47 204 54 178 Z" />
          <path d="M181 178 Q189 204 194 226 L182 228 Q173 204 166 178 Z" />
        </MuscleRegion>

        {/* ABS (6-pack segmented blocks!) */}
        <MuscleRegion id="abs" label="Abs" selectedId={selectedMuscleId} hoveredId={hoveredMuscleId} onSelect={handleSelectMuscle} onHover={setHoveredMuscleId}>
          <rect x={95} y={138} width={13} height={17} rx={4} />
          <rect x={112} y={138} width={13} height={17} rx={4} />
          <rect x={95} y={158} width={13} height={17} rx={4} />
          <rect x={112} y={158} width={13} height={17} rx={4} />
          <rect x={96} y={178} width={12} height={18} rx={4} />
          <rect x={112} y={178} width={12} height={18} rx={4} />
          <path d="M97 199 L123 199 L118 222 L102 222 Z" />
        </MuscleRegion>

        {/* OBLIQUES */}
        <MuscleRegion id="obliques" label="Obliques" selectedId={selectedMuscleId} hoveredId={hoveredMuscleId} onSelect={handleSelectMuscle} onHover={setHoveredMuscleId}>
          <path d="M74 134 L92 140 L92 198 L76 196 Q70 165 74 134 Z" />
          <path d="M146 134 L128 140 L128 198 L144 196 Q150 165 146 134 Z" />
        </MuscleRegion>

        {/* HIP FLEXORS */}
        <MuscleRegion id="hip-flexors" label="Hip Flexors" selectedId={selectedMuscleId} hoveredId={hoveredMuscleId} onSelect={handleSelectMuscle} onHover={setHoveredMuscleId}>
          <path d="M72 200 L94 202 L86 232 L68 224 Z" />
          <path d="M148 200 L126 202 L134 232 L152 224 Z" />
        </MuscleRegion>

        {/* ADDUCTORS (INNER THIGHS) */}
        <MuscleRegion id="adductors" label="Inner Thighs" selectedId={selectedMuscleId} hoveredId={hoveredMuscleId} onSelect={handleSelectMuscle} onHover={setHoveredMuscleId}>
          <path d="M96 226 L108 232 L103 316 L90 310 Z" />
          <path d="M124 226 L112 232 L117 316 L130 310 Z" />
        </MuscleRegion>

        {/* QUADS */}
        <MuscleRegion id="quads" label="Quads" selectedId={selectedMuscleId} hoveredId={hoveredMuscleId} onSelect={handleSelectMuscle} onHover={setHoveredMuscleId}>
          {/* Left Quad (viewer left) */}
          <path d="M68 228 Q58 268 70 322 L92 322 Q98 272 90 232 Z" />
          {/* Right Quad */}
          <path d="M152 228 Q162 268 150 322 L128 322 Q122 272 130 232 Z" />
        </MuscleRegion>

        {/* CALVES / SHINS */}
        <MuscleRegion id="calves" label="Calves" selectedId={selectedMuscleId} hoveredId={hoveredMuscleId} onSelect={handleSelectMuscle} onHover={setHoveredMuscleId}>
          <path d="M74 344 Q64 374 74 422 L94 422 Q100 378 96 344 Z" />
          <path d="M146 344 Q156 374 146 422 L126 422 Q120 378 124 344 Z" />
        </MuscleRegion>
      </svg>
    </div>
  );

  // Reusable Back (Posterior) SVG Anatomical Figure
  const BackBodySVG = (
    <div className="flex flex-col items-center">
      <span className="text-[11px] font-bold uppercase tracking-widest text-blue-700 mb-2">
        Back View (Posterior)
      </span>
      <svg
        viewBox="0 0 220 460"
        className="w-full max-w-[230px] h-auto select-none"
        aria-label="Interactive back human muscle anatomy"
      >
        {/* Base Head & Silhouette Outline */}
        <g pointerEvents="none">
          <ellipse cx={110} cy={38} rx={20} ry={24} fill="#E2E8F0" stroke="#94A3B8" strokeWidth={1.5} />
          <path d="M98 60 Q110 64 122 60 L124 72 L96 72 Z" fill="#E2E8F0" />
          {/* Hands */}
          <ellipse cx={28} cy={238} rx={9} ry={15} fill="#E2E8F0" stroke="#94A3B8" strokeWidth={1.2} />
          <ellipse cx={192} cy={238} rx={9} ry={15} fill="#E2E8F0" stroke="#94A3B8" strokeWidth={1.2} />
          {/* Elbows */}
          <ellipse cx={47} cy={175} rx={6} ry={5} fill="#E2E8F0" />
          <ellipse cx={173} cy={175} rx={6} ry={5} fill="#E2E8F0" />
          {/* Back of knees */}
          <ellipse cx={86} cy={334} rx={11} ry={8} fill="#E2E8F0" stroke="#94A3B8" strokeWidth={1} />
          <ellipse cx={134} cy={334} rx={11} ry={8} fill="#E2E8F0" stroke="#94A3B8" strokeWidth={1} />
          {/* Heels / Feet */}
          <path d="M74 428 Q84 446 98 438 L94 422 Z" fill="#E2E8F0" stroke="#94A3B8" strokeWidth={1.2} />
          <path d="M146 428 Q136 446 122 438 L126 422 Z" fill="#E2E8F0" stroke="#94A3B8" strokeWidth={1.2} />
        </g>

        {/* NECK */}
        <MuscleRegion id="neck" label="Neck" selectedId={selectedMuscleId} hoveredId={hoveredMuscleId} onSelect={handleSelectMuscle} onHover={setHoveredMuscleId}>
          <path d="M98 58 L102 74 L118 74 L122 58 Z" />
        </MuscleRegion>

        {/* TRAPS (Diamond Posterior View) */}
        <MuscleRegion id="traps" label="Traps" selectedId={selectedMuscleId} hoveredId={hoveredMuscleId} onSelect={handleSelectMuscle} onHover={setHoveredMuscleId}>
          <path d="M98 72 Q78 82 72 90 L98 118 L110 124 L122 118 L148 90 Q142 82 122 72 Z" />
        </MuscleRegion>

        {/* REAR DELTS */}
        <MuscleRegion id="rear-delts" label="Rear Shoulders" selectedId={selectedMuscleId} hoveredId={hoveredMuscleId} onSelect={handleSelectMuscle} onHover={setHoveredMuscleId}>
          <path d="M70 88 Q56 96 56 118 L74 120 L78 96 Z" />
          <path d="M150 88 Q164 96 164 118 L146 120 L142 96 Z" />
        </MuscleRegion>

        {/* SIDE DELTS */}
        <MuscleRegion id="side-delts" label="Side Shoulders" selectedId={selectedMuscleId} hoveredId={hoveredMuscleId} onSelect={handleSelectMuscle} onHover={setHoveredMuscleId}>
          <path d="M56 94 Q46 104 46 122 L56 122 Z" />
          <path d="M164 94 Q174 104 174 122 L164 122 Z" />
        </MuscleRegion>

        {/* MID BACK / RHOMBOIDS */}
        <MuscleRegion id="mid-back" label="Mid Back" selectedId={selectedMuscleId} hoveredId={hoveredMuscleId} onSelect={handleSelectMuscle} onHover={setHoveredMuscleId}>
          <path d="M84 112 L108 124 L108 164 L88 158 Z" />
          <path d="M136 112 L112 124 L112 164 L132 158 Z" />
        </MuscleRegion>

        {/* LATS (V-taper wings) */}
        <MuscleRegion id="lats" label="Lats" selectedId={selectedMuscleId} hoveredId={hoveredMuscleId} onSelect={handleSelectMuscle} onHover={setHoveredMuscleId}>
          <path d="M68 120 L86 120 L86 178 Q72 164 68 120 Z" />
          <path d="M152 120 L134 120 L134 178 Q148 164 152 120 Z" />
        </MuscleRegion>

        {/* LOWER BACK (Erector Spinae) */}
        <MuscleRegion id="lower-back" label="Lower Back" selectedId={selectedMuscleId} hoveredId={hoveredMuscleId} onSelect={handleSelectMuscle} onHover={setHoveredMuscleId}>
          <path d="M88 162 L108 166 L108 202 L86 202 Z" />
          <path d="M132 162 L112 166 L112 202 L134 202 Z" />
        </MuscleRegion>

        {/* TRICEPS */}
        <MuscleRegion id="triceps" label="Triceps" selectedId={selectedMuscleId} hoveredId={hoveredMuscleId} onSelect={handleSelectMuscle} onHover={setHoveredMuscleId}>
          <path d="M46 126 Q38 150 40 174 L58 174 Q64 148 62 126 Z" />
          <path d="M174 126 Q182 150 180 174 L162 174 Q156 148 158 126 Z" />
        </MuscleRegion>

        {/* FOREARMS */}
        <MuscleRegion id="forearms" label="Forearms" selectedId={selectedMuscleId} hoveredId={hoveredMuscleId} onSelect={handleSelectMuscle} onHover={setHoveredMuscleId}>
          <path d="M39 178 Q31 204 26 226 L38 228 Q47 204 54 178 Z" />
          <path d="M181 178 Q189 204 194 226 L182 228 Q173 204 166 178 Z" />
        </MuscleRegion>

        {/* GLUTES */}
        <MuscleRegion id="glutes" label="Glutes" selectedId={selectedMuscleId} hoveredId={hoveredMuscleId} onSelect={handleSelectMuscle} onHover={setHoveredMuscleId}>
          <path d="M74 202 L108 204 L108 248 Q84 252 68 232 Z" />
          <path d="M146 202 L112 204 L112 248 Q136 252 152 232 Z" />
        </MuscleRegion>

        {/* HAMSTRINGS */}
        <MuscleRegion id="hamstrings" label="Hamstrings" selectedId={selectedMuscleId} hoveredId={hoveredMuscleId} onSelect={handleSelectMuscle} onHover={setHoveredMuscleId}>
          <path d="M68 240 Q62 282 70 324 L98 324 Q104 282 104 250 Z" />
          <path d="M152 240 Q158 282 150 324 L122 324 Q116 282 116 250 Z" />
        </MuscleRegion>

        {/* CALVES (Gastrocnemius diamond heads) */}
        <MuscleRegion id="calves" label="Calves" selectedId={selectedMuscleId} hoveredId={hoveredMuscleId} onSelect={handleSelectMuscle} onHover={setHoveredMuscleId}>
          <path d="M74 344 Q62 370 72 396 L76 424 L94 424 L96 396 Q104 370 96 344 Z" />
          <path d="M146 344 Q158 370 148 396 L144 424 L126 424 L124 396 Q116 370 124 344 Z" />
        </MuscleRegion>
      </svg>
    </div>
  );

  return (
    <div className="space-y-8">
      {/* Quick Muscle Filter Bar */}
      <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Target className="w-4 h-4 text-blue-600" />
            <span className="text-xs font-bold uppercase tracking-wider text-[#0F172A]">
              Tap Any Muscle on the Body Model or Choose Below ({MUSCLE_ANATOMY_DATA.length} Muscle Groups)
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg self-start">
            {(['All', 'Upper Body', 'Core', 'Lower Body'] as const).map((region) => (
              <button
                key={region}
                onClick={() => setRegionFilter(region)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                  regionFilter === region
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-blue-700'
                }`}
              >
                {region}
              </button>
            ))}
          </div>
        </div>

        {/* Clickable Muscle Chips */}
        <div className="flex flex-wrap gap-2">
          {filteredChips.map((m) => {
            const isActive = m.id === selectedMuscleId;
            return (
              <button
                key={m.id}
                onClick={() => handleSelectMuscle(m.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border ${
                  isActive
                    ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700'
                }`}
              >
                {m.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split Grid: Left = Dual Interactive Body Model, Right = Selected Muscle Workouts + Animated Player */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT: Interactive Muscle Anatomy Model */}
        <div className="lg:col-span-5 p-6 rounded-3xl bg-white border border-slate-200 shadow-sm lg:sticky lg:top-24 space-y-5">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-200">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-blue-600 block">
                Interactive Anatomy Map
              </span>
              <h3 className="text-xl font-bold font-athletic uppercase text-[#0F172A]">
                {hoveredMuscle ? hoveredMuscle.name : activeMuscle.name}
              </h3>
            </div>

            {/* Active legend */}
            <div className="flex items-center gap-3 text-[11px] text-slate-500">
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-sm bg-blue-600 inline-block" /> Selected
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-sm bg-slate-300 inline-block" /> Tap
              </span>
            </div>
          </div>

          {/* Mobile Front/Back Toggle */}
          <div className="flex sm:hidden items-center gap-1 p-1 bg-slate-100 rounded-xl">
            <button
              onClick={() => setMobileBodyView('front')}
              className={`flex-1 py-2 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors ${
                mobileBodyView === 'front' ? 'bg-blue-600 text-white' : 'text-slate-600'
              }`}
            >
              <Rotate3D className="w-3.5 h-3.5" />
              Front Body
            </button>
            <button
              onClick={() => setMobileBodyView('back')}
              className={`flex-1 py-2 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors ${
                mobileBodyView === 'back' ? 'bg-blue-600 text-white' : 'text-slate-600'
              }`}
            >
              <Rotate3D className="w-3.5 h-3.5" />
              Back Body
            </button>
          </div>

          {/* Desktop: Side-by-side Front & Back; Mobile: Selected View */}
          <div className="hidden sm:grid grid-cols-2 gap-4 items-center bg-gradient-to-b from-blue-50/40 via-white to-slate-50/70 rounded-2xl p-4 border border-slate-100">
            {FrontBodySVG}
            {BackBodySVG}
          </div>

          <div className="sm:hidden bg-gradient-to-b from-blue-50/40 via-white to-slate-50/70 rounded-2xl p-4 border border-slate-100">
            {mobileBodyView === 'front' ? FrontBodySVG : BackBodySVG}
          </div>

          {/* Selected Muscle Summary Strip */}
          <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 space-y-1.5 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-blue-900 uppercase tracking-wider flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-blue-600" />
                {activeMuscle.scientificName}
              </span>
              <span className="font-mono-numbers text-[11px] font-semibold text-blue-700">
                {activeMuscle.workouts.length} Workouts
              </span>
            </div>
            <p className="text-slate-700 leading-relaxed">{activeMuscle.functionSummary}</p>
          </div>
        </div>

        {/* RIGHT: Best Workouts + Live Animated Demo Player */}
        <div ref={detailsPanelRef} className="lg:col-span-7 space-y-6">
          {/* Selected Muscle Header */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-blue-600 uppercase tracking-wider">
                    {activeMuscle.region}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeMuscle.recommendedFrequency}</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold font-athletic uppercase text-[#0F172A] mt-1">
                  Best {activeMuscle.name} Workouts
                </h2>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 flex items-start gap-2.5">
              <Sparkles className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
              <span>
                <strong className="text-[#0F172A]">Coach Harshit's Tip:</strong> {activeMuscle.coachTip}
              </span>
            </div>
          </div>

          {/* Interactive Workout Selector Tabs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {activeMuscle.workouts.map((w, idx) => {
              const isActive = idx === selectedWorkoutIdx;
              return (
                <button
                  key={w.id}
                  onClick={() => setSelectedWorkoutIdx(idx)}
                  className={`p-4 rounded-2xl border text-left transition-all flex items-center justify-between gap-3 ${
                    isActive
                      ? 'bg-blue-600 border-blue-600 text-white shadow-md'
                      : 'bg-white border-slate-200 text-[#0F172A] hover:border-blue-400 hover:bg-blue-50/50'
                  }`}
                >
                  <div className="min-w-0 space-y-1">
                    <div className={`text-[10px] font-mono-numbers uppercase font-bold ${
                      isActive ? 'text-blue-100' : 'text-blue-600'
                    }`}>
                      {w.prescription} · {w.difficulty}
                    </div>
                    <div className="text-sm font-bold font-athletic uppercase truncate">
                      {w.name}
                    </div>
                    <div className={`text-[11px] truncate ${
                      isActive ? 'text-blue-100' : 'text-slate-500'
                    }`}>
                      {w.equipment}
                    </div>
                  </div>
                  <ChevronRight className={`w-4 h-4 shrink-0 ${
                    isActive ? 'text-white' : 'text-slate-400'
                  }`} />
                </button>
              );
            })}
          </div>

          {/* Featured Live Animated Video Player for Selected Workout */}
          <AnimatedExercisePlayer
            animationType={activeWorkout.animationType}
            exerciseName={activeWorkout.name}
            targetHead={activeWorkout.targetHead}
            photo={activeWorkout.photo}
          />

          {/* Detailed Form Breakdown Card */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                  {activeWorkout.targetHead}
                </span>
                <h3 className="text-2xl font-bold font-athletic uppercase text-[#0F172A]">
                  How to Perform: {activeWorkout.name}
                </h3>
              </div>

              <div className="text-right">
                <span className="text-[10px] uppercase tracking-wider text-slate-500 block font-semibold">
                  Recommended Volume
                </span>
                <span className="text-sm font-mono-numbers font-bold text-blue-700">
                  {activeWorkout.prescription}
                </span>
              </div>
            </div>

            {/* Meta Grid */}
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#0F172A]">
                <Dumbbell className="w-3.5 h-3.5 text-blue-600" />
                {activeWorkout.equipment}
              </span>
              <span aria-hidden="true">·</span>
              <span>Level: <strong className="text-[#0F172A]">{activeWorkout.difficulty}</strong></span>
              <span aria-hidden="true">·</span>
              <span>
                Secondary: <strong className="text-[#0F172A]">{activeWorkout.secondaryMuscles.join(', ')}</strong>
              </span>
            </div>

            {/* Step-by-Step Instructions */}
            <div className="space-y-2.5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                Step-by-Step Execution
              </h4>
              <ol className="space-y-2">
                {activeWorkout.steps.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
                    <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-700 font-mono-numbers text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Breathing & Common Mistake Callouts */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div className="p-4 rounded-xl bg-sky-50 border border-sky-200 space-y-1 text-xs">
                <span className="font-bold text-sky-800 uppercase flex items-center gap-1.5">
                  <Wind className="w-3.5 h-3.5 text-sky-600" />
                  Breathing Pattern
                </span>
                <p className="text-sky-900 leading-relaxed">{activeWorkout.breathingCue}</p>
              </div>

              <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 space-y-1 text-xs">
                <span className="font-bold text-blue-900 uppercase flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 text-blue-600" />
                  Avoid This Mistake
                </span>
                <p className="text-slate-700 leading-relaxed">{activeWorkout.commonMistake}</p>
              </div>
            </div>

            {/* Quick Checklist Footer */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span className="flex items-center gap-1.5 text-emerald-700 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Verified Biomechanics by Coach Harshit
              </span>
              <span className="font-mono-numbers">
                Use 0.5× slow-motion above to study form
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
