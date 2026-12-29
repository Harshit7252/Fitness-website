import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  ArrowRight, 
  Dumbbell, 
  Video, 
  BookOpen, 
  Sparkles, 
  ShoppingBag, 
  Apple, 
  CheckCircle2, 
  Calendar,
  Award,
  ChevronRight,
  ShieldCheck,
  Zap,
  Target,
  Flame,
  ArrowUpRight
} from 'lucide-react';
import { Product, TrainingProgram, Certification } from '../types';
import { MuscleAnatomyExplorer } from '../components/MuscleAnatomyExplorer';

interface HomePageProps {
  setCurrentTab: (tab: string) => void;
  openBooking: (serviceId?: string) => void;
  openCertificate: (cert: Certification) => void;
  openProductDetail: (product: Product) => void;
  openProgramDetail: (program: TrainingProgram) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  setCurrentTab,
  openBooking,
  openCertificate,
  openProductDetail,
  openProgramDetail
}) => {
  const { 
    trainerProfile, 
    programs, 
    products, 
    certifications, 
    testimonials, 
    transformations,
    addToCart 
  } = useApp();

  const featuredPrograms = programs.slice(0, 3);
  const featuredProducts = products.slice(0, 3);
  const previewCerts = certifications.slice(0, 2);
  const approvedTestimonials = testimonials.filter((t) => t.approved).slice(0, 2);

  return (
    <div className="space-y-24 pb-20">
      {/* 1. HERO SECTION (Crisp White & Blue Athletic Layout) */}
      <section className="relative pt-8 sm:pt-14 pb-12 overflow-hidden bg-gradient-to-b from-blue-50/70 via-white to-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Value Proposition & CTAs */}
            <div className="lg:col-span-7 space-y-6">
              <div className="text-xs uppercase tracking-widest text-[#2563EB] font-bold">
                SCIENCE-BASED STRENGTH & CONDITIONING
              </div>

              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold font-athletic uppercase tracking-tight text-[#0F172A] leading-[1.02] text-balance">
                BUILD YOUR STRONGER SELF.
              </h1>

              <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-xl">
                Train with purpose. Build strength. Improve performance. Create a lifestyle you can sustain.
                No gimmicks or extreme fad diets — just disciplined biomechanics and progressive overload.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <button
                  onClick={() => openBooking()}
                  className="px-7 py-4 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs sm:text-sm font-bold uppercase tracking-wider rounded-lg transition-all shadow-xl active:scale-95 flex items-center justify-center gap-2"
                >
                  <span>START YOUR FITNESS JOURNEY</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => setCurrentTab('anatomy')}
                  className="px-7 py-4 bg-white hover:bg-blue-50 border-2 border-blue-600 text-blue-700 text-xs sm:text-sm font-bold uppercase tracking-wider rounded-lg transition-all flex items-center justify-center gap-2 shadow-xs"
                >
                  <span>EXPLORE MUSCLE MAP</span>
                  <ChevronRight className="w-4 h-4 text-blue-600" />
                </button>
              </div>

              {/* Trust Indicators (Quiet metadata with typographic separators, strictly no pill clutter) */}
              <div className="pt-6 border-t border-[#E2E8F0] flex flex-wrap items-center gap-3 text-xs sm:text-sm text-[#475569]">
                <span className="text-[#0F172A] font-medium">Personalized 1-on-1 Coaching</span>
                <span className="text-slate-600" aria-hidden="true">·</span>
                <span className="text-[#0F172A] font-medium">Structured Workout Programs</span>
                <span className="text-slate-600" aria-hidden="true">·</span>
                <span className="text-[#0F172A] font-medium">Exercise Biomechanics Education</span>
              </div>
            </div>

            {/* Right Column: Hero Visual Container */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[4/5] sm:aspect-square lg:aspect-[4/5] rounded-2xl overflow-hidden border border-[#E2E8F0] bg-[#F8FAFC] shadow-2xl group">
                <img
                  src={trainerProfile.heroImage}
                  alt="Coach Harshit Tyagi"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top filter brightness-95 group-hover:scale-105 transition-transform duration-700 ease-out"
                />

                {/* Subtle scrim overlay at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/60 via-transparent to-transparent opacity-60" />

                {/* Athlete tag badge */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-white/95 shadow-sm backdrop-blur-md border border-[#E2E8F0] text-[#0F172A]">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-[#475569] block">
                        Head Strength Coach
                      </span>
                      <h4 className="text-base font-bold font-athletic uppercase text-[#0F172A]">
                        {trainerProfile.name}
                      </h4>
                    </div>
                    <span className="text-xs text-emerald-600 border border-emerald-200 bg-emerald-50 px-2 py-1 rounded font-mono-numbers">
                      Accepting Clients
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 1B. INTERACTIVE MUSCLE ANATOMY EXPLORER SPOTLIGHT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-widest text-blue-600 font-bold">
              INTERACTIVE ANATOMY & ANIMATED DEMOS
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-athletic uppercase tracking-tight text-[#0F172A]">
              TAP ANY MUSCLE TO LEARN THE BEST WORKOUTS
            </h2>
            <p className="text-sm text-slate-600 max-w-2xl leading-relaxed">
              Select any body part across the front or back anatomy model to view science-backed exercises with live animated step-by-step form demonstrations.
            </p>
          </div>
          <button
            onClick={() => setCurrentTab('anatomy')}
            className="text-xs font-bold uppercase tracking-wider text-blue-600 hover:text-blue-800 flex items-center gap-1.5 transition-colors shrink-0"
          >
            <span>Open Full-Screen Map</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <MuscleAnatomyExplorer initialMuscle="chest" />
      </section>

      {/* 2. SERVICES OVERVIEW (6 Cards) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-3 mb-12">
          <span className="text-xs uppercase tracking-widest text-[#2563EB] font-bold">
            SERVICES & EXPERTISE
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-athletic uppercase tracking-tight text-[#0F172A]">
            COMPREHENSIVE ATHLETIC ARCHITECTURE
          </h2>
          <p className="text-sm text-[#475569] max-w-xl leading-relaxed">
            Every client works with a tailored protocol designed around biomechanics, lifestyle constraints, and sustainable progressive overload.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Service 1 */}
          <div className="p-7 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-[#2563EB] transition-all flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] flex items-center justify-center text-[#2563EB]">
                <Dumbbell className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-athletic uppercase text-[#0F172A]">
                1-on-1 Personal Training
              </h3>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                Direct in-person training in New Delhi / NCR. Complete form evaluation, tempo enforcement, and load management under attentive coaching.
              </p>
              <ul className="space-y-2 text-xs text-slate-700 pt-2 border-t border-[#E2E8F0]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>Real-time biomechanical correction</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>Customized warm-up & recovery prep</span>
                </li>
              </ul>
            </div>
            <button
              onClick={() => openBooking('srv-1')}
              className="mt-6 w-full py-2.5 bg-slate-50 hover:bg-[#2563EB] text-[#0F172A] hover:text-white text-xs font-bold uppercase tracking-wider rounded-lg border border-slate-200 hover:border-transparent transition-all flex items-center justify-center gap-2"
            >
              <span>Book In-Person Session</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Service 2 */}
          <div className="p-7 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-[#2563EB] transition-all flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] flex items-center justify-center text-[#2563EB]">
                <Video className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-athletic uppercase text-[#0F172A]">
                Online Fitness Coaching
              </h3>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                Global remote coaching with weekly video calls, detailed lifting footage audits, progressive volume adjustments, and continuous accountability.
              </p>
              <ul className="space-y-2 text-xs text-slate-700 pt-2 border-t border-[#E2E8F0]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>Weekly progress & metric evaluations</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>Direct WhatsApp messaging support</span>
                </li>
              </ul>
            </div>
            <button
              onClick={() => openBooking('srv-2')}
              className="mt-6 w-full py-2.5 bg-slate-50 hover:bg-[#2563EB] text-[#0F172A] hover:text-white text-xs font-bold uppercase tracking-wider rounded-lg border border-slate-200 hover:border-transparent transition-all flex items-center justify-center gap-2"
            >
              <span>Book Online Consultation</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Service 3 */}
          <div className="p-7 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-[#2563EB] transition-all flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] flex items-center justify-center text-[#2563EB]">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-athletic uppercase text-[#0F172A]">
                Customized Workout Plans
              </h3>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                Periodized training plans calibrated to your individual limb levers, equipment availability (home or commercial gym), and target frequency.
              </p>
              <ul className="space-y-2 text-xs text-slate-700 pt-2 border-t border-[#E2E8F0]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>Full 8–12 week progressive cycles</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>RPE and load progression logs</span>
                </li>
              </ul>
            </div>
            <button
              onClick={() => setCurrentTab('programs')}
              className="mt-6 w-full py-2.5 bg-slate-50 hover:bg-[#2563EB] text-[#0F172A] hover:text-white text-xs font-bold uppercase tracking-wider rounded-lg border border-slate-200 hover:border-transparent transition-all flex items-center justify-center gap-2"
            >
              <span>View Training Catalog</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Service 4 */}
          <div className="p-7 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-[#2563EB] transition-all flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] flex items-center justify-center text-[#2563EB]">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-athletic uppercase text-[#0F172A]">
                Workout Technique Education
              </h3>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                Free and structured workout splits (2-Day, 3-Day, 4-Day full body & 6-Day Push-Pull-Legs) complete with realistic exercise demonstrations, set/rep prescriptions, and biomechanical cues.
              </p>
              <ul className="space-y-2 text-xs text-slate-700 pt-2 border-t border-[#E2E8F0]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>Beginner 2, 3, 4-Day & 6-Day PPL splits</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>Realistic form photography for every exercise</span>
                </li>
              </ul>
            </div>
            <button
              onClick={() => setCurrentTab('workouts')}
              className="mt-6 w-full py-2.5 bg-slate-50 hover:bg-[#2563EB] text-[#0F172A] hover:text-white text-xs font-bold uppercase tracking-wider rounded-lg border border-slate-200 hover:border-transparent transition-all flex items-center justify-center gap-2"
            >
              <span>Explore Workout Splits</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Service 5 */}
          <div className="p-7 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-[#2563EB] transition-all flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] flex items-center justify-center text-[#2563EB]">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-athletic uppercase text-[#0F172A]">
                Fitness Products & Gear
              </h3>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                Tested heavy-duty resistance bands, wrist wraps, stainless steel shaker bottles, and verified digital PDF movement guides shipped across India.
              </p>
              <ul className="space-y-2 text-xs text-slate-700 pt-2 border-t border-[#E2E8F0]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>Commercial athlete-grade durability</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>Transparent INR pricing & free shipping</span>
                </li>
              </ul>
            </div>
            <button
              onClick={() => setCurrentTab('shop')}
              className="mt-6 w-full py-2.5 bg-slate-50 hover:bg-[#2563EB] text-[#0F172A] hover:text-white text-xs font-bold uppercase tracking-wider rounded-lg border border-slate-200 hover:border-transparent transition-all flex items-center justify-center gap-2"
            >
              <span>Visit Online Store</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Service 6: Nutrition Guidance (Within Scope of Practice Notice) */}
          <div className="p-7 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-[#2563EB] transition-all flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] flex items-center justify-center text-[#2563EB]">
                <Apple className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-athletic uppercase text-[#0F172A]">
                Nutritional Frameworks
              </h3>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                Evidence-based dietary habits, protein optimization, caloric budgeting, and hydration principles delivered strictly within personal training scope of practice.
              </p>
              <ul className="space-y-2 text-xs text-slate-700 pt-2 border-t border-[#E2E8F0]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>Habit-based adherence systems</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>Non-medical dietary education</span>
                </li>
              </ul>
            </div>
            <button
              onClick={() => openBooking('srv-4')}
              className="mt-6 w-full py-2.5 bg-slate-50 hover:bg-[#2563EB] text-[#0F172A] hover:text-white text-xs font-bold uppercase tracking-wider rounded-lg border border-slate-200 hover:border-transparent transition-all flex items-center justify-center gap-2"
            >
              <span>Goal Consultation</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 3. FEATURED TRAINING PROGRAMS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-widest text-[#2563EB] font-bold">
              CURATED PROTOCOLS
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-athletic uppercase tracking-tight text-[#0F172A]">
              FEATURED TRAINING PROGRAMS
            </h2>
          </div>
          <button
            onClick={() => setCurrentTab('programs')}
            className="text-xs font-bold uppercase tracking-wider text-[#0F172A] hover:text-[#2563EB] flex items-center gap-1.5 transition-colors"
          >
            <span>View All Programs ({programs.length})</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredPrograms.map((program) => (
            <div
              key={program.id}
              className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between group hover:border-[#2563EB] transition-all"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-900/40">
                  <img
                    src={program.image}
                    alt={program.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-white/95 shadow-sm backdrop-blur-md px-2.5 py-1 rounded text-[11px] font-semibold text-[#0F172A] border border-[#E2E8F0]">
                    {program.category}
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-[#475569] font-semibold">
                      {program.durationWeeks} Weeks · {program.frequencyPerWeek} Days/Week · {program.difficulty}
                    </span>
                    <h3 className="text-xl font-bold font-athletic uppercase text-[#0F172A] mt-1 group-hover:text-[#2563EB] transition-colors">
                      {program.title}
                    </h3>
                  </div>

                  <p className="text-xs text-[#475569] line-clamp-3 leading-relaxed">
                    {program.description}
                  </p>

                  <div className="space-y-1.5 pt-2 border-t border-[#E2E8F0] text-xs text-slate-700">
                    {program.features.slice(0, 2).map((feat, idx) => (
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
                  <span className="text-[10px] uppercase text-[#475569] block">One-time Access</span>
                  <span className="text-lg font-bold font-mono-numbers text-[#0F172A]">
                    ₹{program.price.toLocaleString('en-IN')}
                  </span>
                </div>

                <button
                  onClick={() => openProgramDetail(program)}
                  className="px-4 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors flex items-center gap-1.5 shadow"
                >
                  <span>View Program</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. FEATURED PRODUCTS (STORE SHOWCASE) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-widest text-[#2563EB] font-bold">
              ATHLETE ESSENTIALS
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-athletic uppercase tracking-tight text-[#0F172A]">
              EQUIPMENT & ACCESSORIES
            </h2>
          </div>
          <button
            onClick={() => setCurrentTab('shop')}
            className="text-xs font-bold uppercase tracking-wider text-[#0F172A] hover:text-[#2563EB] flex items-center gap-1.5 transition-colors"
          >
            <span>Visit Full Store ({products.length})</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.map((product) => (
            <div
              key={product.id}
              className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between group hover:border-[#2563EB] transition-all"
            >
              <div>
                <div 
                  onClick={() => openProductDetail(product)}
                  className="relative aspect-square overflow-hidden bg-slate-900/50 cursor-pointer"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {product.discountPrice && (
                    <div className="absolute top-3 left-3 bg-[#2563EB] text-white px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">
                      Save ₹{(product.price - product.discountPrice).toLocaleString('en-IN')}
                    </div>
                  )}
                  <div className="absolute bottom-3 right-3 bg-white/95 shadow-sm backdrop-blur-md px-2 py-0.5 rounded text-[10px] font-mono-numbers text-slate-700 border border-[#E2E8F0]">
                    Stock: {product.stock} units
                  </div>
                </div>

                <div className="p-6 space-y-2">
                  <span className="text-[11px] uppercase tracking-wider text-[#475569] font-semibold">
                    {product.category} · SKU: {product.sku}
                  </span>
                  <h3 
                    onClick={() => openProductDetail(product)}
                    className="text-base font-bold font-athletic uppercase text-[#0F172A] line-clamp-1 cursor-pointer hover:text-[#2563EB] transition-colors"
                  >
                    {product.name}
                  </h3>
                  <p className="text-xs text-[#475569] line-clamp-2 leading-relaxed">
                    {product.description}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 border-t border-[#E2E8F0] mt-4 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold font-mono-numbers text-[#0F172A]">
                      ₹{(product.discountPrice ?? product.price).toLocaleString('en-IN')}
                    </span>
                    {product.discountPrice && (
                      <span className="text-xs text-[#475569] line-through font-mono-numbers">
                        ₹{product.price.toLocaleString('en-IN')}
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] text-emerald-600 font-semibold">In Stock & Verified</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => openProductDetail(product)}
                    className="p-2.5 rounded-lg border border-[#E2E8F0] hover:border-blue-400 text-slate-700 hover:text-blue-700 transition-colors"
                    title="View Product Details"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => addToCart(product, 1)}
                    className="px-4 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors flex items-center gap-1.5 shadow"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Add to Cart</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. WHY TRAIN WITH HARSHIT? */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white border border-slate-200 shadow-sm p-8 sm:p-14 relative overflow-hidden">
          <div className="max-w-2xl space-y-3 mb-12">
            <span className="text-xs uppercase tracking-widest text-[#2563EB] font-bold">
              THE HARSHIT DIFFERENCE
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold font-athletic uppercase tracking-tight text-[#0F172A]">
              WHY TRAIN WITH HARSHIT?
            </h2>
            <p className="text-sm text-[#475569] leading-relaxed">
              We reject the toxic culture of arbitrary starvation diets and reckless ego lifting. Here is how our coaching protects your joints and builds physical resilience.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Coach Portrait Feature */}
            <div className="lg:col-span-4">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-[#E2E8F0] bg-[#FFFFFF] shadow-2xl group">
                <img
                  src="/assets/aistudio/WhatsApp_Image_2026-12-29_at_1.51.59_PM_8bf84892.jpeg"
                  alt="Coach Harshit Tyagi"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top filter brightness-95 group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/60 via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-5 left-5 right-5 p-3.5 rounded-xl bg-white/95 shadow-sm backdrop-blur-md border border-[#E2E8F0]">
                  <span className="text-[10px] uppercase font-bold text-[#2563EB] block">
                    FOUNDER & COACH
                  </span>
                  <h4 className="text-base font-bold font-athletic uppercase text-[#0F172A]">
                    HARSHIT TYAGI
                  </h4>
                  <span className="text-[11px] text-[#475569]">
                    Biomechanics & Strength Conditioning
                  </span>
                </div>
              </div>
            </div>

            {/* 6 Core Pillars Grid */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] space-y-2">
                <span className="text-sm font-bold text-[#2563EB] font-mono-numbers">01.</span>
                <h4 className="text-base font-bold font-athletic uppercase text-[#0F172A]">
                  Structured Training Approach
                </h4>
                <p className="text-xs text-[#475569] leading-relaxed">
                  Every exercise has a clear biomechanical purpose and volume prescription. You never guess what to lift or how many reps to perform.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] space-y-2">
                <span className="text-sm font-bold text-[#2563EB] font-mono-numbers">02.</span>
                <h4 className="text-base font-bold font-athletic uppercase text-[#0F172A]">
                  Strict Biomechanical Form
                </h4>
                <p className="text-xs text-[#475569] leading-relaxed">
                  We calibrate exercise selection around your skeletal proportions. Full range of motion and joint longevity always supersede gym ego.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] space-y-2">
                <span className="text-sm font-bold text-[#2563EB] font-mono-numbers">03.</span>
                <h4 className="text-base font-bold font-athletic uppercase text-[#0F172A]">
                  Data-Driven Overload
                </h4>
                <p className="text-xs text-[#475569] leading-relaxed">
                  Systematic tracking of loads, sets, and RPE ensures constant neuromuscular adaptation and minimizes stagnation plateaus.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] space-y-2">
                <span className="text-sm font-bold text-[#2563EB] font-mono-numbers">04.</span>
                <h4 className="text-base font-bold font-athletic uppercase text-[#0F172A]">
                  Fitness & Movement Education
                </h4>
                <p className="text-xs text-[#475569] leading-relaxed">
                  The objective is your independence. You will learn the physiology of warm-ups, bar speed, and nutritional budgeting.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] space-y-2">
                <span className="text-sm font-bold text-[#2563EB] font-mono-numbers">05.</span>
                <h4 className="text-base font-bold font-athletic uppercase text-[#0F172A]">
                  Honest Ethical Standards
                </h4>
                <p className="text-xs text-[#475569] leading-relaxed">
                  We do not sell scam supplements or fabricate quick-fix 30-day miracle transformations. Everything we do is transparent.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] space-y-2">
                <span className="text-sm font-bold text-[#2563EB] font-mono-numbers">06.</span>
                <h4 className="text-base font-bold font-athletic uppercase text-[#0F172A]">
                  Personalized Accountability
                </h4>
                <p className="text-xs text-[#475569] leading-relaxed">
                  Direct access to Coach Harshit ensures adjustments happen quickly whenever life, work stress, or travel disruptions occur.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. COACHING PROCESS (4-Step Timeline) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-2 mb-14">
          <span className="text-xs uppercase tracking-widest text-[#2563EB] font-bold">
            STEP-BY-STEP BLUEPRINT
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-athletic uppercase tracking-tight text-[#0F172A]">
            THE 4-STEP COACHING PROCESS
          </h2>
          <p className="text-sm text-[#475569] max-w-lg mx-auto">
            From initial consultation to measurable physical progression, here is how we work together.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3 relative">
            <span className="text-3xl font-bold font-athletic text-[#2563EB]">01</span>
            <h4 className="text-base font-bold font-athletic uppercase text-[#0F172A]">
              Choose Your Goal
            </h4>
            <p className="text-xs text-[#475569] leading-relaxed">
              Identify whether you seek barbell strength, muscle hypertrophy, fat loss, or movement rehabilitation.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3 relative">
            <span className="text-3xl font-bold font-athletic text-[#2563EB]">02</span>
            <h4 className="text-base font-bold font-athletic uppercase text-[#0F172A]">
              Book a Consultation
            </h4>
            <p className="text-xs text-[#475569] leading-relaxed">
              Pick an available date and time slot in Asia/Kolkata for a comprehensive 1-on-1 strategy call with Harshit.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3 relative">
            <span className="text-3xl font-bold font-athletic text-[#2563EB]">03</span>
            <h4 className="text-base font-bold font-athletic uppercase text-[#0F172A]">
              Receive Your Plan
            </h4>
            <p className="text-xs text-[#475569] leading-relaxed">
              Get an individual periodized weekly schedule, exercise selection, video demos, and nutritional parameters.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3 relative">
            <span className="text-3xl font-bold font-athletic text-[#2563EB]">04</span>
            <h4 className="text-base font-bold font-athletic uppercase text-[#0F172A]">
              Track Your Progress
            </h4>
            <p className="text-xs text-[#475569] leading-relaxed">
              Log your training, submit weekly lifting footage for form audits, and celebrate tangible athletic milestones.
            </p>
          </div>
        </div>
      </section>

      {/* 7. CERTIFICATIONS PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white border border-slate-200 shadow-sm p-8 sm:p-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8">
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-widest text-[#2563EB] font-bold flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>QUALIFIED TO GUIDE. COMMITTED TO GROW.</span>
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold font-athletic uppercase tracking-tight text-[#0F172A]">
                VERIFIED PROFESSIONAL ACCREDITATIONS
              </h2>
            </div>
            <button
              onClick={() => setCurrentTab('certifications')}
              className="px-5 py-2.5 rounded-lg bg-[#F8FAFC] hover:bg-[#E0F2FE] border border-[#E2E8F0] hover:border-blue-500 text-[#0F172A] text-xs font-semibold uppercase tracking-wider transition-colors shrink-0"
            >
              View All Certifications
            </button>
          </div>

          {previewCerts.length === 0 ? (
            <div className="p-8 text-center text-xs text-[#475569] border border-dashed border-[#E2E8F0] rounded-xl">
              No certifications uploaded yet. Only genuine credentials entered by the administrator will be shown here.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {previewCerts.map((cert) => (
                <div
                  key={cert.id}
                  onClick={() => openCertificate(cert)}
                  className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-[#2563EB] cursor-pointer transition-all flex items-start gap-4"
                >
                  <img
                    src={cert.image}
                    alt={cert.title}
                    referrerPolicy="no-referrer"
                    className="w-20 h-20 rounded-xl object-cover shrink-0 border border-[#E2E8F0]"
                  />
                  <div className="space-y-1 min-w-0">
                    <span className="text-[11px] uppercase tracking-wider text-[#475569] font-semibold block truncate">
                      {cert.issuingOrg}
                    </span>
                    <h4 className="text-base font-bold font-athletic uppercase text-[#0F172A] truncate">
                      {cert.title}
                    </h4>
                    <p className="text-xs text-[#475569] line-clamp-2">
                      {cert.description}
                    </p>
                    <span className="text-[11px] text-[#2563EB] font-semibold inline-flex items-center gap-1 pt-1">
                      <span>Click to verify credential</span>
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 8. CLIENT TRANSFORMATION & TESTIMONIAL PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Transformation Photos Showcase */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-widest text-[#2563EB] font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>PROVEN ATHLETIC RESULTS</span>
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold font-athletic uppercase tracking-tight text-[#0F172A]">
                CLIENT TRANSFORMATION GALLERY
              </h2>
            </div>
            <button
              onClick={() => setCurrentTab('transformations')}
              className="text-xs font-bold uppercase tracking-wider text-[#0F172A] hover:text-[#2563EB] flex items-center gap-1.5 transition-colors"
            >
              <span>View All Transformations ({transformations.length})</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {transformations.map((trans) => (
              <div
                key={trans.id}
                onClick={() => setCurrentTab('transformations')}
                className="rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-[#2563EB] overflow-hidden flex flex-col justify-between transition-all cursor-pointer group"
              >
                <div className="relative aspect-square overflow-hidden bg-slate-900/60">
                  <img
                    src={trans.afterImage}
                    alt={trans.clientName}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain sm:object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-95"
                  />
                  <div className="absolute top-3 left-3 bg-white/95 shadow-sm backdrop-blur-md px-2.5 py-1 rounded text-[11px] font-semibold text-emerald-600 border border-[#E2E8F0] flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Verified Result</span>
                  </div>
                  <div className="absolute bottom-3 right-3 bg-white/95 shadow-sm backdrop-blur-md px-2 py-0.5 rounded text-[10px] font-mono-numbers text-[#0F172A] border border-[#E2E8F0]">
                    {trans.timePeriod}
                  </div>
                </div>

                <div className="p-5 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <h3 className="text-base font-bold font-athletic uppercase text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                      {trans.clientName}
                    </h3>
                    <span className="text-[11px] text-[#2563EB] font-semibold">
                      {trans.goal}
                    </span>
                  </div>
                  <p className="text-xs text-[#475569] line-clamp-2 leading-relaxed">
                    "{trans.story}"
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Customer Testimonials */}
        <div className="pt-6 border-t border-[#E2E8F0]">
          <h3 className="text-xl font-bold font-athletic uppercase text-[#0F172A] mb-6">
            What Clients Say
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {approvedTestimonials.map((t) => (
              <div
                key={t.id}
                className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-[#475569]">
                    <span className="font-semibold text-[#0F172A]">{t.clientName}</span>
                    <span className="font-mono-numbers">{t.timePeriod}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic">
                    "{t.quote}"
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-xs">
                  <span className="text-[#475569]">Goal: {t.goal}</span>
                  {t.verified && (
                    <span className="text-emerald-600 flex items-center gap-1 text-[11px] font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Verified Client</span>
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FINAL CTA SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-blue-600 via-blue-700 to-[#0F172A] p-10 sm:p-16 text-center space-y-6 relative overflow-hidden shadow-xl">
          <div className="space-y-3 max-w-2xl mx-auto">
            <span className="text-xs uppercase tracking-widest text-blue-200 font-bold">
              COMMITTED TO PROGRESS
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold font-athletic uppercase tracking-tight text-white">
              YOUR NEXT LEVEL STARTS HERE.
            </h2>
            <p className="text-sm sm:text-base text-blue-100 leading-relaxed">
              Build better habits, train with a plan, and make progress one session at a time.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              onClick={() => openBooking()}
              className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-blue-50 text-blue-700 text-xs sm:text-sm font-bold uppercase tracking-wider rounded-lg transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Personal Training</span>
            </button>

            <button
              onClick={() => setCurrentTab('programs')}
              className="w-full sm:w-auto px-8 py-4 bg-blue-500/20 hover:bg-blue-500/35 border border-blue-300/60 text-white text-xs sm:text-sm font-bold uppercase tracking-wider rounded-lg transition-all flex items-center justify-center gap-2"
            >
              <span>Explore Programs</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
