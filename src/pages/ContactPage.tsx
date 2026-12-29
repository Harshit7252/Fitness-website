import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Mail, 
  Phone, 
  MapPin, 
  MessageSquare, 
  Send, 
  CheckCircle2, 
  AlertCircle,
  Instagram,
  Youtube,
  Clock
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  const { trainerProfile, submitInquiry } = useApp();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    serviceInterest: 'Personal Training',
    message: '',
    preferredContact: 'WhatsApp' as 'Email' | 'WhatsApp' | 'Phone'
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const errs: { [key: string]: string } = {};
    if (!formData.name.trim()) errs.name = 'Please provide your full name';
    if (!formData.email.trim() || !formData.email.includes('@')) errs.email = 'Valid email is required';
    if (!formData.message.trim() || formData.message.length < 10) errs.message = 'Please include a message with at least 10 characters';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    submitInquiry({
      name: formData.name,
      email: formData.email,
      phone: formData.phone || undefined,
      serviceInterest: formData.serviceInterest,
      message: formData.message,
      preferredContact: formData.preferredContact
    });

    setSubmitted(true);
    setFormData({
      name: '',
      email: '',
      phone: '',
      serviceInterest: 'Personal Training',
      message: '',
      preferredContact: 'WhatsApp'
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Header */}
      <div className="space-y-3">
        <span className="text-xs uppercase tracking-widest text-[#2563EB] font-bold">
          GET IN TOUCH WITH COACH HARSHIT
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold font-athletic uppercase tracking-tight text-[#0F172A]">
          CONTACT & COACHING INQUIRIES
        </h1>
        <p className="text-sm text-[#475569] max-w-2xl leading-relaxed">
          Have a question about personal training slots, online coaching, equipment orders, or tailored workout splits? Reach out below and Coach Harshit will get back to you within 24 hours.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Direct Contact & WhatsApp */}
        <div className="lg:col-span-5 space-y-6">
          {/* WhatsApp Direct Action Card */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center gap-3 text-emerald-600">
              <MessageSquare className="w-6 h-6" />
              <h3 className="text-lg font-bold font-athletic uppercase text-[#0F172A]">
                Quick WhatsApp Inquiry
              </h3>
            </div>
            <p className="text-xs text-[#475569] leading-relaxed">
              Prefer instant messaging? Chat directly with Coach Harshit for session scheduling, pricing questions, or form assessment submissions.
            </p>
            <a
              href={`https://wa.me/${trainerProfile.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent('Hi Coach Harshit! I would like to inquire regarding training with TRAIN WITH HARSHIT.')}`}
              target="_blank"
              rel="noreferrer"
              className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors flex items-center justify-center gap-2 shadow-lg"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Message on WhatsApp ({trainerProfile.contactPhone})</span>
            </a>
          </div>

          {/* Details & Location */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
            <h3 className="text-lg font-bold font-athletic uppercase text-[#0F172A]">
              Official Contact Channels
            </h3>

            <div className="space-y-4 text-xs sm:text-sm text-slate-700">
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" />
                <div>
                  <span className="text-slate-500 block text-xs">Direct Email:</span>
                  <a href={`mailto:${trainerProfile.contactEmail}`} className="hover:text-blue-700 font-medium">
                    {trainerProfile.contactEmail}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" />
                <div>
                  <span className="text-slate-500 block text-xs">Phone Line:</span>
                  <span className="font-mono-numbers text-[#0F172A] font-medium">{trainerProfile.contactPhone}</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" />
                <div>
                  <span className="text-slate-500 block text-xs">Training Base:</span>
                  <span className="text-[#0F172A]">{trainerProfile.location}</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" />
                <div>
                  <span className="text-slate-500 block text-xs">Response Window:</span>
                  <span className="text-[#0F172A]">Monday – Saturday: 07:00 AM – 08:30 PM IST</span>
                </div>
              </div>
            </div>

            {/* Social channels */}
            <div className="pt-4 border-t border-[#E2E8F0] space-y-2">
              <span className="text-xs uppercase tracking-wider text-slate-500 font-semibold block">
                Social Media Presence:
              </span>
              <div className="flex items-center gap-3">
                <a
                  href={trainerProfile.instagramUrl || "https://www.instagram.com/trainbyharshit?srtk=YzRsbjJ2NW5zY2pl"}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#E2E8F0] text-slate-700 hover:text-blue-700 hover:border-[#2563EB] text-xs transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>Instagram</span>
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#E2E8F0] text-slate-700 hover:text-blue-700 hover:border-[#2563EB] text-xs transition-colors"
                >
                  <Youtube className="w-3.5 h-3.5 text-blue-600" />
                  <span>YouTube</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Contact Inquiry Form */}
        <div className="lg:col-span-7">
          <div className="p-8 sm:p-10 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
            <div>
              <span className="text-xs uppercase tracking-wider text-[#2563EB] font-bold">
                Online Inquiry Portal
              </span>
              <h3 className="text-2xl font-bold font-athletic uppercase text-[#0F172A] mt-1">
                SEND A MESSAGE
              </h3>
            </div>

            {submitted ? (
              <div className="p-8 rounded-2xl bg-[#FFFFFF] border border-emerald-800 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-600 flex items-center justify-center mx-auto text-emerald-600">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold font-athletic uppercase text-[#0F172A]">
                  Inquiry Dispatched Successfully!
                </h4>
                <p className="text-xs text-[#475569] max-w-md mx-auto">
                  Thank you for reaching out. Coach Harshit has received your inquiry and will contact you via your preferred communication channel shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-5 py-2.5 bg-white border border-slate-200 shadow-sm hover:border-[#2563EB] text-[#0F172A] text-xs font-semibold rounded-lg uppercase tracking-wider"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase text-slate-700 mb-1.5">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Arjun Kapoor"
                      className="w-full bg-[#FFFFFF] border border-[#E2E8F0] focus:border-[#2563EB] rounded-lg px-3.5 py-2.5 text-xs sm:text-sm text-[#0F172A] outline-none"
                    />
                    {errors.name && <p className="text-xs text-blue-600 mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase text-slate-700 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="arjun@example.com"
                      className="w-full bg-[#FFFFFF] border border-[#E2E8F0] focus:border-[#2563EB] rounded-lg px-3.5 py-2.5 text-xs sm:text-sm text-[#0F172A] outline-none"
                    />
                    {errors.email && <p className="text-xs text-blue-600 mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase text-slate-700 mb-1.5">
                      Phone Number (Optional)
                    </label>
                    <input
                      type="text"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full bg-[#FFFFFF] border border-[#E2E8F0] focus:border-[#2563EB] rounded-lg px-3.5 py-2.5 text-xs sm:text-sm text-[#0F172A] outline-none font-mono-numbers"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase text-slate-700 mb-1.5">
                      Service of Interest
                    </label>
                    <select
                      value={formData.serviceInterest}
                      onChange={(e) => setFormData({ ...formData, serviceInterest: e.target.value })}
                      className="w-full bg-[#FFFFFF] border border-[#E2E8F0] focus:border-[#2563EB] rounded-lg px-3.5 py-2.5 text-xs sm:text-sm text-[#0F172A] outline-none cursor-pointer"
                    >
                      <option value="Personal Training" className="bg-[#F8FAFC]">1-on-1 Personal Training</option>
                      <option value="Online Coaching" className="bg-[#F8FAFC]">Online Coaching & Programming</option>
                      <option value="Form Assessment" className="bg-[#F8FAFC]">Barbell Form Video Critique</option>
                      <option value="Store Gear" className="bg-[#F8FAFC]">Store Equipment & Order Support</option>
                      <option value="General Question" className="bg-[#F8FAFC]">General Fitness Inquiry</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-700 mb-1.5">
                    Preferred Contact Channel
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['WhatsApp', 'Email', 'Phone'] as const).map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setFormData({ ...formData, preferredContact: method })}
                        className={`py-2 text-xs font-medium rounded-lg border transition-colors ${
                          formData.preferredContact === method
                            ? 'bg-blue-50 border-[#2563EB] text-[#0F172A] font-bold'
                            : 'bg-[#FFFFFF] border-[#E2E8F0] text-[#475569] hover:border-blue-400'
                        }`}
                      >
                        {method}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-700 mb-1.5">
                    Your Message / Goals *
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell Coach Harshit about your current training schedule, past workout experience, or what you want to achieve..."
                    className="w-full bg-[#FFFFFF] border border-[#E2E8F0] focus:border-[#2563EB] rounded-lg px-3.5 py-2.5 text-xs sm:text-sm text-[#0F172A] outline-none resize-none"
                  />
                  {errors.message && <p className="text-xs text-blue-600 mt-1">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-all shadow-lg flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Coaching Inquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
