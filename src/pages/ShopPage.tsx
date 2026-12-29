import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Product } from '../types';
import { 
  Search, 
  ShoppingBag, 
  ArrowUpRight, 
  ShieldCheck, 
  Sparkles,
  Heart
} from 'lucide-react';

interface ShopPageProps {
  openProductDetail: (product: Product) => void;
  openCart: () => void;
}

export const ShopPage: React.FC<ShopPageProps> = ({ openProductDetail, openCart }) => {
  const { products, addToCart, wishlistIds, toggleWishlist } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high'>('featured');

  const categories = [
    'All',
    'Accessories',
    'Equipment',
    'Digital Guides'
  ];

  const filteredProducts = products.filter((prod) => {
    if (!prod.isPublished) return false;
    const matchesSearch =
      prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.sku.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || prod.category === selectedCategory;
    return matchesSearch && matchesCategory;
  }).sort((a, b) => {
    const priceA = a.discountPrice ?? a.price;
    const priceB = b.discountPrice ?? b.price;
    if (sortBy === 'price-low') return priceA - priceB;
    if (sortBy === 'price-high') return priceB - priceA;
    return 0;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Header */}
      <div className="space-y-3">
        <span className="text-xs uppercase tracking-widest text-[#2563EB] font-bold">
          ATHLETE GEAR & DIGITAL GUIDES
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold font-athletic uppercase tracking-tight text-[#0F172A]">
          THE FITNESS SHOP
        </h1>
        <p className="text-sm text-[#475569] max-w-2xl leading-relaxed">
          High-durability accessories, resistance loops, stainless steel hydration bottles, and certified biomechanics manuals designed to elevate your lifting regime.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Search */}
          <div className="md:col-span-8 relative">
            <Search className="w-4 h-4 text-[#475569] absolute left-3.5 top-3.5" />
            <input
              type="text"
              placeholder="Search gear by name, SKU, or keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#FFFFFF] border border-[#E2E8F0] focus:border-[#2563EB] rounded-lg pl-10 pr-4 py-2.5 text-xs sm:text-sm text-[#0F172A] placeholder:text-slate-500 outline-none"
            />
          </div>

          {/* Sort By */}
          <div className="md:col-span-4">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full bg-[#FFFFFF] border border-[#E2E8F0] focus:border-[#2563EB] rounded-lg px-3.5 py-2.5 text-xs sm:text-sm text-[#0F172A] outline-none cursor-pointer"
            >
              <option value="featured" className="bg-[#F8FAFC]">Sort: Featured Products</option>
              <option value="price-low" className="bg-[#F8FAFC]">Price: Low to High</option>
              <option value="price-high" className="bg-[#F8FAFC]">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Category Horizontal Buttons */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#E2E8F0]">
          <span className="text-xs text-[#475569] mr-2">Category:</span>
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  isSelected
                    ? 'bg-[#2563EB] text-white shadow'
                    : 'bg-[#FFFFFF] border border-[#E2E8F0] text-[#475569] hover:text-blue-700 hover:border-blue-400'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Product Catalog Grid */}
      {filteredProducts.length === 0 ? (
        <div className="p-16 text-center rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
          <ShoppingBag className="w-10 h-10 text-[#475569] mx-auto" />
          <h3 className="text-base font-bold text-[#0F172A] uppercase font-athletic">No Products Found</h3>
          <p className="text-xs text-[#475569]">
            No equipment or accessories match your filter criteria.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
            }}
            className="px-4 py-2 bg-[#FFFFFF] border border-[#E2E8F0] text-xs font-semibold text-[#0F172A] rounded-lg hover:border-[#2563EB]"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => {
            const isWishlisted = wishlistIds.includes(product.id);
            const unitPrice = product.discountPrice ?? product.price;

            return (
              <div
                key={product.id}
                className="rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-[#2563EB] overflow-hidden flex flex-col justify-between transition-all group"
              >
                <div>
                  <div className="relative aspect-square overflow-hidden bg-slate-900/50 cursor-pointer">
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      onClick={() => openProductDetail(product)}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    {product.discountPrice && (
                      <div className="absolute top-3 left-3 bg-[#2563EB] text-white px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider shadow">
                        Save ₹{(product.price - product.discountPrice).toLocaleString('en-IN')}
                      </div>
                    )}

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleWishlist(product.id);
                      }}
                      className="absolute top-3 right-3 p-2 rounded-full bg-[#FFFFFF]/80 border border-[#E2E8F0] text-slate-700 hover:text-blue-700 transition-colors"
                      aria-label="Save to wishlist"
                    >
                      <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-[#2563EB] text-[#2563EB]' : ''}`} />
                    </button>

                    <div className="absolute bottom-3 left-3 bg-white/95 shadow-sm backdrop-blur-md px-2.5 py-1 rounded text-[10px] font-mono-numbers text-slate-700 border border-[#E2E8F0]">
                      {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                    </div>
                  </div>

                  <div className="p-6 space-y-2">
                    <span className="text-[11px] uppercase tracking-wider text-[#475569] font-semibold block">
                      {product.category} · SKU: {product.sku}
                    </span>
                    <h3
                      onClick={() => openProductDetail(product)}
                      className="text-base font-bold font-athletic uppercase text-[#0F172A] line-clamp-1 cursor-pointer hover:text-[#2563EB] transition-colors"
                    >
                      {product.name}
                    </h3>
                    <p className="text-xs text-[#475569] line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0 border-t border-[#E2E8F0] mt-4 flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold font-mono-numbers text-[#0F172A]">
                        ₹{unitPrice.toLocaleString('en-IN')}
                      </span>
                      {product.discountPrice && (
                        <span className="text-xs text-[#475569] line-through font-mono-numbers">
                          ₹{product.price.toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] text-emerald-600 font-semibold block">Verified Product</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => openProductDetail(product)}
                      className="p-2.5 rounded-lg border border-[#E2E8F0] hover:border-blue-400 text-slate-700 hover:text-blue-700 transition-colors"
                      title="View Details"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => {
                        addToCart(product, 1);
                        openCart();
                      }}
                      disabled={product.stock === 0}
                      className={`px-3.5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-1.5 shadow ${
                        product.stock > 0
                          ? 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white active:scale-95'
                          : 'bg-[#E2E8F0] text-slate-500 cursor-not-allowed'
                      }`}
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>{product.stock > 0 ? 'Add' : 'Sold Out'}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
