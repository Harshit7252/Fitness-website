import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  User, 
  ShoppingBag, 
  Calendar, 
  Dumbbell, 
  Download, 
  Heart, 
  Settings, 
  Video, 
  CheckCircle2, 
  Clock, 
  X, 
  ExternalLink,
  Truck,
  ArrowRight
} from 'lucide-react';
import { Product, TrainingProgram } from '../types';

interface CustomerDashboardPageProps {
  openProgramDetail: (program: TrainingProgram) => void;
  openProductDetail: (product: Product) => void;
  openBooking: () => void;
}

export const CustomerDashboardPage: React.FC<CustomerDashboardPageProps> = ({
  openProgramDetail,
  openProductDetail,
  openBooking
}) => {
  const { 
    currentUser, 
    orders, 
    bookings, 
    cancelBooking, 
    rescheduleBooking, 
    purchasedProgramIds, 
    programs, 
    products, 
    wishlistIds,
    toggleRole,
    showToast 
  } = useApp();

  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'bookings' | 'programs' | 'downloads' | 'wishlist'>('overview');
  const [reschedulingBookingId, setReschedulingBookingId] = useState<string | null>(null);
  const [newRescheduleDate, setNewRescheduleDate] = useState('');
  const [newRescheduleSlot, setNewRescheduleSlot] = useState('08:30 AM - 09:30 AM IST');

  // Filter items belonging to current user or sample user
  const userOrders = orders;
  const userBookings = bookings;
  const userPrograms = programs.filter((p) => purchasedProgramIds.includes(p.id));
  const wishlistedProducts = products.filter((p) => wishlistIds.includes(p.id));

  const handleDownloadPdf = (fileName: string) => {
    showToast(`Downloading "${fileName}"... Access authorized.`);
  };

  const handleConfirmReschedule = (bookingId: string) => {
    if (!newRescheduleDate) {
      showToast('Please select a date for rescheduling.', 'error');
      return;
    }
    rescheduleBooking(bookingId, newRescheduleDate, newRescheduleSlot);
    setReschedulingBookingId(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Top Profile Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-[#FFFFFF] border border-[#E2E8F0] flex items-center justify-center text-[#2563EB] text-xl font-bold font-athletic uppercase">
            {currentUser?.name?.substring(0, 2) || 'AT'}
          </div>
          <div>
            <span className="text-xs uppercase tracking-wider text-[#2563EB] font-bold">
              ATHLETE ACCOUNT
            </span>
            <h1 className="text-2xl font-bold font-athletic uppercase text-[#0F172A] mt-0.5">
              {currentUser?.name || 'Athlete Client'}
            </h1>
            <p className="text-xs text-[#475569]">
              {currentUser?.email} · Member since Oct 2026
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={openBooking}
            className="px-4 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors flex items-center gap-2 shadow"
          >
            <Calendar className="w-4 h-4" />
            <span>Book New Session</span>
          </button>
          <button
            onClick={toggleRole}
            className="px-3.5 py-2.5 bg-[#FFFFFF] hover:bg-[#E0F2FE] border border-[#E2E8F0] text-slate-700 hover:text-blue-700 text-xs font-semibold rounded-lg transition-colors"
            title="Switch to Coach Admin Portal to test admin management"
          >
            Switch to Admin View
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#E2E8F0] pb-3">
        {[
          { id: 'overview', label: 'Overview', icon: User },
          { id: 'orders', label: `My Orders (${userOrders.length})`, icon: ShoppingBag },
          { id: 'bookings', label: `My Bookings (${userBookings.length})`, icon: Calendar },
          { id: 'programs', label: `My Programs (${userPrograms.length})`, icon: Dumbbell },
          { id: 'downloads', label: 'Digital Downloads', icon: Download },
          { id: 'wishlist', label: `Wishlist (${wishlistedProducts.length})`, icon: Heart }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors ${
                isActive
                  ? 'bg-[#2563EB] text-white shadow'
                  : 'text-[#475569] hover:text-blue-700 hover:bg-[#F8FAFC]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          {/* Quick Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-1">
              <span className="text-xs uppercase text-[#475569]">Active Programs</span>
              <div className="text-2xl font-bold font-mono-numbers text-[#0F172A]">{userPrograms.length}</div>
              <span className="text-[11px] text-emerald-600">Full Curriculum Access</span>
            </div>
            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-1">
              <span className="text-xs uppercase text-[#475569]">Upcoming Sessions</span>
              <div className="text-2xl font-bold font-mono-numbers text-[#0F172A]">
                {userBookings.filter((b) => b.status === 'confirmed').length}
              </div>
              <span className="text-[11px] text-slate-500">Next: {userBookings[0]?.date || 'None'}</span>
            </div>
            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-1">
              <span className="text-xs uppercase text-[#475569]">Orders Placed</span>
              <div className="text-2xl font-bold font-mono-numbers text-[#0F172A]">{userOrders.length}</div>
              <span className="text-[11px] text-sky-600">Fulfillment in progress</span>
            </div>
            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-1">
              <span className="text-xs uppercase text-[#475569]">Saved Gear</span>
              <div className="text-2xl font-bold font-mono-numbers text-[#0F172A]">{wishlistedProducts.length}</div>
              <span className="text-[11px] text-[#475569]">In your wishlist</span>
            </div>
          </div>

          {/* Next Upcoming Session Card */}
          {userBookings[0] && userBookings[0].status !== 'cancelled' && (
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-[#2563EB]" />
                  <h3 className="text-lg font-bold font-athletic uppercase text-[#0F172A]">
                    Next Upcoming Session
                  </h3>
                </div>
                <span className="text-xs bg-emerald-50 border border-emerald-800 text-emerald-800 px-2.5 py-1 rounded font-semibold">
                  Confirmed
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div>
                  <span className="text-[#475569] block">Service</span>
                  <strong className="text-[#0F172A] text-sm uppercase font-athletic">{userBookings[0].serviceName}</strong>
                </div>
                <div>
                  <span className="text-[#475569] block">Scheduled Date & Time</span>
                  <strong className="text-[#0F172A] font-mono-numbers">{userBookings[0].date} at {userBookings[0].timeSlot}</strong>
                </div>
                <div>
                  <span className="text-[#475569] block">Location / Meeting</span>
                  {userBookings[0].meetingUrl ? (
                    <a
                      href={userBookings[0].meetingUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sky-600 hover:underline flex items-center gap-1 font-mono-numbers"
                    >
                      <Video className="w-3.5 h-3.5" />
                      <span>Join Google Meet</span>
                    </a>
                  ) : (
                    <span className="text-[#0F172A]">In-Person Delhi NCR Gym</span>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Enrolled Program Quick Link */}
          {userPrograms[0] && (
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs uppercase text-[#2563EB] font-bold">Enrolled Workout Program</span>
                <h4 className="text-xl font-bold font-athletic uppercase text-[#0F172A] mt-0.5">
                  {userPrograms[0].title}
                </h4>
                <p className="text-xs text-[#475569] mt-1">
                  {userPrograms[0].durationWeeks} Weeks · {userPrograms[0].split}
                </p>
              </div>
              <button
                onClick={() => openProgramDetail(userPrograms[0])}
                className="px-5 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors flex items-center gap-1.5"
              >
                <span>Open Workout Schedule</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: ORDERS */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          {userOrders.length === 0 ? (
            <div className="p-12 text-center rounded-2xl bg-white border border-slate-200 shadow-sm text-xs text-[#475569]">
              No orders placed yet.
            </div>
          ) : (
            userOrders.map((ord) => (
              <div
                key={ord.id}
                className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E2E8F0] pb-4 text-xs">
                  <div>
                    <span className="text-[#475569]">Order Reference:</span>
                    <strong className="text-[#0F172A] font-mono-numbers text-sm ml-2">{ord.orderNumber}</strong>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[#475569]">{new Date(ord.createdAt).toLocaleDateString()}</span>
                    <span className="px-2.5 py-1 rounded text-[11px] font-bold uppercase tracking-wider bg-sky-50 border border-sky-800 text-sky-800">
                      {ord.orderStatus}
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  {ord.items.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-4 text-xs">
                      <img
                        src={item.image}
                        alt={item.productName}
                        referrerPolicy="no-referrer"
                        className="w-12 h-12 rounded-lg object-cover bg-slate-900/35 border border-[#E2E8F0] shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h5 className="font-semibold text-[#0F172A] truncate">{item.productName}</h5>
                        <p className="text-[11px] text-[#475569]">
                          Qty: {item.quantity} {item.selectedColor && `· Color: ${item.selectedColor}`}
                        </p>
                      </div>
                      <span className="font-bold font-mono-numbers text-[#0F172A]">
                        ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2 text-slate-700">
                    <Truck className="w-4 h-4 text-[#2563EB]" />
                    <span>Courier Tracking: <strong className="font-mono-numbers text-[#0F172A]">{ord.trackingNumber || 'Pending Dispatch'}</strong></span>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="text-[#475569]">Payment: {ord.paymentMethod} (Verified)</span>
                    <span className="text-base font-bold font-mono-numbers text-[#2563EB]">
                      Total: ₹{ord.total.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 3: BOOKINGS */}
      {activeTab === 'bookings' && (
        <div className="space-y-4">
          {userBookings.length === 0 ? (
            <div className="p-12 text-center rounded-2xl bg-white border border-slate-200 shadow-sm text-xs text-[#475569]">
              No sessions currently booked.
            </div>
          ) : (
            userBookings.map((bkg) => (
              <div
                key={bkg.id}
                className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3 text-xs">
                  <div>
                    <span className="text-xs uppercase text-[#2563EB] font-bold block">
                      {bkg.format} Coaching
                    </span>
                    <h4 className="text-lg font-bold font-athletic uppercase text-[#0F172A] mt-0.5">
                      {bkg.serviceName}
                    </h4>
                  </div>
                  <span className={`px-2.5 py-1 rounded text-[11px] font-bold uppercase tracking-wider w-fit ${
                    bkg.status === 'confirmed'
                      ? 'bg-emerald-50 border border-emerald-800 text-emerald-800'
                      : bkg.status === 'rescheduled'
                      ? 'bg-amber-50 border border-amber-800 text-amber-800'
                      : 'bg-blue-50 border border-rose-800 text-blue-800'
                  }`}>
                    {bkg.status}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                  <div>
                    <span className="text-[#475569] block">Date:</span>
                    <strong className="text-[#0F172A] font-mono-numbers">{bkg.date}</strong>
                  </div>
                  <div>
                    <span className="text-[#475569] block">Time Slot:</span>
                    <strong className="text-[#2563EB] font-mono-numbers">{bkg.timeSlot}</strong>
                  </div>
                  <div>
                    <span className="text-[#475569] block">Video Link:</span>
                    {bkg.meetingUrl ? (
                      <a
                        href={bkg.meetingUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sky-600 hover:underline break-all font-mono-numbers"
                      >
                        {bkg.meetingUrl}
                      </a>
                    ) : (
                      <span className="text-slate-700">In-Person Gym (Delhi NCR)</span>
                    )}
                  </div>
                </div>

                {bkg.status !== 'cancelled' && (
                  <div className="pt-3 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3 text-xs">
                    <span className="text-[11px] text-[#475569]">
                      Free reschedule available up to 12 hours prior to scheduled session.
                    </span>

                    <div className="flex gap-2">
                      <button
                        onClick={() => setReschedulingBookingId(bkg.id)}
                        className="px-3 py-1.5 rounded-lg border border-[#E2E8F0] hover:border-blue-500 text-slate-700 hover:text-blue-700"
                      >
                        Reschedule
                      </button>
                      <button
                        onClick={() => cancelBooking(bkg.id)}
                        className="px-3 py-1.5 rounded-lg border border-rose-900 text-blue-600 hover:bg-blue-50"
                      >
                        Cancel Session
                      </button>
                    </div>
                  </div>
                )}

                {/* Inline Reschedule Dialog */}
                {reschedulingBookingId === bkg.id && (
                  <div className="p-4 rounded-xl bg-[#FFFFFF] border border-amber-800/60 space-y-3 mt-3 animate-in fade-in duration-200">
                    <div className="flex justify-between items-center text-xs">
                      <strong className="text-amber-800 uppercase">Reschedule Session:</strong>
                      <button onClick={() => setReschedulingBookingId(null)} className="text-slate-500 hover:text-blue-700">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div>
                        <label className="block text-[#475569] mb-1">New Date:</label>
                        <input
                          type="date"
                          value={newRescheduleDate}
                          onChange={(e) => setNewRescheduleDate(e.target.value)}
                          className="w-full bg-white border border-slate-200 shadow-sm rounded px-3 py-1.5 text-[#0F172A] outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[#475569] mb-1">New Slot:</label>
                        <select
                          value={newRescheduleSlot}
                          onChange={(e) => setNewRescheduleSlot(e.target.value)}
                          className="w-full bg-white border border-slate-200 shadow-sm rounded px-3 py-1.5 text-[#0F172A] outline-none"
                        >
                          <option value="07:00 AM - 08:00 AM IST">07:00 AM - 08:00 AM IST</option>
                          <option value="08:30 AM - 09:30 AM IST">08:30 AM - 09:30 AM IST</option>
                          <option value="10:00 AM - 11:00 AM IST">10:00 AM - 11:00 AM IST</option>
                          <option value="04:00 PM - 05:00 PM IST">04:00 PM - 05:00 PM IST</option>
                          <option value="05:30 PM - 06:30 PM IST">05:30 PM - 06:30 PM IST</option>
                          <option value="07:00 PM - 08:00 PM IST">07:00 PM - 08:00 PM IST</option>
                        </select>
                      </div>
                    </div>
                    <button
                      onClick={() => handleConfirmReschedule(bkg.id)}
                      className="px-4 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold uppercase tracking-wider rounded transition-colors"
                    >
                      Save New Slot
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 4: MY PROGRAMS */}
      {activeTab === 'programs' && (
        <div className="space-y-6">
          {userPrograms.length === 0 ? (
            <div className="p-12 text-center rounded-2xl bg-white border border-slate-200 shadow-sm text-xs text-[#475569]">
              You have not enrolled in any programs yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {userPrograms.map((prog) => (
                <div
                  key={prog.id}
                  className="rounded-2xl bg-white border border-slate-200 shadow-sm p-6 space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <span className="text-xs uppercase text-[#2563EB] font-bold">
                      {prog.category} · {prog.difficulty}
                    </span>
                    <h3 className="text-xl font-bold font-athletic uppercase text-[#0F172A]">
                      {prog.title}
                    </h3>
                    <p className="text-xs text-[#475569]">
                      {prog.split} · {prog.frequencyPerWeek} Days/Week
                    </p>
                  </div>

                  <button
                    onClick={() => openProgramDetail(prog)}
                    className="w-full py-3 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors flex items-center justify-center gap-2"
                  >
                    <span>View Curriculum & Log Workouts</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 5: DIGITAL DOWNLOADS */}
      {activeTab === 'downloads' && (
        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
          <h3 className="text-base font-bold font-athletic uppercase text-[#0F172A]">
            Authorized Digital Files & Masterclass PDF
          </h3>
          <p className="text-xs text-[#475569]">
            Protected download links. Downloads are restricted strictly to your verified account.
          </p>

          <div className="space-y-3 pt-2">
            <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] flex items-center justify-between gap-4 text-xs">
              <div>
                <strong className="text-[#0F172A] block font-semibold">
                  Biomechanics & Movement Optimization Masterclass (85-Page PDF)
                </strong>
                <span className="text-[11px] text-[#475569]">
                  Watermarked for {currentUser?.email} · File Size: 18.4 MB
                </span>
              </div>
              <button
                onClick={() => handleDownloadPdf('Biomechanics-Masterclass-Harshit.pdf')}
                className="px-4 py-2 bg-[#F8FAFC] hover:bg-[#E0F2FE] border border-[#E2E8F0] hover:border-[#2563EB] text-[#0F172A] text-xs font-semibold rounded-lg transition-colors flex items-center gap-2"
              >
                <Download className="w-3.5 h-3.5 text-[#2563EB]" />
                <span>Download PDF</span>
              </button>
            </div>

            <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] flex items-center justify-between gap-4 text-xs">
              <div>
                <strong className="text-[#0F172A] block font-semibold">
                  Progressive Overload RPE & Barbell Velocity Tracker (XLSX / Sheet)
                </strong>
                <span className="text-[11px] text-[#475569]">
                  Spreadsheet logging template · File Size: 1.2 MB
                </span>
              </div>
              <button
                onClick={() => handleDownloadPdf('TWH-RPE-Overload-Tracker.xlsx')}
                className="px-4 py-2 bg-[#F8FAFC] hover:bg-[#E0F2FE] border border-[#E2E8F0] hover:border-[#2563EB] text-[#0F172A] text-xs font-semibold rounded-lg transition-colors flex items-center gap-2"
              >
                <Download className="w-3.5 h-3.5 text-[#2563EB]" />
                <span>Download Template</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: WISHLIST */}
      {activeTab === 'wishlist' && (
        <div className="space-y-4">
          {wishlistedProducts.length === 0 ? (
            <div className="p-12 text-center rounded-2xl bg-white border border-slate-200 shadow-sm text-xs text-[#475569]">
              Your wishlist is currently empty.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {wishlistedProducts.map((prod) => (
                <div
                  key={prod.id}
                  className="rounded-2xl bg-white border border-slate-200 shadow-sm p-4 space-y-3"
                >
                  <img
                    src={prod.image}
                    alt={prod.name}
                    referrerPolicy="no-referrer"
                    className="w-full aspect-square object-cover rounded-xl"
                  />
                  <h4 className="font-bold text-[#0F172A] uppercase font-athletic text-sm truncate">
                    {prod.name}
                  </h4>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold font-mono-numbers text-[#0F172A]">
                      ₹{(prod.discountPrice ?? prod.price).toLocaleString('en-IN')}
                    </span>
                    <button
                      onClick={() => openProductDetail(prod)}
                      className="text-[#2563EB] hover:underline font-semibold"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
