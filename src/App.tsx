import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ToastContainer } from './components/ToastContainer';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { BookingModal } from './components/BookingModal';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ProgramDetailModal } from './components/ProgramDetailModal';
import { CertificateModal } from './components/CertificateModal';
import { PolicyModal } from './components/PolicyModal';

import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProgramsPage } from './pages/ProgramsPage';
import { WorkoutLibraryPage } from './pages/WorkoutLibraryPage';
import { ShopPage } from './pages/ShopPage';
import { CertificationsPage } from './pages/CertificationsPage';
import { TransformationsPage } from './pages/TransformationsPage';
import { ContactPage } from './pages/ContactPage';
import { CustomerDashboardPage } from './pages/CustomerDashboardPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { AnatomyPage } from './pages/AnatomyPage';

import { Product, TrainingProgram, Certification } from './types';

const MainApp: React.FC = () => {
  const { currentUser } = useApp();

  const [currentTab, setCurrentTab] = useState<string>('home');

  // Modal States
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingServiceId, setBookingServiceId] = useState<string | undefined>(undefined);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedProgram, setSelectedProgram] = useState<TrainingProgram | null>(null);
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);
  const [activePolicy, setActivePolicy] = useState<string | null>(null);

  const openBookingWithService = (serviceId?: string) => {
    setBookingServiceId(serviceId);
    setIsBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#0F172A] flex flex-col font-sans selection:bg-[#2563EB] selection:text-white">
      {/* Sticky Top Navigation */}
      <Navbar
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        openBooking={() => openBookingWithService()}
        openCart={() => setIsCartOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {currentTab === 'home' && (
          <HomePage
            setCurrentTab={setCurrentTab}
            openBooking={openBookingWithService}
            openCertificate={(cert) => setSelectedCert(cert)}
            openProductDetail={(prod) => setSelectedProduct(prod)}
            openProgramDetail={(prog) => setSelectedProgram(prog)}
          />
        )}

        {currentTab === 'about' && (
          <AboutPage
            openBooking={() => openBookingWithService()}
            setCurrentTab={setCurrentTab}
          />
        )}

        {currentTab === 'programs' && (
          <ProgramsPage
            openProgramDetail={(prog) => setSelectedProgram(prog)}
          />
        )}

        {currentTab === 'workouts' && (
          <WorkoutLibraryPage />
        )}

        {currentTab === 'anatomy' && (
          <AnatomyPage openBooking={() => openBookingWithService()} />
        )}

        {currentTab === 'shop' && (
          <ShopPage
            openProductDetail={(prod) => setSelectedProduct(prod)}
            openCart={() => setIsCartOpen(true)}
          />
        )}

        {currentTab === 'certifications' && (
          <CertificationsPage
            openCertificate={(cert) => setSelectedCert(cert)}
          />
        )}

        {currentTab === 'transformations' && (
          <TransformationsPage
            openBooking={() => openBookingWithService()}
          />
        )}

        {currentTab === 'contact' && (
          <ContactPage />
        )}

        {currentTab === 'dashboard' && (
          <CustomerDashboardPage
            openProgramDetail={(prog) => setSelectedProgram(prog)}
            openProductDetail={(prod) => setSelectedProduct(prod)}
            openBooking={() => openBookingWithService()}
          />
        )}

        {currentTab === 'admin' && (
          <AdminDashboardPage />
        )}
      </main>

      {/* Global Footer */}
      <Footer
        setCurrentTab={setCurrentTab}
        openPolicyModal={(policy) => setActivePolicy(policy)}
      />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onProceedToCheckout={() => setIsCheckoutOpen(true)}
      />

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        onViewOrders={() => setCurrentTab('dashboard')}
      />

      {/* Booking Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        onViewBookings={() => setCurrentTab('dashboard')}
        preselectedServiceId={bookingServiceId}
      />

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        openCart={() => setIsCartOpen(true)}
      />

      {/* Program Detail Modal */}
      <ProgramDetailModal
        program={selectedProgram}
        onClose={() => setSelectedProgram(null)}
        onOpenDashboard={() => setCurrentTab('dashboard')}
      />

      {/* Certificate Viewer Lightbox */}
      <CertificateModal
        cert={selectedCert}
        onClose={() => setSelectedCert(null)}
      />

      {/* Policy Modal */}
      <PolicyModal
        policyType={activePolicy}
        onClose={() => setActivePolicy(null)}
      />

      {/* Global Toast Notification Container */}
      <ToastContainer />
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <MainApp />
    </AppProvider>
  );
}

export default App;
