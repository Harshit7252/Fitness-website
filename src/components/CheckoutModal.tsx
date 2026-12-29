import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { api } from '../services/api';
import { 
  X, 
  CreditCard, 
  Smartphone, 
  CheckCircle2, 
  ShieldCheck, 
  Truck, 
  ArrowLeft,
  Loader2
} from 'lucide-react';
import { Address } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onViewOrders: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  onViewOrders
}) => {
  const { 
    cart, 
    subtotal, 
    discountAmount, 
    shippingFee, 
    taxAmount, 
    cartTotal, 
    appliedCoupon,
    createOrder,
    currentUser 
  } = useApp();

  const [step, setStep] = useState<'details' | 'payment' | 'confirmed'>('details');
  const [isProcessing, setIsProcessing] = useState(false);
  const [createdOrderDetails, setCreatedOrderDetails] = useState<any>(null);

  // Address and contact form
  const [formData, setFormData] = useState({
    fullName: currentUser?.name || 'Harshit Enthusiast',
    email: currentUser?.email || 'client@trainwithharshit.com',
    phone: '+91 98765 43210',
    street: 'Plot 14, Ring Road, South Extension Part 2',
    city: 'New Delhi',
    state: 'Delhi',
    postalCode: '110049',
    country: 'India',
    paymentMethod: 'Razorpay' as 'Razorpay' | 'UPI' | 'Test Mode Sandbox',
    agreeTerms: true
  });

  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});

  if (!isOpen) return null;

  const validateDetails = () => {
    const errors: { [key: string]: string } = {};
    if (!formData.fullName.trim()) errors.fullName = 'Full name is required';
    if (!formData.email.trim() || !formData.email.includes('@')) errors.email = 'Valid email is required';
    if (!formData.phone.trim() || formData.phone.length < 10) errors.phone = 'Valid 10-digit mobile number required';
    if (!formData.street.trim()) errors.street = 'Delivery address required';
    if (!formData.city.trim()) errors.city = 'City required';
    if (!formData.postalCode.trim()) errors.postalCode = 'Postal PIN code required';
    if (!formData.agreeTerms) errors.agreeTerms = 'You must accept the terms & conditions';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleProceedToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateDetails()) {
      setStep('payment');
    }
  };

  const handleCompletePayment = async () => {
    setIsProcessing(true);

    try {
      // 1. Create payment order on backend
      const razorpayOrder = await api.createRazorpayOrder(cartTotal, 'rcpt_' + Date.now(), formData.email);

      // 2. Simulate or execute payment verification
      await api.verifyRazorpayPayment({
        razorpay_order_id: razorpayOrder.id,
        razorpay_payment_id: 'pay_' + Math.random().toString(36).substring(2, 10),
        razorpay_signature: 'sig_verified_mock_token'
      });

      // 3. Assemble full order items
      const orderItems = cart.map((item) => ({
        productId: item.product.id,
        productName: item.product.name,
        price: item.product.discountPrice ?? item.product.price,
        quantity: item.quantity,
        selectedSize: item.selectedSize,
        selectedColor: item.selectedColor,
        image: item.product.image
      }));

      const shippingAddress: Address = {
        fullName: formData.fullName,
        phone: formData.phone,
        street: formData.street,
        city: formData.city,
        state: formData.state,
        postalCode: formData.postalCode,
        country: formData.country
      };

      // 4. Save order in state/database
      const newOrder = createOrder({
        userId: currentUser?.id || 'usr-guest',
        customerName: formData.fullName,
        customerEmail: formData.email,
        customerPhone: formData.phone,
        shippingAddress,
        items: orderItems,
        subtotal,
        shippingFee,
        tax: taxAmount,
        discount: discountAmount,
        couponCode: appliedCoupon || undefined,
        total: cartTotal,
        paymentMethod: formData.paymentMethod,
        paymentStatus: 'paid',
        paymentId: razorpayOrder.id,
        orderStatus: 'Processing',
        trackingNumber: 'TWH-EXP-' + Math.floor(100000 + Math.random() * 900000)
      });

      setCreatedOrderDetails(newOrder);
      setStep('confirmed');
    } catch (err) {
      alert('Payment processing encountered an error. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative w-full max-w-2xl bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl shadow-2xl overflow-hidden my-8">
        {/* Top Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#E2E8F0]">
          <div>
            <span className="text-xs uppercase tracking-wider text-[#2563EB] font-semibold">
              Checkout & Verification
            </span>
            <h2 className="text-xl font-bold font-athletic uppercase text-[#0F172A] mt-0.5">
              {step === 'details' && 'Shipping & Contact Details'}
              {step === 'payment' && 'Complete Payment (Razorpay)'}
              {step === 'confirmed' && 'Order Confirmed'}
            </h2>
          </div>
          {step !== 'confirmed' && (
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-500 hover:text-blue-700 hover:bg-[#F8FAFC] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* STEP 1: Details Form */}
        {step === 'details' && (
          <form onSubmit={handleProceedToPayment} className="p-6 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-700 mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full bg-white border border-slate-200 shadow-sm focus:border-[#2563EB] rounded-lg px-3.5 py-2.5 text-sm text-[#0F172A] outline-none"
                  placeholder="e.g. Rahul Sharma"
                />
                {formErrors.fullName && (
                  <p className="text-xs text-blue-600 mt-1">{formErrors.fullName}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-700 mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-white border border-slate-200 shadow-sm focus:border-[#2563EB] rounded-lg px-3.5 py-2.5 text-sm text-[#0F172A] outline-none"
                  placeholder="name@example.com"
                />
                {formErrors.email && (
                  <p className="text-xs text-blue-600 mt-1">{formErrors.email}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-700 mb-1.5">
                  Mobile Number (India) *
                </label>
                <input
                  type="text"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-white border border-slate-200 shadow-sm focus:border-[#2563EB] rounded-lg px-3.5 py-2.5 text-sm text-[#0F172A] outline-none font-mono-numbers"
                  placeholder="+91 98765 43210"
                />
                {formErrors.phone && (
                  <p className="text-xs text-blue-600 mt-1">{formErrors.phone}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-700 mb-1.5">
                  PIN Code *
                </label>
                <input
                  type="text"
                  value={formData.postalCode}
                  onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                  className="w-full bg-white border border-slate-200 shadow-sm focus:border-[#2563EB] rounded-lg px-3.5 py-2.5 text-sm text-[#0F172A] outline-none font-mono-numbers"
                  placeholder="110001"
                />
                {formErrors.postalCode && (
                  <p className="text-xs text-blue-600 mt-1">{formErrors.postalCode}</p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-slate-700 mb-1.5">
                Street Address / Flat / Floor *
              </label>
              <input
                type="text"
                value={formData.street}
                onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                className="w-full bg-white border border-slate-200 shadow-sm focus:border-[#2563EB] rounded-lg px-3.5 py-2.5 text-sm text-[#0F172A] outline-none"
                placeholder="Apartment, Street address, Landmark"
              />
              {formErrors.street && (
                <p className="text-xs text-blue-600 mt-1">{formErrors.street}</p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-700 mb-1.5">
                  City *
                </label>
                <input
                  type="text"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full bg-white border border-slate-200 shadow-sm focus:border-[#2563EB] rounded-lg px-3.5 py-2.5 text-sm text-[#0F172A] outline-none"
                  placeholder="New Delhi"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-700 mb-1.5">
                  State
                </label>
                <input
                  type="text"
                  value={formData.state}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                  className="w-full bg-white border border-slate-200 shadow-sm focus:border-[#2563EB] rounded-lg px-3.5 py-2.5 text-sm text-[#0F172A] outline-none"
                  placeholder="Delhi"
                />
              </div>
            </div>

            {/* Terms checkbox */}
            <div className="pt-2">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.agreeTerms}
                  onChange={(e) => setFormData({ ...formData, agreeTerms: e.target.checked })}
                  className="mt-1 accent-[#2563EB] rounded"
                />
                <span className="text-xs text-[#475569] leading-relaxed">
                  I agree to the Terms of Service, Privacy Policy, and confirm that all shipping credentials entered above are accurate for delivery within India.
                </span>
              </label>
              {formErrors.agreeTerms && (
                <p className="text-xs text-blue-600 mt-1">{formErrors.agreeTerms}</p>
              )}
            </div>

            {/* Summary Preview */}
            <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm flex justify-between items-center text-sm">
              <span className="text-[#475569]">{cart.length} item(s) to be shipped</span>
              <span className="font-bold font-mono-numbers text-[#0F172A] text-base">
                Total: ₹{cartTotal.toLocaleString('en-IN')}
              </span>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="w-1/3 py-3 rounded-lg border border-[#E2E8F0] text-slate-700 hover:text-blue-700 text-xs font-semibold uppercase transition-colors"
              >
                Back to Cart
              </button>
              <button
                type="submit"
                className="w-2/3 py-3 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-lg"
              >
                Continue to Payment
              </button>
            </div>
          </form>
        )}

        {/* STEP 2: Razorpay Payment Screen */}
        {step === 'payment' && (
          <div className="p-6 space-y-6">
            <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-center justify-between text-xs text-[#475569]">
                <span>Recipient: {formData.fullName} ({formData.phone})</span>
                <button
                  onClick={() => setStep('details')}
                  className="text-[#2563EB] hover:underline"
                >
                  Edit Address
                </button>
              </div>
              <p className="text-xs text-slate-700">
                {formData.street}, {formData.city}, {formData.state} - {formData.postalCode}
              </p>
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-3">
              <label className="block text-xs font-semibold uppercase text-slate-700">
                Choose Payment Method
              </label>

              <div
                onClick={() => setFormData({ ...formData, paymentMethod: 'Razorpay' })}
                className={`p-4 rounded-xl border cursor-pointer flex items-center justify-between transition-all ${
                  formData.paymentMethod === 'Razorpay'
                    ? 'bg-blue-50 border-[#2563EB] text-[#0F172A]'
                    : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#475569] hover:border-blue-400'
                }`}
              >
                <div className="flex items-center gap-3">
                  <CreditCard className="w-5 h-5 text-[#2563EB]" />
                  <div>
                    <h4 className="text-sm font-semibold text-[#0F172A]">Razorpay Payment Gateway</h4>
                    <p className="text-xs text-[#475569]">Credit / Debit Cards, NetBanking, Wallets</p>
                  </div>
                </div>
                <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                  formData.paymentMethod === 'Razorpay' ? 'border-[#2563EB]' : 'border-slate-600'
                }`}>
                  {formData.paymentMethod === 'Razorpay' && (
                    <div className="w-2 h-2 rounded-full bg-[#2563EB]" />
                  )}
                </div>
              </div>

              <div
                onClick={() => setFormData({ ...formData, paymentMethod: 'UPI' })}
                className={`p-4 rounded-xl border cursor-pointer flex items-center justify-between transition-all ${
                  formData.paymentMethod === 'UPI'
                    ? 'bg-blue-50 border-[#2563EB] text-[#0F172A]'
                    : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#475569] hover:border-blue-400'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Smartphone className="w-5 h-5 text-emerald-600" />
                  <div>
                    <h4 className="text-sm font-semibold text-[#0F172A]">Instant UPI</h4>
                    <p className="text-xs text-[#475569]">Google Pay, PhonePe, Paytm, BHIM</p>
                  </div>
                </div>
                <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                  formData.paymentMethod === 'UPI' ? 'border-[#2563EB]' : 'border-slate-600'
                }`}>
                  {formData.paymentMethod === 'UPI' && (
                    <div className="w-2 h-2 rounded-full bg-[#2563EB]" />
                  )}
                </div>
              </div>
            </div>

            {/* Sandbox Notice */}
            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-800/60 text-amber-200 text-xs flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <strong className="block text-amber-800">Sandbox Test Environment Active</strong>
                <span>
                  Payments will be authenticated through simulated Razorpay endpoints with HMAC verification. No real bank debits will occur during testing.
                </span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStep('details')}
                disabled={isProcessing}
                className="w-1/3 py-3 rounded-lg border border-[#E2E8F0] text-slate-700 hover:text-blue-700 text-xs font-semibold uppercase transition-colors flex items-center justify-center gap-1.5"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>
              <button
                type="button"
                onClick={handleCompletePayment}
                disabled={isProcessing}
                className="w-2/3 py-3 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-lg flex items-center justify-center gap-2"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Verifying with Razorpay...</span>
                  </>
                ) : (
                  <>
                    <span>Pay ₹{cartTotal.toLocaleString('en-IN')} Now</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Confirmed State */}
        {step === 'confirmed' && createdOrderDetails && (
          <div className="p-8 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-600 flex items-center justify-center mx-auto text-emerald-600">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-1.5">
              <span className="text-xs uppercase tracking-wider text-[#475569] font-semibold">
                Payment Verified & Authorized
              </span>
              <h3 className="text-2xl font-bold font-athletic uppercase text-[#0F172A]">
                Thank You, {createdOrderDetails.customerName}!
              </h3>
              <p className="text-sm text-[#475569]">
                Your order has been logged into the fulfillment queue.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm max-w-md mx-auto text-left space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-[#475569]">Order Reference:</span>
                <span className="font-bold text-[#0F172A] font-mono-numbers">{createdOrderDetails.orderNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#475569]">Payment Status:</span>
                <span className="text-emerald-600 font-semibold uppercase">{createdOrderDetails.paymentStatus}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#475569]">Fulfillment Status:</span>
                <span className="text-sky-600 font-semibold uppercase">{createdOrderDetails.orderStatus}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#475569]">Courier Tracking:</span>
                <span className="font-mono-numbers text-[#0F172A]">{createdOrderDetails.trackingNumber}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#E2E8F0] text-sm font-bold">
                <span className="text-[#0F172A]">Amount Paid:</span>
                <span className="text-[#2563EB] font-mono-numbers">₹{createdOrderDetails.total.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto pt-2">
              <button
                onClick={() => {
                  onClose();
                  onViewOrders();
                }}
                className="flex-1 py-3 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <Truck className="w-4 h-4" />
                <span>Track in Dashboard</span>
              </button>
              <button
                onClick={onClose}
                className="py-3 px-5 rounded-lg border border-[#E2E8F0] text-slate-700 hover:text-blue-700 text-xs font-semibold uppercase transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
