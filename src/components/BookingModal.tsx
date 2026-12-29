import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { INITIAL_SERVICES } from '../data/mockData';
import { BookingService } from '../types';
import { 
  X, 
  Calendar as CalendarIcon, 
  Clock, 
  Video, 
  Dumbbell, 
  CheckCircle2, 
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  MapPin
} from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onViewBookings: () => void;
  preselectedServiceId?: string;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  onViewBookings,
  preselectedServiceId
}) => {
  const { bookings, createBooking, currentUser, showToast } = useApp();

  const services = INITIAL_SERVICES;
  const initialService = services.find((s) => s.id === preselectedServiceId) || services[0];

  const [selectedService, setSelectedService] = useState<BookingService>(initialService);
  
  // Date selection (default to tomorrow)
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowStr = tomorrow.toISOString().split('T')[0];
  const [selectedDate, setSelectedDate] = useState<string>(tomorrowStr);

  // Time slots in Asia/Kolkata (IST)
  const availableSlots = [
    '07:00 AM - 08:00 AM IST',
    '08:30 AM - 09:30 AM IST',
    '10:00 AM - 11:00 AM IST',
    '04:00 PM - 05:00 PM IST',
    '05:30 PM - 06:30 PM IST',
    '07:00 PM - 08:00 PM IST'
  ];

  const [selectedSlot, setSelectedSlot] = useState<string>(availableSlots[1]);

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [clientName, setClientName] = useState(currentUser?.name || '');
  const [clientEmail, setClientEmail] = useState(currentUser?.email || '');
  const [clientPhone, setClientPhone] = useState('+91 98765 43210');
  const [format, setFormat] = useState<'Online' | 'In-Person'>(
    initialService.format === 'In-Person' ? 'In-Person' : 'Online'
  );
  const [notes, setNotes] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState<any>(null);

  if (!isOpen) return null;

  // Check if a slot on selectedDate is already booked
  const isSlotBooked = (slot: string) => {
    return bookings.some(
      (b) => b.date === selectedDate && b.timeSlot === slot && b.status !== 'cancelled'
    );
  };

  const handleConfirmBooking = () => {
    if (!clientName.trim() || !clientEmail.trim()) {
      showToast('Please provide your name and email address.', 'error');
      return;
    }

    const result = createBooking({
      serviceId: selectedService.id,
      serviceName: selectedService.name,
      clientName,
      clientEmail,
      clientPhone,
      date: selectedDate,
      timeSlot: selectedSlot,
      format,
      durationMinutes: selectedService.durationMinutes,
      price: selectedService.price,
      status: 'confirmed',
      notes
    });

    if (result.success && result.booking) {
      setConfirmedBooking(result.booking);
      setStep(4);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative w-full max-w-2xl bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl shadow-2xl overflow-hidden my-8">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#E2E8F0]">
          <div>
            <span className="text-xs uppercase tracking-wider text-[#2563EB] font-semibold">
              Coach Harshit’s Schedule (Asia/Kolkata)
            </span>
            <h2 className="text-xl font-bold font-athletic uppercase text-[#0F172A] mt-0.5">
              {step === 1 && 'Step 1: Select Training Service'}
              {step === 2 && 'Step 2: Choose Date & Time Slot'}
              {step === 3 && 'Step 3: Athlete Information & Confirmation'}
              {step === 4 && 'Session Reserved'}
            </h2>
          </div>
          {step !== 4 && (
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-500 hover:text-blue-700 hover:bg-[#F8FAFC] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* STEP 1: Select Service */}
        {step === 1 && (
          <div className="p-6 space-y-4">
            <div className="space-y-3">
              {services.map((srv) => {
                const isSelected = selectedService.id === srv.id;
                return (
                  <div
                    key={srv.id}
                    onClick={() => {
                      setSelectedService(srv);
                      setFormat(srv.format === 'In-Person' ? 'In-Person' : 'Online');
                    }}
                    className={`p-4 rounded-xl border cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-blue-50 border-[#2563EB] text-[#0F172A]'
                        : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#475569] hover:border-blue-400'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 className="text-base font-bold font-athletic uppercase text-[#0F172A]">
                            {srv.name}
                          </h4>
                          <span className="text-[11px] text-slate-500 border border-[#E2E8F0] px-2 py-0.5 rounded">
                            {srv.durationMinutes} Mins
                          </span>
                        </div>
                        <p className="text-xs text-[#475569] leading-relaxed">
                          {srv.description}
                        </p>
                        <p className="text-[11px] text-[#64748B] pt-1">
                          Cancellation policy: {srv.cancellationPolicy}
                        </p>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="text-lg font-bold font-mono-numbers text-[#0F172A]">
                          ₹{srv.price.toLocaleString('en-IN')}
                        </span>
                        <span className="block text-[10px] text-slate-500 uppercase mt-0.5">
                          {srv.format}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-4 flex justify-end">
              <button
                onClick={() => setStep(2)}
                className="px-6 py-3 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors flex items-center gap-2"
              >
                <span>Continue to Date & Slot</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Choose Date & Time */}
        {step === 2 && (
          <div className="p-6 space-y-6">
            <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm flex justify-between items-center text-xs">
              <div>
                <span className="text-[#475569]">Selected Service:</span>
                <h4 className="font-bold text-[#0F172A] uppercase font-athletic text-sm mt-0.5">
                  {selectedService.name} (₹{selectedService.price})
                </h4>
              </div>
              <button
                onClick={() => setStep(1)}
                className="text-[#2563EB] hover:underline"
              >
                Change
              </button>
            </div>

            {/* Date Input */}
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-700 mb-2 flex items-center gap-2">
                <CalendarIcon className="w-4 h-4 text-[#2563EB]" />
                <span>Select Appointment Date</span>
              </label>
              <input
                type="date"
                value={selectedDate}
                min={tomorrowStr}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full bg-white border border-slate-200 shadow-sm focus:border-[#2563EB] rounded-lg px-3.5 py-2.5 text-sm text-[#0F172A] outline-none"
              />
            </div>

            {/* Time Slot Grid */}
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-700 mb-2 flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#2563EB]" />
                <span>Select Available Time Slot (Asia/Kolkata)</span>
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {availableSlots.map((slot) => {
                  const booked = isSlotBooked(slot);
                  const isSelected = selectedSlot === slot;

                  return (
                    <button
                      key={slot}
                      type="button"
                      disabled={booked}
                      onClick={() => setSelectedSlot(slot)}
                      className={`p-3 rounded-lg border text-xs font-mono-numbers text-left transition-all flex items-center justify-between ${
                        booked
                          ? 'bg-slate-900/40 border-transparent text-slate-600 cursor-not-allowed line-through'
                          : isSelected
                          ? 'bg-blue-50 border-[#2563EB] text-[#0F172A] font-bold'
                          : 'bg-[#F8FAFC] border-[#E2E8F0] text-slate-700 hover:border-blue-400'
                      }`}
                    >
                      <span>{slot}</span>
                      {booked ? (
                        <span className="text-[10px] text-blue-600 font-sans uppercase">Booked</span>
                      ) : isSelected ? (
                        <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Session Delivery Format */}
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-700 mb-2">
                Session Format
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setFormat('Online')}
                  className={`p-3 rounded-lg border text-xs flex items-center justify-center gap-2 transition-all ${
                    format === 'Online'
                      ? 'bg-blue-50 border-[#2563EB] text-[#0F172A] font-semibold'
                      : 'bg-[#F8FAFC] border-[#E2E8F0] text-slate-500 hover:border-blue-400'
                  }`}
                >
                  <Video className="w-4 h-4 text-[#2563EB]" />
                  <span>Online (Google Meet HD)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setFormat('In-Person')}
                  className={`p-3 rounded-lg border text-xs flex items-center justify-center gap-2 transition-all ${
                    format === 'In-Person'
                      ? 'bg-blue-50 border-[#2563EB] text-[#0F172A] font-semibold'
                      : 'bg-[#F8FAFC] border-[#E2E8F0] text-slate-500 hover:border-blue-400'
                  }`}
                >
                  <Dumbbell className="w-4 h-4 text-[#2563EB]" />
                  <span>In-Person Gym (Delhi NCR)</span>
                </button>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="w-1/3 py-3 rounded-lg border border-[#E2E8F0] text-slate-700 hover:text-blue-700 text-xs font-semibold uppercase transition-colors flex items-center justify-center gap-1.5"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="w-2/3 py-3 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-lg flex items-center justify-center gap-2"
              >
                <span>Continue to Athlete Details</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Athlete Details & Payment */}
        {step === 3 && (
          <div className="p-6 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-700 mb-1.5">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="e.g. Vikram Sethi"
                  className="w-full bg-white border border-slate-200 shadow-sm focus:border-[#2563EB] rounded-lg px-3.5 py-2.5 text-sm text-[#0F172A] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-700 mb-1.5">
                  Email (for Calendar Invite) *
                </label>
                <input
                  type="email"
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  placeholder="vikram@example.com"
                  className="w-full bg-white border border-slate-200 shadow-sm focus:border-[#2563EB] rounded-lg px-3.5 py-2.5 text-sm text-[#0F172A] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-700 mb-1.5">
                  Mobile / WhatsApp Number
                </label>
                <input
                  type="text"
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  className="w-full bg-white border border-slate-200 shadow-sm focus:border-[#2563EB] rounded-lg px-3.5 py-2.5 text-sm text-[#0F172A] outline-none font-mono-numbers"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-700 mb-1.5">
                  Session Fee
                </label>
                <div className="w-full bg-white border border-slate-200 shadow-sm rounded-lg px-3.5 py-2.5 text-sm text-[#0F172A] font-mono-numbers font-bold">
                  ₹{selectedService.price.toLocaleString('en-IN')} (Razorpay Test Sandbox)
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-slate-700 mb-1.5">
                Current Fitness Goals / Prior Lifting Experience
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Briefly state your training history, injuries if any, or specific questions you'd like Coach Harshit to focus on during the session..."
                className="w-full bg-white border border-slate-200 shadow-sm focus:border-[#2563EB] rounded-lg px-3.5 py-2.5 text-xs text-[#0F172A] outline-none resize-none"
              />
            </div>

            {/* Anti double-booking notice */}
            <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-800 text-emerald-800 text-xs flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Real-time availability validated. Slot reserved exclusively for you upon confirmation.</span>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="w-1/3 py-3 rounded-lg border border-[#E2E8F0] text-slate-700 hover:text-blue-700 text-xs font-semibold uppercase transition-colors flex items-center justify-center gap-1.5"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>
              <button
                type="button"
                onClick={handleConfirmBooking}
                className="w-2/3 py-3 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-lg flex items-center justify-center gap-2"
              >
                <span>Confirm & Reserve Session</span>
                <CheckCircle2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: Booking Confirmation State */}
        {step === 4 && confirmedBooking && (
          <div className="p-8 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-600 flex items-center justify-center mx-auto text-emerald-600">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-1">
              <span className="text-xs uppercase tracking-wider text-[#475569] font-semibold">
                Session Confirmed
              </span>
              <h3 className="text-2xl font-bold font-athletic uppercase text-[#0F172A]">
                You’re Booked with Coach Harshit!
              </h3>
              <p className="text-sm text-[#475569]">
                A calendar invitation and confirmation has been logged.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm max-w-md mx-auto text-left space-y-2.5 text-xs">
              <div className="flex justify-between">
                <span className="text-[#475569]">Service:</span>
                <span className="font-bold text-[#0F172A] uppercase font-athletic">{confirmedBooking.serviceName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#475569]">Date:</span>
                <span className="text-[#0F172A] font-mono-numbers">{confirmedBooking.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#475569]">Time Slot:</span>
                <span className="text-[#2563EB] font-mono-numbers font-semibold">{confirmedBooking.timeSlot}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#475569]">Format:</span>
                <span className="text-[#0F172A]">{confirmedBooking.format}</span>
              </div>
              {confirmedBooking.meetingUrl && (
                <div className="pt-2 border-t border-[#E2E8F0]">
                  <span className="text-[#475569] block mb-1">Secure Video Link:</span>
                  <a
                    href={confirmedBooking.meetingUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sky-600 hover:underline break-all font-mono-numbers"
                  >
                    {confirmedBooking.meetingUrl}
                  </a>
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto pt-2">
              <button
                onClick={() => {
                  onClose();
                  onViewBookings();
                }}
                className="flex-1 py-3 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors"
              >
                View in My Bookings
              </button>
              <button
                onClick={onClose}
                className="py-3 px-5 rounded-lg border border-[#E2E8F0] text-slate-700 hover:text-blue-700 text-xs font-semibold uppercase transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
