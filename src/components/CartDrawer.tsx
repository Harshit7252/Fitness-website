import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Plus, Minus, Trash2, ArrowRight, Tag, ShieldCheck, ShoppingBag } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  onProceedToCheckout
}) => {
  const {
    cart,
    updateCartQuantity,
    removeFromCart,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    subtotal,
    discountAmount,
    shippingFee,
    taxAmount,
    cartTotal
  } = useApp();

  const [couponInput, setCouponInput] = useState('');

  if (!isOpen) return null;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const ok = applyCoupon(couponInput);
    if (ok) setCouponInput('');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#FFFFFF] border-l border-[#E2E8F0] text-[#0F172A] flex flex-col shadow-2xl">
          {/* Header */}
          <div className="p-6 border-b border-[#E2E8F0] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#2563EB]" />
              <h2 className="text-lg font-bold font-athletic uppercase tracking-wide">
                Your Shopping Cart
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-500 hover:text-blue-700 hover:bg-[#F8FAFC] transition-colors"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {cart.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center mx-auto text-[#475569]">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h3 className="text-base font-semibold text-[#0F172A]">Your cart is empty</h3>
                <p className="text-xs text-[#475569] max-w-xs mx-auto">
                  Browse our certified gym accessories, resistance training bands, and digital workout guides.
                </p>
                <button
                  onClick={onClose}
                  className="px-5 py-2.5 bg-white border border-slate-200 shadow-sm hover:border-[#2563EB] text-[#0F172A] text-xs font-semibold rounded-lg uppercase tracking-wider transition-colors"
                >
                  Continue Browsing
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {cart.map((item) => {
                  const unitPrice = item.product.discountPrice ?? item.product.price;
                  return (
                    <div
                      key={item.product.id + (item.selectedSize || '') + (item.selectedColor || '')}
                      className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm flex gap-4 items-center"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        referrerPolicy="no-referrer"
                        className="w-16 h-16 rounded-lg object-cover bg-slate-900/35 border border-[#E2E8F0] shrink-0"
                      />

                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-semibold text-[#0F172A] truncate">
                          {item.product.name}
                        </h4>
                        {(item.selectedColor || item.selectedSize) && (
                          <p className="text-xs text-[#475569] truncate mt-0.5">
                            {item.selectedColor} {item.selectedSize && `· Size: ${item.selectedSize}`}
                          </p>
                        )}
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-sm font-bold font-mono-numbers text-[#0F172A]">
                            ₹{unitPrice.toLocaleString('en-IN')}
                          </span>
                          {item.product.discountPrice && (
                            <span className="text-xs text-[#475569] line-through font-mono-numbers">
                              ₹{item.product.price.toLocaleString('en-IN')}
                            </span>
                          )}
                        </div>

                        {/* Quantity Controls */}
                        <div className="flex items-center gap-3 mt-3">
                          <div className="flex items-center border border-[#E2E8F0] rounded-lg bg-[#FFFFFF]">
                            <button
                              onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                              className="p-1 hover:text-[#2563EB] text-slate-700 transition-colors"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-2 text-xs font-mono-numbers font-medium">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                              className="p-1 hover:text-[#2563EB] text-slate-700 transition-colors"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <button
                            onClick={() => removeFromCart(item.product.id)}
                            className="text-xs text-blue-600 hover:text-blue-800 flex items-center gap-1 transition-colors ml-auto"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Coupon Code Section */}
            {cart.length > 0 && (
              <div className="pt-2">
                {appliedCoupon ? (
                  <div className="flex items-center justify-between p-3 rounded-lg bg-emerald-50 border border-emerald-800 text-emerald-800 text-xs">
                    <div className="flex items-center gap-2">
                      <Tag className="w-4 h-4 text-emerald-600" />
                      <span>Code <strong>{appliedCoupon}</strong> Applied (10% Off)</span>
                    </div>
                    <button
                      onClick={removeCoupon}
                      className="text-emerald-600 hover:text-blue-700 underline text-xs font-semibold"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Coupon Code (try HARSHIT10)"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      className="flex-1 bg-white border border-slate-200 shadow-sm focus:border-[#2563EB] rounded-lg px-3 py-2 text-xs text-[#0F172A] placeholder:text-slate-500 outline-none uppercase"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-white border border-slate-200 shadow-sm hover:border-blue-400 text-xs font-semibold text-[#0F172A] rounded-lg transition-colors"
                    >
                      Apply
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>

          {/* Footer Calculations & CTA */}
          {cart.length > 0 && (
            <div className="p-6 border-t border-[#E2E8F0] bg-[#F8FAFC] space-y-3">
              <div className="space-y-1.5 text-xs text-[#475569]">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-mono-numbers text-[#0F172A]">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-600">
                    <span>Discount (10%)</span>
                    <span className="font-mono-numbers">-₹{discountAmount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Standard Shipping</span>
                  <span className="font-mono-numbers">
                    {shippingFee === 0 ? (
                      <span className="text-emerald-600 font-semibold">FREE (Over ₹1,500)</span>
                    ) : (
                      `₹${shippingFee}`
                    )}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Applicable GST (18%)</span>
                  <span className="font-mono-numbers text-[#0F172A]">₹{taxAmount.toLocaleString('en-IN')}</span>
                </div>
                <div className="pt-2 border-t border-[#E2E8F0] flex justify-between text-base font-bold text-[#0F172A]">
                  <span>Estimated Total</span>
                  <span className="font-mono-numbers text-[#2563EB]">₹{cartTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <button
                onClick={() => {
                  onClose();
                  onProceedToCheckout();
                }}
                className="w-full py-3.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-all flex items-center justify-center gap-2 shadow-lg mt-4 active:scale-95"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-[#64748B] pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Secure 256-Bit SSL Encrypted Razorpay Checkout</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
