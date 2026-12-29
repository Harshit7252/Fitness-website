import React from 'react';
import { Certification } from '../types';
import { X, ExternalLink, Calendar, Award, ShieldCheck } from 'lucide-react';

interface CertificateModalProps {
  cert: Certification | null;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ cert, onClose }) => {
  if (!cert) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-md flex items-center justify-center p-4">
      <div className="relative w-full max-w-3xl bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl shadow-2xl overflow-hidden my-8">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#E2E8F0]">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-[#2563EB]" />
            <h3 className="text-lg font-bold font-athletic uppercase text-[#0F172A]">
              Official Credential Verification
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 hover:text-blue-700 hover:bg-[#F8FAFC] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          {/* Certificate Image Frame */}
          <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-slate-900/50 border border-[#E2E8F0] flex items-center justify-center">
            <img
              src={cert.image}
              alt={cert.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-3 left-3 bg-white/95 shadow-sm backdrop-blur-md border border-[#E2E8F0] text-emerald-600 px-2.5 py-1 rounded text-[11px] font-semibold flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Verified Authenticity</span>
            </div>
          </div>

          {/* Details */}
          <div className="space-y-4">
            <div>
              <span className="text-xs uppercase tracking-wider text-[#475569] font-semibold">
                {cert.issuingOrg}
              </span>
              <h2 className="text-xl font-bold font-athletic uppercase text-[#0F172A] mt-1">
                {cert.title}
              </h2>
            </div>

            <p className="text-xs text-[#475569] leading-relaxed">
              {cert.description}
            </p>

            <div className="p-3.5 rounded-xl bg-white border border-slate-200 shadow-sm space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-[#475569] flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>Date Issued:</span>
                </span>
                <span className="font-mono-numbers text-[#0F172A] font-medium">{cert.dateObtained}</span>
              </div>
              {cert.expiryDate && (
                <div className="flex items-center justify-between">
                  <span className="text-[#475569]">Valid Through:</span>
                  <span className="font-mono-numbers text-slate-700">{cert.expiryDate}</span>
                </div>
              )}
            </div>

            {cert.verificationUrl && (
              <a
                href={cert.verificationUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 bg-[#F8FAFC] hover:bg-[#E0F2FE] border border-[#E2E8F0] hover:border-[#2563EB] text-[#0F172A] text-xs font-semibold rounded-lg transition-colors"
              >
                <span>Verify on Issuing Organization Portal</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
              </a>
            )}

            <p className="text-[11px] text-[#64748B] italic leading-tight">
              Only authentic accreditations authorized by Coach Harshit are published here. No fabricated credentials or unverified claims.
            </p>
          </div>
        </div>

        <div className="p-4 border-t border-[#E2E8F0] bg-[#F8FAFC] flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold uppercase tracking-wider transition-colors"
          >
            Close Viewer
          </button>
        </div>
      </div>
    </div>
  );
};
