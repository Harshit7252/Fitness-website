import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { TrainingProgram } from '../types';
import { 
  Search, 
  Filter, 
  CheckCircle2, 
  Calendar, 
  ArrowRight, 
  Dumbbell, 
  Clock, 
  Sparkles,
  ChevronDown
} from 'lucide-react';

interface ProgramsPageProps {
  openProgramDetail: (program: TrainingProgram) => void;
}

export const ProgramsPage: React.FC<ProgramsPageProps> = ({ openProgramDetail }) => {
  const { programs, purchasedProgramIds, enrollInProgram } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high'>('featured');

  const categories = [
    'All',
    'Beginner Training',
    'Muscle Building',
    'Home Workouts',
    'Strength Training',
    'Conditioning'
  ];

  const difficulties = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  const filteredPrograms = programs.filter((p) => {
    if (!p.isPublished) return false;
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === 'All' || p.difficulty === selectedDifficulty;
    return matchesSearch && matchesCategory && matchesDifficulty;
  }).sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    return 0;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Header */}
      <div className="space-y-3">
        <span className="text-xs uppercase tracking-widest text-[#2563EB] font-bold">
          PERIODIZED SYSTEM ARCHITECTURE
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold font-athletic uppercase tracking-tight text-[#0F172A]">
          TRAINING PROGRAMS CATALOG
        </h1>
        <p className="text-sm text-[#475569] max-w-2xl leading-relaxed">
          Structured training regimens built upon progressive overload and biomechanical joint protection.
          Includes periodized splits, precise exercise sets, rep targets, and rest intervals.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Search Input */}
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-[#475569] absolute left-3.5 top-3.5" />
            <input
              type="text"
              placeholder="Search by program name or keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#FFFFFF] border border-[#E2E8F0] focus:border-[#2563EB] rounded-lg pl-10 pr-4 py-2.5 text-xs sm:text-sm text-[#0F172A] placeholder:text-slate-500 outline-none"
            />
          </div>

          {/* Difficulty Dropdown */}
          <div className="md:col-span-3">
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="w-full bg-[#FFFFFF] border border-[#E2E8F0] focus:border-[#2563EB] rounded-lg px-3.5 py-2.5 text-xs sm:text-sm text-[#0F172A] outline-none cursor-pointer"
            >
              {difficulties.map((diff) => (
                <option key={diff} value={diff} className="bg-[#F8FAFC]">
                  {diff === 'All' ? 'All Difficulties' : `${diff} Level`}
                </option>
              ))}
            </select>
          </div>

          {/* Sort By Dropdown */}
          <div className="md:col-span-4">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full bg-[#FFFFFF] border border-[#E2E8F0] focus:border-[#2563EB] rounded-lg px-3.5 py-2.5 text-xs sm:text-sm text-[#0F172A] outline-none cursor-pointer"
            >
              <option value="featured" className="bg-[#F8FAFC]">Sort: Featured First</option>
              <option value="price-low" className="bg-[#F8FAFC]">Price: Low to High</option>
              <option value="price-high" className="bg-[#F8FAFC]">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Category Horizontal Selectors */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#E2E8F0]">
          <span className="text-xs text-[#475569] mr-2">Category:</span>
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  isSelected
                    ? 'bg-[#2563EB] text-white shadow'
                    : 'bg-[#FFFFFF] border border-[#E2E8F0] text-[#475569] hover:text-blue-700 hover:border-blue-400'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Program Grid */}
      {filteredPrograms.length === 0 ? (
        <div className="p-16 text-center rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
          <Dumbbell className="w-10 h-10 text-[#475569] mx-auto" />
          <h3 className="text-base font-bold text-[#0F172A] uppercase font-athletic">No Programs Match Your Criteria</h3>
          <p className="text-xs text-[#475569]">
            Try adjusting your search terms or clearing the selected category filters.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
              setSelectedDifficulty('All');
            }}
            className="px-4 py-2 bg-[#FFFFFF] border border-[#E2E8F0] text-xs font-semibold text-[#0F172A] rounded-lg hover:border-[#2563EB]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPrograms.map((prog) => {
            const isPurchased = purchasedProgramIds.includes(prog.id);

            return (
              <div
                key={prog.id}
                className="rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-[#2563EB] overflow-hidden flex flex-col justify-between transition-all group"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-900/50">
                    <img
                      src={prog.image}
                      alt={prog.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-white/95 shadow-sm backdrop-blur-md px-2.5 py-1 rounded text-[11px] font-semibold text-[#0F172A] border border-[#E2E8F0]">
                      {prog.category}
                    </div>

                    {isPurchased && (
                      <div className="absolute top-3 right-3 bg-emerald-50 backdrop-blur-md border border-emerald-600 px-2.5 py-1 rounded text-[11px] font-bold text-emerald-800">
                        Enrolled
                      </div>
                    )}
                  </div>

                  <div className="p-6 space-y-4">
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-[#475569] font-semibold">
                        {prog.durationWeeks} Weeks · {prog.frequencyPerWeek}x Weekly · {prog.difficulty}
                      </span>
                      <h3 className="text-xl font-bold font-athletic uppercase text-[#0F172A] mt-1 group-hover:text-[#2563EB] transition-colors">
                        {prog.title}
                      </h3>
                    </div>

                    <p className="text-xs text-[#475569] line-clamp-3 leading-relaxed">
                      {prog.description}
                    </p>

                    <div className="space-y-1.5 pt-2 border-t border-[#E2E8F0] text-xs text-slate-700">
                      {prog.features.slice(0, 3).map((feat, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
                          <span className="truncate">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0 border-t border-[#E2E8F0] mt-4 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase text-[#475569] block">Investment</span>
                    <span className="text-lg font-bold font-mono-numbers text-[#0F172A]">
                      ₹{prog.price.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => openProgramDetail(prog)}
                      className="px-4 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors flex items-center gap-1.5 shadow"
                    >
                      <span>Explore</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
