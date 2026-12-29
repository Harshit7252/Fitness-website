import React from 'react';
import { X, ShieldCheck, FileText, RefreshCw, Truck } from 'lucide-react';

interface PolicyModalProps {
  policyType: string | null;
  onClose: () => void;
}

export const PolicyModal: React.FC<PolicyModalProps> = ({ policyType, onClose }) => {
  if (!policyType) return null;

  const getPolicyContent = () => {
    switch (policyType) {
      case 'privacy':
        return {
          title: 'Privacy Policy',
          icon: ShieldCheck,
          content: [
            '1. Information Collection: TRAIN WITH HARSHIT collects only personal details necessary to provide fitness coaching and fulfill e-commerce orders, including full name, email, phone number, and delivery addresses.',
            '2. Data Usage: Your contact details are utilized solely for scheduling coaching sessions, sending workout curriculum access links, and delivering order tracking updates.',
            '3. Third Parties: We do not sell, rent, or monetize your contact or biometric information with marketing data brokers. Payment data is securely processed via 256-bit encrypted Razorpay protocols without storing raw card credentials.',
            '4. User Rights: You retain the right to request deletion of your account record, order history, or fitness inquiry logs by contacting contact@trainwithharshit.com.'
          ]
        };
      case 'terms':
        return {
          title: 'Terms & Conditions',
          icon: FileText,
          content: [
            '1. Scope of Service: TRAIN WITH HARSHIT provides educational physical fitness instruction, strength conditioning guidance, and retail athletic accessories. Coaching recommendations do not substitute medical diagnoses or therapeutic clinical treatment.',
            '2. Medical Pre-Clearance: By reserving a personal training session or following a workout program, you affirm that you are in suitable physical condition or have obtained medical physician clearance for vigorous resistance training.',
            '3. Single-User License: All digital workout programs, PDF guides, and curriculum spreadsheets are protected intellectual property licensed exclusively to the purchasing client.',
            '4. Code of Conduct: Mutual respect and punctuality are maintained for all online consultations and in-person coaching appointments.'
          ]
        };
      case 'refund':
        return {
          title: 'Refund & Cancellation Policy',
          icon: RefreshCw,
          content: [
            '1. Personal Training & Consultations: Cancellations or rescheduling requests submitted at least 12 hours prior to scheduled start time receive a 100% full refund or credit transfer to a new date.',
            '2. Physical Gear: Resistance bands and gym accessories carry a 7-day replacement warranty for manufacturing defects. Unused items in original packaging may be returned within 7 days of delivery.',
            '3. Digital Products: Due to the immediate delivery of digital files, verified e-book PDFs and digital program downloads are non-refundable once accessed, except in cases of verified technical delivery failure.',
            '4. Processing Timeline: Approved refunds are processed via original payment methods within 5–7 business days.'
          ]
        };
      case 'shipping':
        return {
          title: 'Shipping & Delivery Policy',
          icon: Truck,
          content: [
            '1. Service Coverage: We ship physical gym accessories, resistance band kits, and apparel across all postal PIN codes in India.',
            '2. Dispatch Speed: In-stock orders are processed and handed over to reputable express courier partners within 24–48 hours of payment verification.',
            '3. Transit Estimates: Metro cities (Delhi NCR, Mumbai, Bengaluru) typically receive delivery in 2–4 business days. Other regions within 4–6 business days.',
            '4. Free Shipping: All orders exceeding ₹1,500 qualify for free standard shipping throughout India.'
          ]
        };
      default:
        return {
          title: 'Official Business Policy',
          icon: FileText,
          content: ['Please contact contact@trainwithharshit.com for inquiries regarding this policy.']
        };
    }
  };

  const policy = getPolicyContent();
  const Icon = policy.icon;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-md flex items-center justify-center p-4">
      <div className="relative w-full max-w-xl bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl shadow-2xl overflow-hidden my-8">
        <div className="flex items-center justify-between p-6 border-b border-[#E2E8F0]">
          <div className="flex items-center gap-2.5">
            <Icon className="w-5 h-5 text-[#2563EB]" />
            <h3 className="text-lg font-bold font-athletic uppercase text-[#0F172A]">
              {policy.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 hover:text-blue-700 hover:bg-[#F8FAFC]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed max-h-[60vh] overflow-y-auto">
          {policy.content.map((paragraph, idx) => (
            <p key={idx} className="p-3 rounded-xl bg-white border border-slate-200 shadow-sm">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="p-4 border-t border-[#E2E8F0] bg-[#F8FAFC] flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold uppercase tracking-wider transition-colors"
          >
            Close Policy
          </button>
        </div>
      </div>
    </div>
  );
};
