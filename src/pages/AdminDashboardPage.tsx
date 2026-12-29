import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Shield, 
  Package, 
  ShoppingBag, 
  Calendar, 
  Award, 
  MessageSquare, 
  Plus, 
  Trash2, 
  Edit3, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  BarChart3, 
  Truck, 
  X,
  ExternalLink,
  Save,
  Eye,
  RefreshCw
} from 'lucide-react';
import { Product, Certification } from '../types';

export const AdminDashboardPage: React.FC = () => {
  const { 
    currentUser, 
    toggleRole, 
    products, 
    addProduct, 
    updateProduct, 
    deleteProduct,
    orders, 
    updateOrderStatus,
    bookings, 
    cancelBooking,
    certifications, 
    addCertification, 
    deleteCertification,
    testimonials, 
    toggleApproveTestimonial, 
    deleteTestimonial,
    inquiries, 
    updateInquiryStatus,
    showToast 
  } = useApp();

  const [activeAdminTab, setActiveAdminTab] = useState<'overview' | 'products' | 'orders' | 'bookings' | 'certs' | 'inquiries' | 'testimonials'>('overview');

  // New Product Modal State
  const [showAddProductModal, setShowAddProductModal] = useState(false);
  const [newProdName, setNewProdName] = useState('');
  const [newProdCategory, setNewProdCategory] = useState<'Accessories' | 'Equipment' | 'Apparel' | 'Digital Guides'>('Accessories');
  const [newProdPrice, setNewProdPrice] = useState(999);
  const [newProdDiscountPrice, setNewProdDiscountPrice] = useState<number | undefined>(undefined);
  const [newProdStock, setNewProdStock] = useState(25);
  const [newProdSku, setNewProdSku] = useState('TWH-NEW-01');
  const [newProdDesc, setNewProdDesc] = useState('');
  const [newProdImage, setNewProdImage] = useState('/src/assets/images/shop_resistance_bands_1793013596048.jpg');

  // New Certification Modal State
  const [showAddCertModal, setShowAddCertModal] = useState(false);
  const [newCertTitle, setNewCertTitle] = useState('');
  const [newCertOrg, setNewCertOrg] = useState('');
  const [newCertDate, setNewCertDate] = useState('2025-05-10');
  const [newCertUrl, setNewCertUrl] = useState('');
  const [newCertDesc, setNewCertDesc] = useState('');
  const [newCertImage, setNewCertImage] = useState('/src/assets/images/trainer_about_portrait_1793013595682.jpg');

  // Tracking number edit state
  const [editingTrackingOrderId, setEditingTrackingOrderId] = useState<string | null>(null);
  const [trackingInput, setTrackingInput] = useState('');

  // Analytics computations
  const totalSales = orders.reduce((sum, o) => sum + (o.paymentStatus === 'paid' ? o.total : 0), 0);
  const lowStockCount = products.filter((p) => p.stock < 10).length;
  const pendingOrders = orders.filter((o) => o.orderStatus === 'Processing').length;
  const upcomingBookings = bookings.filter((b) => b.status === 'confirmed').length;

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName.trim()) {
      showToast('Product name is required', 'error');
      return;
    }
    addProduct({
      name: newProdName,
      category: newProdCategory,
      price: Number(newProdPrice),
      discountPrice: newProdDiscountPrice ? Number(newProdDiscountPrice) : undefined,
      stock: Number(newProdStock),
      sku: newProdSku,
      description: newProdDesc || 'Premium athlete equipment tested for durability and performance.',
      image: newProdImage,
      features: ['Heavy-duty commercial grade', 'Tested by Coach Harshit'],
      isPublished: true
    });
    setShowAddProductModal(false);
    setNewProdName('');
  };

  const handleCreateCert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCertTitle.trim() || !newCertOrg.trim()) {
      showToast('Title and organization are required', 'error');
      return;
    }
    addCertification({
      title: newCertTitle,
      issuingOrg: newCertOrg,
      dateObtained: newCertDate,
      verificationUrl: newCertUrl || undefined,
      description: newCertDesc || 'Accredited fitness coaching qualification verified by issuing council.',
      image: newCertImage
    });
    setShowAddCertModal(false);
    setNewCertTitle('');
  };

  const handleSaveTracking = (orderId: string) => {
    if (!trackingInput.trim()) return;
    updateOrderStatus(orderId, 'Shipped', trackingInput);
    setEditingTrackingOrderId(null);
    setTrackingInput('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Top Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#F8FAFC] border border-blue-100 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center text-[#2563EB]">
            <Shield className="w-8 h-8" />
          </div>
          <div>
            <span className="text-xs uppercase tracking-wider text-[#2563EB] font-bold">
              PROTECTED COACHING CONTROL CENTER
            </span>
            <h1 className="text-2xl font-bold font-athletic uppercase text-[#0F172A] mt-0.5">
              TRAINER ADMINISTRATION DASHBOARD
            </h1>
            <p className="text-xs text-[#475569]">
              Logged in as Administrator (Coach Harshit) · Authoritative Database State
            </p>
          </div>
        </div>

        <button
          onClick={toggleRole}
          className="px-4 py-2.5 bg-[#FFFFFF] hover:bg-[#E0F2FE] border border-[#E2E8F0] text-slate-700 hover:text-blue-700 text-xs font-semibold rounded-lg transition-colors"
        >
          Switch Back to Client View
        </button>
      </div>

      {/* Admin Module Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#E2E8F0] pb-3">
        {[
          { id: 'overview', label: 'Overview & KPIs', icon: BarChart3 },
          { id: 'products', label: `Products (${products.length})`, icon: Package },
          { id: 'orders', label: `Orders (${orders.length})`, icon: ShoppingBag },
          { id: 'bookings', label: `Appointments (${bookings.length})`, icon: Calendar },
          { id: 'certs', label: `Certifications (${certifications.length})`, icon: Award },
          { id: 'inquiries', label: `Leads & Inquiries (${inquiries.length})`, icon: MessageSquare },
          { id: 'testimonials', label: `Testimonials (${testimonials.length})`, icon: CheckCircle2 }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeAdminTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveAdminTab(tab.id as any)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors ${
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

      {/* MODULE 1: OVERVIEW & ANALYTICS */}
      {activeAdminTab === 'overview' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-1">
              <span className="text-xs uppercase text-[#475569]">Total Verified Sales</span>
              <div className="text-2xl font-bold font-mono-numbers text-[#0F172A]">
                ₹{totalSales.toLocaleString('en-IN')}
              </div>
              <span className="text-[11px] text-emerald-600">From Razorpay test orders</span>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-1">
              <span className="text-xs uppercase text-[#475569]">Orders to Fulfill</span>
              <div className="text-2xl font-bold font-mono-numbers text-[#2563EB]">
                {pendingOrders}
              </div>
              <span className="text-[11px] text-slate-500">Processing in queue</span>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-1">
              <span className="text-xs uppercase text-[#475569]">Confirmed Sessions</span>
              <div className="text-2xl font-bold font-mono-numbers text-[#0F172A]">
                {upcomingBookings}
              </div>
              <span className="text-[11px] text-sky-600">In calendar schedule</span>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-1">
              <span className="text-xs uppercase text-[#475569]">Low-Stock Alerts</span>
              <div className="text-2xl font-bold font-mono-numbers text-amber-600">
                {lowStockCount}
              </div>
              <span className="text-[11px] text-slate-500">Products with &lt; 10 units</span>
            </div>
          </div>

          {/* Quick Tables: Recent Orders & Upcoming Sessions */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Recent Orders */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold font-athletic uppercase text-[#0F172A]">
                  Recent Orders
                </h3>
                <button
                  onClick={() => setActiveAdminTab('orders')}
                  className="text-xs text-[#2563EB] hover:underline"
                >
                  View All
                </button>
              </div>

              <div className="space-y-3">
                {orders.slice(0, 3).map((ord) => (
                  <div
                    key={ord.id}
                    className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] flex items-center justify-between text-xs"
                  >
                    <div>
                      <strong className="text-[#0F172A] block font-mono-numbers">{ord.orderNumber}</strong>
                      <span className="text-[#475569]">{ord.customerName} · {ord.items.length} item(s)</span>
                    </div>
                    <div className="text-right">
                      <span className="font-mono-numbers font-bold text-[#0F172A] block">
                        ₹{ord.total.toLocaleString('en-IN')}
                      </span>
                      <span className="text-sky-600 text-[10px] uppercase font-semibold">
                        {ord.orderStatus}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Coaching Appointments */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold font-athletic uppercase text-[#0F172A]">
                  Upcoming Appointments
                </h3>
                <button
                  onClick={() => setActiveAdminTab('bookings')}
                  className="text-xs text-[#2563EB] hover:underline"
                >
                  Manage Slots
                </button>
              </div>

              <div className="space-y-3">
                {bookings.slice(0, 3).map((b) => (
                  <div
                    key={b.id}
                    className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] flex items-center justify-between text-xs"
                  >
                    <div>
                      <strong className="text-[#0F172A] block font-athletic uppercase">{b.serviceName}</strong>
                      <span className="text-[#475569]">{b.clientName} ({b.format})</span>
                    </div>
                    <div className="text-right">
                      <span className="font-mono-numbers text-[#0F172A] block">{b.date}</span>
                      <span className="text-[#2563EB] text-[10px]">{b.timeSlot}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODULE 2: PRODUCT MANAGEMENT */}
      {activeAdminTab === 'products' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold font-athletic uppercase text-[#0F172A]">
              Inventory & Product Catalog ({products.length})
            </h3>
            <button
              onClick={() => setShowAddProductModal(true)}
              className="px-4 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors flex items-center gap-1.5 shadow"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Product</span>
            </button>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FFFFFF] text-[#475569] uppercase border-b border-[#E2E8F0]">
                <tr>
                  <th className="p-4">Item</th>
                  <th className="p-4">SKU / Category</th>
                  <th className="p-4">Price (INR)</th>
                  <th className="p-4">Inventory Stock</th>
                  <th className="p-4">Visibility</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] text-slate-700">
                {products.map((p) => (
                  <tr key={p.id} className="hover:bg-[#E0F2FE]">
                    <td className="p-4 flex items-center gap-3">
                      <img
                        src={p.image}
                        alt={p.name}
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 rounded-lg object-cover bg-slate-900/35 border border-[#E2E8F0]"
                      />
                      <span className="font-semibold text-[#0F172A] max-w-xs truncate">{p.name}</span>
                    </td>
                    <td className="p-4 font-mono-numbers">
                      <span className="text-[#0F172A] block">{p.sku}</span>
                      <span className="text-[#475569] text-[10px]">{p.category}</span>
                    </td>
                    <td className="p-4 font-mono-numbers text-[#0F172A] font-bold">
                      ₹{(p.discountPrice ?? p.price).toLocaleString('en-IN')}
                    </td>
                    <td className="p-4 font-mono-numbers">
                      <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                        p.stock < 10
                          ? 'bg-blue-50 text-blue-800 border border-rose-800'
                          : 'bg-emerald-50 text-emerald-800 border border-emerald-800'
                      }`}>
                        {p.stock} units
                      </span>
                    </td>
                    <td className="p-4">
                      <button
                        onClick={() => updateProduct(p.id, { isPublished: !p.isPublished })}
                        className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${
                          p.isPublished
                            ? 'bg-emerald-50 text-emerald-800'
                            : 'bg-slate-800 text-slate-500'
                        }`}
                      >
                        {p.isPublished ? 'Published' : 'Hidden'}
                      </button>
                    </td>
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => {
                          const newStock = prompt(`Update inventory stock for ${p.name}:`, p.stock.toString());
                          if (newStock !== null && !isNaN(Number(newStock))) {
                            updateProduct(p.id, { stock: Math.max(0, Number(newStock)) });
                          }
                        }}
                        className="p-1.5 rounded hover:bg-[#FFFFFF] text-slate-500 hover:text-blue-700"
                        title="Adjust Stock Quantity"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => {
                          if (confirm(`Delete product ${p.name}?`)) {
                            deleteProduct(p.id);
                          }
                        }}
                        className="p-1.5 rounded hover:bg-blue-50 text-blue-600"
                        title="Delete Product"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* MODULE 3: ORDER MANAGEMENT */}
      {activeAdminTab === 'orders' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold font-athletic uppercase text-[#0F172A]">
              Customer Orders & Shipments ({orders.length})
            </h3>
          </div>

          <div className="space-y-4">
            {orders.map((ord) => (
              <div
                key={ord.id}
                className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E2E8F0] pb-3 text-xs">
                  <div>
                    <span className="text-[#475569]">Order No:</span>
                    <strong className="text-[#0F172A] font-mono-numbers text-sm ml-2">{ord.orderNumber}</strong>
                    <span className="text-[#475569] ml-4">{ord.customerName} ({ord.customerPhone})</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[#475569]">Status:</span>
                    <select
                      value={ord.orderStatus}
                      onChange={(e) => updateOrderStatus(ord.id, e.target.value as any)}
                      className="bg-[#FFFFFF] border border-[#E2E8F0] rounded px-2.5 py-1 text-[#0F172A] text-xs outline-none"
                    >
                      <option value="Processing">Processing</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-[#475569] block mb-1">Shipping Destination:</span>
                    <p className="text-[#0F172A]">
                      {ord.shippingAddress.street}, {ord.shippingAddress.city}, {ord.shippingAddress.state} - {ord.shippingAddress.postalCode}
                    </p>
                  </div>

                  <div>
                    <span className="text-[#475569] block mb-1">Tracking Number:</span>
                    {editingTrackingOrderId === ord.id ? (
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={trackingInput}
                          onChange={(e) => setTrackingInput(e.target.value)}
                          placeholder="e.g. DTDC-992120"
                          className="bg-[#FFFFFF] border border-[#E2E8F0] px-2 py-1 rounded text-[#0F172A] font-mono-numbers text-xs"
                        />
                        <button
                          onClick={() => handleSaveTracking(ord.id)}
                          className="px-2 py-1 bg-[#2563EB] text-white rounded text-xs"
                        >
                          Save
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <span className="font-mono-numbers text-[#0F172A]">{ord.trackingNumber || 'None assigned'}</span>
                        <button
                          onClick={() => {
                            setEditingTrackingOrderId(ord.id);
                            setTrackingInput(ord.trackingNumber || '');
                          }}
                          className="text-[#2563EB] hover:underline"
                        >
                          Edit
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-2 border-t border-[#E2E8F0] flex justify-between items-center text-xs">
                  <span className="text-[#475569]">{ord.items.length} product(s) in parcel</span>
                  <span className="text-sm font-bold font-mono-numbers text-[#2563EB]">
                    Total Collected: ₹{ord.total.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MODULE 4: BOOKINGS / APPOINTMENTS */}
      {activeAdminTab === 'bookings' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold font-athletic uppercase text-[#0F172A]">
              Client Training Sessions ({bookings.length})
            </h3>
          </div>

          <div className="space-y-4">
            {bookings.map((b) => (
              <div
                key={b.id}
                className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs"
              >
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold text-[#2563EB]">
                    {b.format} Session
                  </span>
                  <h4 className="text-base font-bold font-athletic uppercase text-[#0F172A]">
                    {b.serviceName}
                  </h4>
                  <p className="text-[#475569]">
                    Client: <strong className="text-[#0F172A]">{b.clientName}</strong> ({b.clientEmail} · {b.clientPhone})
                  </p>
                  {b.notes && (
                    <p className="text-[11px] text-slate-500 italic">
                      Client Goal: "{b.notes}"
                    </p>
                  )}
                </div>

                <div className="text-right space-y-1.5 shrink-0">
                  <span className="block font-mono-numbers text-[#0F172A] font-bold text-sm">
                    {b.date} · {b.timeSlot}
                  </span>
                  {b.meetingUrl && (
                    <a
                      href={b.meetingUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sky-600 hover:underline block font-mono-numbers text-[11px]"
                    >
                      {b.meetingUrl}
                    </a>
                  )}
                  {b.status !== 'cancelled' && (
                    <button
                      onClick={() => cancelBooking(b.id)}
                      className="text-blue-600 hover:underline text-[11px] block ml-auto"
                    >
                      Cancel Appointment
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MODULE 5: CERTIFICATIONS */}
      {activeAdminTab === 'certs' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold font-athletic uppercase text-[#0F172A]">
              Professional Credentials & Accreditations ({certifications.length})
            </h3>
            <button
              onClick={() => setShowAddCertModal(true)}
              className="px-4 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors flex items-center gap-1.5 shadow"
            >
              <Plus className="w-4 h-4" />
              <span>Add Certification</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certifications.map((c) => (
              <div
                key={c.id}
                className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex justify-between gap-4"
              >
                <div className="space-y-2">
                  <span className="text-xs uppercase text-[#475569] font-semibold">{c.issuingOrg}</span>
                  <h4 className="text-base font-bold font-athletic uppercase text-[#0F172A]">{c.title}</h4>
                  <p className="text-xs text-[#475569]">{c.description}</p>
                  <span className="text-[11px] text-slate-500 block font-mono-numbers">
                    Issued: {c.dateObtained}
                  </span>
                </div>
                <button
                  onClick={() => {
                    if (confirm(`Remove credential "${c.title}"?`)) {
                      deleteCertification(c.id);
                    }
                  }}
                  className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg h-fit"
                  title="Delete Credential"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MODULE 6: CONTACT INQUIRIES & LEADS */}
      {activeAdminTab === 'inquiries' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold font-athletic uppercase text-[#0F172A]">
              Client Inquiries & Coaching Leads ({inquiries.length})
            </h3>
          </div>

          <div className="space-y-4">
            {inquiries.map((inq) => (
              <div
                key={inq.id}
                className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3 text-xs"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3">
                  <div>
                    <strong className="text-[#0F172A] text-sm">{inq.name}</strong>
                    <span className="text-[#475569] ml-2">
                      ({inq.email} {inq.phone && `· ${inq.phone}`})
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[#475569]">
                      Preferred: <strong>{inq.preferredContact}</strong>
                    </span>
                    <select
                      value={inq.status}
                      onChange={(e) => updateInquiryStatus(inq.id, e.target.value as any)}
                      className="bg-[#FFFFFF] border border-[#E2E8F0] rounded px-2.5 py-1 text-[#0F172A] text-xs outline-none"
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="resolved">Resolved</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-xs uppercase text-[#2563EB] font-bold">
                    Interest: {inq.serviceInterest}
                  </span>
                  <p className="text-slate-700 leading-relaxed bg-[#FFFFFF] p-3 rounded-lg border border-[#E2E8F0]">
                    "{inq.message}"
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MODULE 7: TESTIMONIAL MODERATION */}
      {activeAdminTab === 'testimonials' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold font-athletic uppercase text-[#0F172A]">
              Client Testimonial Moderation ({testimonials.length})
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <strong className="text-[#0F172A]">{t.clientName}</strong>
                    <span className="text-[#475569]">{t.timePeriod}</span>
                  </div>
                  <p className="text-xs text-slate-700 italic leading-relaxed">
                    "{t.quote}"
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-xs">
                  <button
                    onClick={() => toggleApproveTestimonial(t.id)}
                    className={`px-3 py-1 rounded text-[11px] font-bold uppercase tracking-wider ${
                      t.approved
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-800'
                        : 'bg-amber-50 text-amber-800 border border-amber-800'
                    }`}
                  >
                    {t.approved ? 'Live on Website' : 'Pending Approval'}
                  </button>

                  <button
                    onClick={() => deleteTestimonial(t.id)}
                    className="text-blue-600 hover:underline"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CREATE PRODUCT MODAL */}
      {showAddProductModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="relative w-full max-w-lg bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl p-6 space-y-5">
            <div className="flex justify-between items-center border-b border-[#E2E8F0] pb-3">
              <h3 className="text-base font-bold font-athletic uppercase text-[#0F172A]">
                Add New Product to Store
              </h3>
              <button onClick={() => setShowAddProductModal(false)} className="text-slate-500 hover:text-blue-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateProduct} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Product Title *</label>
                <input
                  type="text"
                  value={newProdName}
                  onChange={(e) => setNewProdName(e.target.value)}
                  placeholder="e.g. Leather Weightlifting Belt"
                  className="w-full bg-white border border-slate-200 shadow-sm rounded px-3 py-2 text-[#0F172A] outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Category</label>
                  <select
                    value={newProdCategory}
                    onChange={(e) => setNewProdCategory(e.target.value as any)}
                    className="w-full bg-white border border-slate-200 shadow-sm rounded px-3 py-2 text-[#0F172A] outline-none"
                  >
                    <option value="Accessories">Accessories</option>
                    <option value="Equipment">Equipment</option>
                    <option value="Apparel">Apparel</option>
                    <option value="Digital Guides">Digital Guides</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-1">SKU Code</label>
                  <input
                    type="text"
                    value={newProdSku}
                    onChange={(e) => setNewProdSku(e.target.value)}
                    className="w-full bg-white border border-slate-200 shadow-sm rounded px-3 py-2 text-[#0F172A] outline-none font-mono-numbers"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Price (₹)</label>
                  <input
                    type="number"
                    value={newProdPrice}
                    onChange={(e) => setNewProdPrice(Number(e.target.value))}
                    className="w-full bg-white border border-slate-200 shadow-sm rounded px-3 py-2 text-[#0F172A] outline-none font-mono-numbers"
                    required
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Discount Price (₹)</label>
                  <input
                    type="number"
                    value={newProdDiscountPrice || ''}
                    onChange={(e) => setNewProdDiscountPrice(e.target.value ? Number(e.target.value) : undefined)}
                    placeholder="Optional"
                    className="w-full bg-white border border-slate-200 shadow-sm rounded px-3 py-2 text-[#0F172A] outline-none font-mono-numbers"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Stock Units</label>
                  <input
                    type="number"
                    value={newProdStock}
                    onChange={(e) => setNewProdStock(Number(e.target.value))}
                    className="w-full bg-white border border-slate-200 shadow-sm rounded px-3 py-2 text-[#0F172A] outline-none font-mono-numbers"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Description</label>
                <textarea
                  rows={2}
                  value={newProdDesc}
                  onChange={(e) => setNewProdDesc(e.target.value)}
                  placeholder="Material specs, size, features..."
                  className="w-full bg-white border border-slate-200 shadow-sm rounded px-3 py-2 text-[#0F172A] outline-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddProductModal(false)}
                  className="px-4 py-2 rounded border border-[#E2E8F0] text-slate-500 hover:text-blue-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold uppercase rounded tracking-wider shadow"
                >
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CREATE CERTIFICATION MODAL */}
      {showAddCertModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="relative w-full max-w-lg bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl p-6 space-y-5">
            <div className="flex justify-between items-center border-b border-[#E2E8F0] pb-3">
              <h3 className="text-base font-bold font-athletic uppercase text-[#0F172A]">
                Add Authentic Qualification
              </h3>
              <button onClick={() => setShowAddCertModal(false)} className="text-slate-500 hover:text-blue-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateCert} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Certificate Title *</label>
                <input
                  type="text"
                  value={newCertTitle}
                  onChange={(e) => setNewCertTitle(e.target.value)}
                  placeholder="e.g. Certified Strength & Conditioning Specialist"
                  className="w-full bg-white border border-slate-200 shadow-sm rounded px-3 py-2 text-[#0F172A] outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Issuing Organization *</label>
                <input
                  type="text"
                  value={newCertOrg}
                  onChange={(e) => setNewCertOrg(e.target.value)}
                  placeholder="e.g. National Strength and Conditioning Association (NSCA)"
                  className="w-full bg-white border border-slate-200 shadow-sm rounded px-3 py-2 text-[#0F172A] outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Date Obtained</label>
                  <input
                    type="date"
                    value={newCertDate}
                    onChange={(e) => setNewCertDate(e.target.value)}
                    className="w-full bg-white border border-slate-200 shadow-sm rounded px-3 py-2 text-[#0F172A] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Verification URL</label>
                  <input
                    type="url"
                    value={newCertUrl}
                    onChange={(e) => setNewCertUrl(e.target.value)}
                    placeholder="https://..."
                    className="w-full bg-white border border-slate-200 shadow-sm rounded px-3 py-2 text-[#0F172A] outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Description</label>
                <textarea
                  rows={2}
                  value={newCertDesc}
                  onChange={(e) => setNewCertDesc(e.target.value)}
                  placeholder="Summary of skills and competencies covered..."
                  className="w-full bg-white border border-slate-200 shadow-sm rounded px-3 py-2 text-[#0F172A] outline-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddCertModal(false)}
                  className="px-4 py-2 rounded border border-[#E2E8F0] text-slate-500 hover:text-blue-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold uppercase rounded tracking-wider shadow"
                >
                  Save Credential
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
