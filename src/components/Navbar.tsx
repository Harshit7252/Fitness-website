import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShoppingBag, Menu, X, User as UserIcon, Shield, Calendar } from 'lucide-react';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  openBooking: () => void;
  openCart: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  setCurrentTab,
  openBooking,
  openCart
}) => {
  const { cart, currentUser, toggleRole } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'anatomy', label: 'Muscle Map' },
    { id: 'workouts', label: 'Workouts' },
    { id: 'programs', label: 'Programs' },
    { id: 'shop', label: 'Shop' },
    { id: 'about', label: 'About' }
  ];

  const handleNavClick = (tabId: string) => {
    setCurrentTab(tabId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
        {/* Zone 1: Brand Wordmark */}
        <button
          onClick={() => handleNavClick('home')}
          className="text-xl sm:text-2xl font-bold tracking-wider text-[#0F172A] font-athletic uppercase whitespace-nowrap shrink-0 hover:text-blue-600 transition-colors text-left"
        >
          TRAIN WITH <span className="text-blue-600">HARSHIT</span>
        </button>

        {/* Zone 2: Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600">
          {navLinks.map((link) => {
            const isActive = currentTab === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`whitespace-nowrap shrink-0 transition-colors py-1 relative cursor-pointer ${
                  isActive ? 'text-blue-700 font-semibold' : 'hover:text-blue-600'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-blue-600 rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Actions */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* Role switcher indicator */}
          <button
            onClick={toggleRole}
            title={`Current mode: ${currentUser?.role === 'admin' ? 'Coach Admin' : 'Client Athlete'}. Click to toggle.`}
            className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 text-xs rounded-lg border transition-colors ${
              currentUser?.role === 'admin'
                ? 'bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100'
                : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-blue-700 hover:border-blue-300'
            }`}
          >
            {currentUser?.role === 'admin' ? (
              <>
                <Shield className="w-3.5 h-3.5 text-blue-600" />
                <span className="font-mono-numbers font-medium">ADMIN</span>
              </>
            ) : (
              <>
                <UserIcon className="w-3.5 h-3.5 text-slate-500" />
                <span>CLIENT</span>
              </>
            )}
          </button>

          {/* User Dashboard Link */}
          <button
            onClick={() => handleNavClick(currentUser?.role === 'admin' ? 'admin' : 'dashboard')}
            className={`p-2.5 rounded-lg border transition-colors ${
              currentTab === 'dashboard' || currentTab === 'admin'
                ? 'bg-blue-50 border-blue-600 text-blue-600'
                : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-blue-600 hover:border-blue-300'
            }`}
            title={currentUser?.role === 'admin' ? 'Coach Admin Portal' : 'My Account Dashboard'}
            aria-label="User Account"
          >
            {currentUser?.role === 'admin' ? (
              <Shield className="w-4 h-4" />
            ) : (
              <UserIcon className="w-4 h-4" />
            )}
          </button>

          {/* Cart Trigger */}
          <button
            onClick={openCart}
            className="relative p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-600 hover:text-blue-600 hover:border-blue-300 transition-colors"
            aria-label="View Shopping Cart"
          >
            <ShoppingBag className="w-4 h-4" />
            {cartItemCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-blue-600 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center font-mono-numbers shadow-md">
                {cartItemCount}
              </span>
            )}
          </button>

          {/* Primary CTA Button */}
          <button
            onClick={openBooking}
            className="hidden md:inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-all shadow-sm active:scale-95 whitespace-nowrap shrink-0"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Book Session</span>
          </button>

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-[#0F172A] hover:border-blue-300 transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-slate-200 bg-white px-4 pt-3 pb-6 space-y-2 shadow-lg">
          <div className="grid grid-cols-2 gap-2 pb-3 border-b border-slate-200">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  currentTab === link.id
                    ? 'bg-blue-50 text-blue-700 border border-blue-200 font-semibold'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-blue-600'
                }`}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => handleNavClick('certifications')}
              className={`text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                currentTab === 'certifications'
                  ? 'bg-blue-50 text-blue-700 border border-blue-200 font-semibold'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-blue-600'
              }`}
            >
              Certifications
            </button>
            <button
              onClick={() => handleNavClick('transformations')}
              className={`text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                currentTab === 'transformations'
                  ? 'bg-blue-50 text-blue-700 border border-blue-200 font-semibold'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-blue-600'
              }`}
            >
              Transformations
            </button>
            <button
              onClick={() => handleNavClick('contact')}
              className={`text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                currentTab === 'contact'
                  ? 'bg-blue-50 text-blue-700 border border-blue-200 font-semibold'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-blue-600'
              }`}
            >
              Contact
            </button>
          </div>

          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={openBooking}
              className="w-full flex items-center justify-center gap-2 py-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors"
            >
              <Calendar className="w-4 h-4" />
              <span>Book a Session</span>
            </button>

            <button
              onClick={() => handleNavClick(currentUser?.role === 'admin' ? 'admin' : 'dashboard')}
              className="w-full flex items-center justify-center gap-2 py-2.5 bg-slate-50 border border-slate-200 text-[#0F172A] text-xs font-medium rounded-lg hover:border-blue-300 transition-colors"
            >
              {currentUser?.role === 'admin' ? (
                <>
                  <Shield className="w-4 h-4 text-blue-600" />
                  <span>Coach Admin Portal</span>
                </>
              ) : (
                <>
                  <UserIcon className="w-4 h-4 text-slate-500" />
                  <span>Customer Dashboard</span>
                </>
              )}
            </button>

            <button
              onClick={toggleRole}
              className="w-full text-center text-xs text-slate-500 hover:text-blue-600 py-1"
            >
              Switch Role: Currently in {currentUser?.role === 'admin' ? 'Admin' : 'Client'} Mode
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
