import React from 'react';
import { useApp } from '../context/AppContext';
import { Mail, Phone, MapPin, Instagram, Youtube } from 'lucide-react';

interface FooterProps {
  setCurrentTab: (tab: string) => void;
  openPolicyModal?: (policyType: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setCurrentTab, openPolicyModal }) => {
  const { trainerProfile } = useApp();

  const handleLink = (tab: string) => {
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-[#0F172A] border-t border-slate-800 text-slate-300 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          {/* Col 1 & 2: Brand & Mission */}
          <div className="lg:col-span-2 space-y-4">
            <span className="text-2xl font-bold tracking-wider text-white font-athletic uppercase block">
              TRAIN WITH <span className="text-blue-400">HARSHIT</span>
            </span>
            <p className="text-sm leading-relaxed max-w-sm text-slate-400">
              Evidence-based athletic performance, progressive barbell coaching, and interactive anatomy education.
              Empowering clients with lifelong movement literacy and sustainable physical strength.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={trainerProfile.instagramUrl || "https://www.instagram.com/trainbyharshit?srtk=YzRsbjJ2NW5zY2pl"}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-lg bg-slate-800/80 border border-slate-700 text-slate-200 hover:text-white hover:bg-blue-600 hover:border-blue-500 transition-colors"
                aria-label="Follow on Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-lg bg-slate-800/80 border border-slate-700 text-slate-200 hover:text-white hover:bg-blue-600 hover:border-blue-500 transition-colors"
                aria-label="Subscribe on YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 3: Navigation */}
          <div>
            <h4 className="text-xs uppercase tracking-wider text-blue-400 font-semibold mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <button onClick={() => handleLink('home')} className="hover:text-white transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => handleLink('anatomy')} className="hover:text-white transition-colors">
                  Interactive Muscle Map
                </button>
              </li>
              <li>
                <button onClick={() => handleLink('programs')} className="hover:text-white transition-colors">
                  Training Programs
                </button>
              </li>
              <li>
                <button onClick={() => handleLink('workouts')} className="hover:text-white transition-colors">
                  Workout Library
                </button>
              </li>
              <li>
                <button onClick={() => handleLink('certifications')} className="hover:text-white transition-colors">
                  Verified Certifications
                </button>
              </li>
              <li>
                <button onClick={() => handleLink('transformations')} className="hover:text-white transition-colors">
                  Client Progress
                </button>
              </li>
              <li>
                <button onClick={() => handleLink('about')} className="hover:text-white transition-colors">
                  About Coach Harshit
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Store & Coaching */}
          <div>
            <h4 className="text-xs uppercase tracking-wider text-blue-400 font-semibold mb-4">
              Store & Booking
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <button onClick={() => handleLink('shop')} className="hover:text-white transition-colors">
                  Fitness Store
                </button>
              </li>
              <li>
                <button onClick={() => handleLink('shop')} className="hover:text-white transition-colors">
                  Resistance Bands & Gear
                </button>
              </li>
              <li>
                <button onClick={() => handleLink('shop')} className="hover:text-white transition-colors">
                  Digital Guides (PDF)
                </button>
              </li>
              <li>
                <button onClick={() => handleLink('contact')} className="hover:text-white transition-colors">
                  Book 1-on-1 Session
                </button>
              </li>
              <li>
                <button onClick={() => handleLink('dashboard')} className="hover:text-white transition-colors">
                  Customer Dashboard
                </button>
              </li>
            </ul>
          </div>

          {/* Col 5: Contact Info */}
          <div>
            <h4 className="text-xs uppercase tracking-wider text-blue-400 font-semibold mb-4">
              Contact
            </h4>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <a href={`mailto:${trainerProfile.contactEmail}`} className="hover:text-white transition-colors">
                  {trainerProfile.contactEmail}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <span>{trainerProfile.contactPhone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <span>{trainerProfile.location}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer & Legal Links */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-xs">
          <p className="text-slate-400 max-w-xl text-center md:text-left leading-relaxed">
            Disclaimer: TRAIN WITH HARSHIT provides educational exercise instruction and performance coaching.
            All fitness routines carry inherent physical demands; ensure you consult a qualified medical physician prior
            to starting any rigorous resistance training regimen.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 text-slate-300">
            <span>© {new Date().getFullYear()} TRAIN WITH HARSHIT. All Rights Reserved.</span>
            <span>·</span>
            <button
              onClick={() => openPolicyModal?.('privacy')}
              className="hover:text-white transition-colors underline"
            >
              Privacy Policy
            </button>
            <span>·</span>
            <button
              onClick={() => openPolicyModal?.('terms')}
              className="hover:text-white transition-colors underline"
            >
              Terms of Service
            </button>
            <span>·</span>
            <button
              onClick={() => openPolicyModal?.('refund')}
              className="hover:text-white transition-colors underline"
            >
              Refund Policy
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
