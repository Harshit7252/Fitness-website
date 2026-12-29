import React, { useState } from 'react';
import { Product } from '../types';
import { useApp } from '../context/AppContext';
import { 
  X, 
  ShoppingBag, 
  CheckCircle2, 
  ShieldCheck, 
  Truck, 
  Plus, 
  Minus, 
  Heart,
  Share2
} from 'lucide-react';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  openCart: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  openCart
}) => {
  const { addToCart, wishlistIds, toggleWishlist, showToast } = useApp();

  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState<string | undefined>(
    product?.variants?.colors?.[0]
  );
  const [selectedSize, setSelectedSize] = useState<string | undefined>(
    product?.variants?.sizes?.[0]
  );

  if (!product) return null;

  const isWishlisted = wishlistIds.includes(product.id);
  const currentPrice = product.discountPrice ?? product.price;

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedSize, selectedColor);
    onClose();
    openCart();
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    showToast('Product link copied to clipboard.');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative w-full max-w-3xl bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl shadow-2xl overflow-hidden my-8">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#E2E8F0]">
          <div>
            <span className="text-xs uppercase tracking-wider text-[#475569] font-semibold">
              {product.category} · SKU: {product.sku}
            </span>
            <h2 className="text-xl font-bold font-athletic uppercase text-[#0F172A] mt-0.5">
              {product.name}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 hover:text-blue-700 hover:bg-[#F8FAFC] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Product Image Showcase */}
          <div className="space-y-3">
            <div className="relative aspect-square rounded-xl overflow-hidden bg-slate-900/50 border border-[#E2E8F0]">
              <img
                src={product.image}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              {product.discountPrice && (
                <div className="absolute top-3 left-3 bg-[#2563EB] text-white px-2.5 py-1 rounded text-xs font-bold uppercase tracking-wider">
                  Save ₹{(product.price - product.discountPrice).toLocaleString('en-IN')}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between text-xs text-[#475569] px-1">
              <span className="flex items-center gap-1.5 text-emerald-600 font-semibold">
                <ShieldCheck className="w-4 h-4" />
                <span>Genuine Inventory ({product.stock} in stock)</span>
              </span>
              <button
                onClick={handleShare}
                className="hover:text-blue-700 flex items-center gap-1 transition-colors"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Share</span>
              </button>
            </div>
          </div>

          {/* Details & Purchase controls */}
          <div className="space-y-6">
            {/* Price Box */}
            <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm">
              <span className="text-xs text-[#475569] block">Price in Indian Rupees (INR)</span>
              <div className="flex items-baseline gap-3 mt-1">
                <span className="text-2xl font-bold font-mono-numbers text-[#0F172A]">
                  ₹{currentPrice.toLocaleString('en-IN')}
                </span>
                {product.discountPrice && (
                  <span className="text-sm text-[#475569] line-through font-mono-numbers">
                    ₹{product.price.toLocaleString('en-IN')}
                  </span>
                )}
              </div>
              <span className="text-[11px] text-slate-500 mt-1 block">
                Inclusive of all taxes (GST 18% calculated at checkout)
              </span>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <h4 className="text-xs uppercase tracking-wider text-slate-700 font-bold">
                Product Details
              </h4>
              <p className="text-xs text-[#475569] leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Variants: Colors */}
            {product.variants?.colors && product.variants.colors.length > 0 && (
              <div className="space-y-2">
                <span className="text-xs uppercase tracking-wider text-slate-700 font-bold block">
                  Color Option:
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.variants.colors.map((c) => (
                    <button
                      key={c}
                      onClick={() => setSelectedColor(c)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                        selectedColor === c
                          ? 'bg-[#2563EB] text-white shadow'
                          : 'bg-white border border-slate-200 shadow-sm text-slate-700 hover:text-blue-700'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Variants: Sizes */}
            {product.variants?.sizes && product.variants.sizes.length > 0 && (
              <div className="space-y-2">
                <span className="text-xs uppercase tracking-wider text-slate-700 font-bold block">
                  Select Size:
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.variants.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono-numbers font-medium transition-colors ${
                        selectedSize === s
                          ? 'bg-[#2563EB] text-white shadow'
                          : 'bg-white border border-slate-200 shadow-sm text-slate-700 hover:text-blue-700'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Features Checklist */}
            <div className="space-y-1.5">
              <span className="text-xs uppercase tracking-wider text-slate-700 font-bold block">
                Key Specifications:
              </span>
              <ul className="space-y-1 text-xs text-slate-700">
                {product.features.map((feat, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quantity and Actions */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-4">
                <span className="text-xs font-semibold text-slate-700">Quantity:</span>
                <div className="flex items-center border border-[#E2E8F0] rounded-lg bg-[#F8FAFC]">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="p-1.5 text-slate-700 hover:text-[#2563EB] transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-3 text-xs font-mono-numbers font-bold text-[#0F172A]">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                    className="p-1.5 text-slate-700 hover:text-[#2563EB] transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  className={`flex-1 py-3 px-6 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg ${
                    product.stock > 0
                      ? 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white active:scale-95'
                      : 'bg-[#E2E8F0] text-slate-500 cursor-not-allowed'
                  }`}
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{product.stock > 0 ? 'Add to Shopping Cart' : 'Out of Stock'}</span>
                </button>

                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`p-3 rounded-lg border transition-colors ${
                    isWishlisted
                      ? 'bg-blue-50 border-[#2563EB] text-[#2563EB]'
                      : 'bg-[#F8FAFC] border-[#E2E8F0] text-slate-500 hover:text-blue-700'
                  }`}
                  title={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                >
                  <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 text-[11px] text-[#475569] pt-1">
              <Truck className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>Standard delivery across India within 3–5 business days</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
