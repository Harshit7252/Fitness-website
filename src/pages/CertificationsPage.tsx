import React from 'react';
import { useApp } from '../context/AppContext';
import { Certification } from '../types';
import { 
  Award, 
  ExternalLink, 
  Calendar, 
  ShieldCheck, 
  CheckCircle2,
  FileCheck
} from 'lucide-react';

interface CertificationsPageProps {
  openCertificate: (cert: Certification) => void;
}

export const CertificationsPage: React.FC<CertificationsPageProps> = ({ openCertificate }) => {
  const { certifications } = useApp();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Header */}
      <div className="space-y-3">
        <span className="text-xs uppercase tracking-widest text-[#2563EB] font-bold flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>CREDENTIAL TRANSPARENCY</span>
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold font-athletic uppercase tracking-tight text-[#0F172A]">
          VERIFIED ACCREDITATIONS & CERTIFICATIONS
        </h1>
        <p className="text-sm text-[#475569] max-w-2xl leading-relaxed">
          Coaching with integrity. Below are legitimate professional fitness credentials, national certifications, and continuing education diplomas earned by Coach Harshit.
        </p>
      </div>

      {/* Trust Notice */}
      <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm flex items-center gap-3 text-xs text-[#475569]">
        <FileCheck className="w-5 h-5 text-emerald-600 shrink-0" />
        <span>
          Policy: We never fabricate qualifications or invent accreditation. Every credential listed below can be verified through its corresponding issuing authority.
        </span>
      </div>

      {/* Certifications Grid */}
      {certifications.length === 0 ? (
        <div className="p-16 text-center rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
          <Award className="w-10 h-10 text-[#475569] mx-auto" />
          <h3 className="text-base font-bold text-[#0F172A] uppercase font-athletic">No Certifications on Record</h3>
          <p className="text-xs text-[#475569]">
            Certifications will appear here once entered and verified by the trainer administrator.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {certifications.map((cert) => (
            <div
              key={cert.id}
              className="rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-[#2563EB] p-6 space-y-6 flex flex-col justify-between transition-all group"
            >
              <div className="space-y-4">
                <div 
                  onClick={() => openCertificate(cert)}
                  className="relative aspect-[16/10] rounded-xl overflow-hidden bg-slate-900/50 border border-[#E2E8F0] cursor-pointer"
                >
                  <img
                    src={cert.image}
                    alt={cert.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-95"
                  />
                  <div className="absolute top-3 left-3 bg-white/95 shadow-sm backdrop-blur-md px-2.5 py-1 rounded text-[11px] font-semibold text-emerald-600 border border-[#E2E8F0] flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Verified Authenticity</span>
                  </div>
                </div>

                <div>
                  <span className="text-xs uppercase tracking-wider text-[#475569] font-semibold block">
                    {cert.issuingOrg}
                  </span>
                  <h3 className="text-xl font-bold font-athletic uppercase text-[#0F172A] mt-1 group-hover:text-[#2563EB] transition-colors">
                    {cert.title}
                  </h3>
                </div>

                <p className="text-xs text-[#475569] leading-relaxed">
                  {cert.description}
                </p>

                <div className="p-3 rounded-lg bg-[#FFFFFF] border border-[#E2E8F0] flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 text-slate-700">
                    <Calendar className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>Issued: <strong className="font-mono-numbers text-[#0F172A]">{cert.dateObtained}</strong></span>
                  </div>
                  {cert.expiryDate && (
                    <span className="text-[#475569]">Expires: <strong className="font-mono-numbers text-slate-700">{cert.expiryDate}</strong></span>
                  )}
                </div>
              </div>

              <div className="pt-2 border-t border-[#E2E8F0] flex items-center justify-between gap-3">
                <button
                  onClick={() => openCertificate(cert)}
                  className="text-xs font-bold uppercase tracking-wider text-[#0F172A] hover:text-[#2563EB] transition-colors"
                >
                  Open Full Certificate Lightbox
                </button>

                {cert.verificationUrl && (
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-lg bg-[#FFFFFF] border border-[#E2E8F0] hover:border-blue-400 text-[#475569] hover:text-blue-700 transition-colors"
                    title="External Verification Link"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
