import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Award, 
  Dumbbell, 
  CheckCircle2, 
  Calendar, 
  Mail, 
  Phone, 
  MapPin, 
  ArrowRight,
  ShieldCheck,
  Instagram,
  Youtube
} from 'lucide-react';

interface AboutPageProps {
  openBooking: () => void;
  setCurrentTab: (tab: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ openBooking, setCurrentTab }) => {
  const { trainerProfile, certifications } = useApp();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-20">
      {/* Intro Header */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Portrait */}
        <div className="lg:col-span-5 relative">
          <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-[#E2E8F0] bg-[#F8FAFC] shadow-2xl">
            <img
              src={trainerProfile.portraitImage}
              alt={trainerProfile.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top filter brightness-95"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#FFFFFF] via-transparent to-transparent opacity-60" />
            
            <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-white/95 shadow-sm backdrop-blur-md border border-[#E2E8F0] text-[#0F172A]">
              <span className="text-[11px] uppercase tracking-wider text-[#2563EB] font-semibold block">
                Lead Strength Coach & Founder
              </span>
              <h3 className="text-xl font-bold font-athletic uppercase text-[#0F172A]">
                {trainerProfile.name}
              </h3>
              <p className="text-xs text-[#475569] mt-1">
                {trainerProfile.location}
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Bio & Core Philosophy */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-widest text-[#2563EB] font-bold">
              ABOUT COACH HARSHIT
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold font-athletic uppercase tracking-tight text-[#0F172A]">
              DEDICATED TO MOVEMENT MASTERY & SUSTAINABLE STRENGTH
            </h1>
          </div>

          <p className="text-base text-slate-700 leading-relaxed">
            {trainerProfile.bio}
          </p>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
            <h4 className="text-xs uppercase tracking-wider text-[#2563EB] font-bold">
              Core Training Philosophy
            </h4>
            <p className="text-sm text-slate-800 leading-relaxed italic">
              "{trainerProfile.philosophy}"
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
            <h4 className="text-xs uppercase tracking-wider text-[#2563EB] font-bold">
              Training Methodology
            </h4>
            <p className="text-sm text-slate-700 leading-relaxed">
              {trainerProfile.methodology}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={openBooking}
              className="px-6 py-3.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors flex items-center gap-2 shadow-lg"
            >
              <Calendar className="w-4 h-4" />
              <span>Book a 1-on-1 Session</span>
            </button>
            <button
              onClick={() => setCurrentTab('certifications')}
              className="px-6 py-3.5 bg-[#F8FAFC] hover:bg-[#E0F2FE] border border-[#E2E8F0] text-[#0F172A] text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors flex items-center gap-2"
            >
              <Award className="w-4 h-4 text-emerald-600" />
              <span>View Verified Certifications</span>
            </button>
            <a
              href={trainerProfile.instagramUrl || "https://www.instagram.com/trainbyharshit?srtk=YzRsbjJ2NW5zY2pl"}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-3.5 bg-[#F8FAFC] hover:bg-[#E0F2FE] border border-[#E2E8F0] hover:border-[#2563EB] text-[#0F172A] text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors flex items-center gap-2"
            >
              <Instagram className="w-4 h-4 text-[#2563EB]" />
              <span>Follow @trainbyharshit</span>
            </a>
          </div>

          <div className="pt-4 border-t border-[#E2E8F0] flex flex-wrap items-center gap-6 text-xs text-[#475569]">
            <a href={`mailto:${trainerProfile.contactEmail}`} className="flex items-center gap-2 hover:text-blue-700 transition-colors">
              <Mail className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>{trainerProfile.contactEmail}</span>
            </a>
            <a href={`tel:${trainerProfile.contactPhone.replace(/\s+/g, '')}`} className="flex items-center gap-2 hover:text-blue-700 transition-colors">
              <Phone className="w-3.5 h-3.5 text-[#2563EB]" />
              <span className="font-mono-numbers">{trainerProfile.contactPhone}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Specializations & Values */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Specializations */}
        <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
          <div className="space-y-1">
            <span className="text-xs uppercase tracking-widest text-[#2563EB] font-bold">
              FOCUSED PROFICIENCIES
            </span>
            <h3 className="text-2xl font-bold font-athletic uppercase text-[#0F172A]">
              AREAS OF SPECIALIZATION
            </h3>
          </div>

          <div className="space-y-3">
            {trainerProfile.specializations.map((spec, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] flex items-center gap-3 text-sm text-slate-800"
              >
                <div className="w-2 h-2 rounded-full bg-[#2563EB]" />
                <span className="font-medium">{spec}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Coaching Values */}
        <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
          <div className="space-y-1">
            <span className="text-xs uppercase tracking-widest text-[#2563EB] font-bold">
              ETHICAL FOUNDATION
            </span>
            <h3 className="text-2xl font-bold font-athletic uppercase text-[#0F172A]">
              COACHING VALUES & CONDUCT
            </h3>
          </div>

          <div className="space-y-4">
            {trainerProfile.coachingValues.map((val, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] space-y-1">
                <h4 className="text-sm font-bold text-[#0F172A] uppercase font-athletic">
                  {val.title}
                </h4>
                <p className="text-xs text-[#475569] leading-relaxed">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Accreditation Showcase */}
      <section className="p-8 sm:p-12 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-widest text-[#2563EB] font-bold flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>TRANSPARENT ACCREDITATION</span>
            </span>
            <h3 className="text-3xl font-bold font-athletic uppercase text-[#0F172A]">
              PROFESSIONAL QUALIFICATIONS
            </h3>
          </div>
          <button
            onClick={() => setCurrentTab('certifications')}
            className="text-xs font-bold uppercase tracking-wider text-[#0F172A] hover:text-[#2563EB] flex items-center gap-1.5 transition-colors"
          >
            <span>Certifications Hub</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certifications.map((cert) => (
            <div
              key={cert.id}
              className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex gap-4 items-start"
            >
              <img
                src={cert.image}
                alt={cert.title}
                referrerPolicy="no-referrer"
                className="w-16 h-16 rounded-xl object-cover shrink-0 border border-[#E2E8F0]"
              />
              <div className="space-y-1">
                <span className="text-[11px] uppercase tracking-wider text-[#475569] font-semibold block">
                  {cert.issuingOrg}
                </span>
                <h4 className="text-base font-bold font-athletic uppercase text-[#0F172A]">
                  {cert.title}
                </h4>
                <p className="text-xs text-[#475569]">
                  {cert.description}
                </p>
                <span className="text-[11px] text-slate-500 font-mono-numbers block pt-1">
                  Issued: {cert.dateObtained}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
