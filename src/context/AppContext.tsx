import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  User, 
  Product, 
  TrainingProgram, 
  CartItem, 
  Order, 
  Booking, 
  Certification, 
  Testimonial, 
  TransformationStory, 
  ContactInquiry, 
  TrainerProfile,
  ExerciseItem
} from '../types';
import { 
  INITIAL_TRAINER_PROFILE, 
  INITIAL_PROGRAMS, 
  INITIAL_PRODUCTS, 
  INITIAL_CERTIFICATIONS, 
  INITIAL_TESTIMONIALS, 
  INITIAL_TRANSFORMATIONS,
  EXERCISE_DATABASE
} from '../data/mockData';

interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}

interface AppContextType {
  // Current user & authentication
  currentUser: User | null;
  login: (email: string, role?: 'customer' | 'admin') => void;
  logout: () => void;
  toggleRole: () => void;

  // Cart & Checkout
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number, size?: string, color?: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  appliedCoupon: string | null;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  subtotal: number;
  shippingFee: number;
  taxAmount: number;
  discountAmount: number;
  cartTotal: number;

  // Orders
  orders: Order[];
  createOrder: (orderData: Omit<Order, 'id' | 'orderNumber' | 'createdAt'>) => Order;
  updateOrderStatus: (orderId: string, status: Order['orderStatus'], trackingNumber?: string) => void;

  // Bookings
  bookings: Booking[];
  createBooking: (bookingData: Omit<Booking, 'id' | 'createdAt'>) => { success: boolean; error?: string; booking?: Booking };
  cancelBooking: (bookingId: string) => void;
  rescheduleBooking: (bookingId: string, newDate: string, newSlot: string) => void;

  // Purchased Programs
  purchasedProgramIds: string[];
  enrollInProgram: (programId: string) => void;

  // Wishlist
  wishlistIds: string[];
  toggleWishlist: (productId: string) => void;

  // Products (Admin & Public)
  products: Product[];
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;

  // Programs (Admin & Public)
  programs: TrainingProgram[];
  updateProgram: (id: string, updates: Partial<TrainingProgram>) => void;

  // Certifications (Admin & Public)
  certifications: Certification[];
  addCertification: (cert: Omit<Certification, 'id'>) => void;
  deleteCertification: (id: string) => void;

  // Testimonials & Transformations
  testimonials: Testimonial[];
  addTestimonial: (test: Omit<Testimonial, 'id' | 'date'>) => void;
  toggleApproveTestimonial: (id: string) => void;
  deleteTestimonial: (id: string) => void;
  transformations: TransformationStory[];

  // Inquiries
  inquiries: ContactInquiry[];
  submitInquiry: (inquiry: Omit<ContactInquiry, 'id' | 'createdAt' | 'status'>) => void;
  updateInquiryStatus: (id: string, status: ContactInquiry['status']) => void;

  // Exercises
  exercises: ExerciseItem[];

  // Profile
  trainerProfile: TrainerProfile;
  updateTrainerProfile: (updates: Partial<TrainerProfile>) => void;

  // Toasts
  toasts: ToastMessage[];
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  dismissToast: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // User state
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('twh_user');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return {
      id: 'usr-guest',
      name: 'Guest Athlete',
      email: 'client@trainwithharshit.com',
      role: 'customer',
      createdAt: '2026-10-01'
    };
  });

  // Cart
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('twh_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);

  // Products
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('twh_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  // Programs
  const [programs, setPrograms] = useState<TrainingProgram[]>(() => {
    const saved = localStorage.getItem('twh_programs');
    return saved ? JSON.parse(saved) : INITIAL_PROGRAMS;
  });

  // Exercises
  const [exercises] = useState<ExerciseItem[]>(EXERCISE_DATABASE);

  // Certifications
  const [certifications, setCertifications] = useState<Certification[]>(() => {
    const saved = localStorage.getItem('twh_certs');
    return saved ? JSON.parse(saved) : INITIAL_CERTIFICATIONS;
  });

  // Testimonials
  const [testimonials, setTestimonials] = useState<Testimonial[]>(() => {
    const saved = localStorage.getItem('twh_testimonials');
    return saved ? JSON.parse(saved) : INITIAL_TESTIMONIALS;
  });

  // Transformations
  const [transformations] = useState<TransformationStory[]>(INITIAL_TRANSFORMATIONS);

  // Orders
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('twh_orders');
    return saved ? JSON.parse(saved) : [
      {
        id: 'ord-1001',
        orderNumber: 'TWH-88421',
        userId: 'usr-guest',
        customerName: 'Guest Athlete',
        customerEmail: 'client@trainwithharshit.com',
        customerPhone: '+91 98765 00000',
        shippingAddress: {
          fullName: 'Guest Athlete',
          phone: '+91 98765 00000',
          street: '42 Connaught Place, Block B',
          city: 'New Delhi',
          state: 'Delhi',
          postalCode: '110001',
          country: 'India'
        },
        items: [
          {
            productId: 'prod-1',
            productName: 'Pro-Grade Heavy Duty Resistance Bands Set',
            price: 1199,
            quantity: 1,
            selectedColor: 'Signature Crimson Red',
            image: '/src/assets/images/shop_resistance_bands_1793013596048.jpg'
          }
        ],
        subtotal: 1199,
        shippingFee: 0,
        tax: 215.82,
        discount: 0,
        total: 1414.82,
        paymentMethod: 'Test Mode Sandbox',
        paymentStatus: 'paid',
        paymentId: 'pay_sandbox_test_7781',
        orderStatus: 'Processing',
        trackingNumber: 'IND-DEL-9921',
        createdAt: '2026-10-24T10:30:00Z'
      }
    ];
  });

  // Bookings
  const [bookings, setBookings] = useState<Booking[]>(() => {
    const saved = localStorage.getItem('twh_bookings');
    return saved ? JSON.parse(saved) : [
      {
        id: 'bkg-101',
        serviceId: 'srv-2',
        serviceName: 'Online Coaching Strategy Consultation',
        clientName: 'Guest Athlete',
        clientEmail: 'client@trainwithharshit.com',
        clientPhone: '+91 98765 00000',
        date: '2026-10-28',
        timeSlot: '05:00 PM - 05:45 PM IST',
        format: 'Online',
        durationMinutes: 45,
        price: 999,
        status: 'confirmed',
        meetingUrl: 'https://meet.google.com/twh-live-strategy',
        notes: 'Discussion of current 3-day split and plateau in overhead pressing.',
        createdAt: '2026-10-25T14:20:00Z'
      }
    ];
  });

  // Purchased program IDs
  const [purchasedProgramIds, setPurchasedProgramIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('twh_purchased_programs');
    return saved ? JSON.parse(saved) : ['prog-1'];
  });

  // Wishlist
  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('twh_wishlist');
    return saved ? JSON.parse(saved) : ['prod-2'];
  });

  // Inquiries
  const [inquiries, setInquiries] = useState<ContactInquiry[]>(() => {
    const saved = localStorage.getItem('twh_inquiries');
    return saved ? JSON.parse(saved) : [
      {
        id: 'inq-1',
        name: 'Arjun Verma',
        email: 'arjun.v@example.com',
        phone: '+91 98111 22334',
        serviceInterest: 'Personal Training',
        message: 'Interested in in-person personal training in South Delhi for marathon strength prep.',
        preferredContact: 'WhatsApp',
        createdAt: '2026-10-25T09:15:00Z',
        status: 'new'
      }
    ];
  });

  // Trainer profile
  const [trainerProfile, setTrainerProfile] = useState<TrainerProfile>(() => {
    const saved = localStorage.getItem('twh_profile');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return {
          ...parsed,
          contactEmail: 'tyagiharshit1000@gmail.com',
          contactPhone: '+91 74560 94729',
          whatsappNumber: '+917456094729',
          instagramHandle: '@trainbyharshit',
          instagramUrl: 'https://www.instagram.com/trainbyharshit?srtk=YzRsbjJ2NW5zY2pl',
          heroImage: '/assets/aistudio/WhatsApp_Image_2026-12-29_at_1.51.59_PM_8bf84892.jpeg',
          portraitImage: '/assets/aistudio/WhatsApp_Image_2026-12-29_at_1.51.59_PM_8bf84892.jpeg'
        };
      } catch (e) {
        // ignore error
      }
    }
    return INITIAL_TRAINER_PROFILE;
  });

  // Toasts
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Local storage synchronizers
  useEffect(() => {
    if (currentUser) localStorage.setItem('twh_user', JSON.stringify(currentUser));
    else localStorage.removeItem('twh_user');
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('twh_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('twh_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('twh_programs', JSON.stringify(programs));
  }, [programs]);

  useEffect(() => {
    localStorage.setItem('twh_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('twh_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('twh_certs', JSON.stringify(certifications));
  }, [certifications]);

  useEffect(() => {
    localStorage.setItem('twh_testimonials', JSON.stringify(testimonials));
  }, [testimonials]);

  useEffect(() => {
    localStorage.setItem('twh_inquiries', JSON.stringify(inquiries));
  }, [inquiries]);

  useEffect(() => {
    localStorage.setItem('twh_profile', JSON.stringify(trainerProfile));
  }, [trainerProfile]);

  useEffect(() => {
    localStorage.setItem('twh_purchased_programs', JSON.stringify(purchasedProgramIds));
  }, [purchasedProgramIds]);

  useEffect(() => {
    localStorage.setItem('twh_wishlist', JSON.stringify(wishlistIds));
  }, [wishlistIds]);

  // Toast helper
  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = Date.now().toString() + Math.random().toString(36).substring(2, 5);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      dismissToast(id);
    }, 4000);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Auth functions
  const login = (email: string, role: 'customer' | 'admin' = 'customer') => {
    const isAdmin = email.toLowerCase().includes('harshit') || email.toLowerCase().includes('admin') || role === 'admin';
    const user: User = {
      id: 'usr-' + Date.now(),
      name: isAdmin ? 'Harshit Tyagi (Coach)' : email.split('@')[0],
      email,
      role: isAdmin ? 'admin' : 'customer',
      createdAt: new Date().toISOString()
    };
    setCurrentUser(user);
    showToast(`Welcome back, ${user.name}! Switched to ${user.role.toUpperCase()} mode.`);
  };

  const logout = () => {
    setCurrentUser(null);
    showToast('You have been logged out.');
  };

  const toggleRole = () => {
    if (!currentUser) return;
    const newRole = currentUser.role === 'admin' ? 'customer' : 'admin';
    const updated: User = {
      ...currentUser,
      role: newRole,
      name: newRole === 'admin' ? 'Harshit Tyagi (Coach)' : 'Athlete Client'
    };
    setCurrentUser(updated);
    showToast(`Role switched to ${newRole.toUpperCase()} mode.`);
  };

  // Cart operations
  const addToCart = (product: Product, quantity = 1, size?: string, color?: string) => {
    if (product.stock < quantity) {
      showToast(`Only ${product.stock} units remaining in stock.`, 'error');
      return;
    }
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.selectedSize === size && item.selectedColor === color
      );
      if (existingIndex > -1) {
        const next = [...prev];
        const newQty = next[existingIndex].quantity + quantity;
        if (newQty > product.stock) {
          showToast(`Maximum available stock (${product.stock}) reached.`, 'error');
          return prev;
        }
        next[existingIndex].quantity = newQty;
        return next;
      } else {
        return [...prev, { product, quantity, selectedSize: size, selectedColor: color }];
      }
    });
    showToast(`Added "${product.name}" to cart.`);
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    const item = cart.find((i) => i.product.id === productId);
    if (item && quantity > item.product.stock) {
      showToast(`Only ${item.product.stock} items currently in stock.`, 'error');
      return;
    }
    setCart((prev) =>
      prev.map((i) => (i.product.id === productId ? { ...i, quantity } : i))
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((i) => i.product.id !== productId));
    showToast('Item removed from cart.', 'info');
  };

  const clearCart = () => {
    setCart([]);
  };

  const applyCoupon = (code: string): boolean => {
    if (code.toUpperCase().trim() === 'HARSHIT10') {
      setAppliedCoupon('HARSHIT10');
      showToast('Coupon HARSHIT10 applied! 10% discount added.');
      return true;
    } else {
      showToast('Invalid coupon code. Try "HARSHIT10".', 'error');
      return false;
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    showToast('Coupon removed.', 'info');
  };

  // Calculated cart totals
  const subtotal = cart.reduce((sum, item) => {
    const itemPrice = item.product.discountPrice ?? item.product.price;
    return sum + itemPrice * item.quantity;
  }, 0);

  const discountAmount = appliedCoupon ? Math.round(subtotal * 0.1) : 0;
  const shippingFee = subtotal > 1500 || subtotal === 0 ? 0 : 99; // Free shipping above 1500 INR
  const taxAmount = Math.round((subtotal - discountAmount) * 0.18 * 100) / 100; // 18% GST in India
  const cartTotal = Math.max(0, subtotal - discountAmount + shippingFee + taxAmount);

  // Orders
  const createOrder = (orderData: Omit<Order, 'id' | 'orderNumber' | 'createdAt'>): Order => {
    const newOrder: Order = {
      ...orderData,
      id: 'ord-' + Date.now(),
      orderNumber: 'TWH-' + Math.floor(10000 + Math.random() * 90000),
      createdAt: new Date().toISOString()
    };

    // Decrement stock in products
    setProducts((prev) =>
      prev.map((p) => {
        const matchingItem = orderData.items.find((item) => item.productId === p.id);
        if (matchingItem) {
          return { ...p, stock: Math.max(0, p.stock - matchingItem.quantity) };
        }
        return p;
      })
    );

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    setAppliedCoupon(null);
    showToast(`Order #${newOrder.orderNumber} confirmed successfully!`);
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: Order['orderStatus'], trackingNumber?: string) => {
    setOrders((prev) =>
      prev.map((ord) =>
        ord.id === orderId
          ? { ...ord, orderStatus: status, ...(trackingNumber ? { trackingNumber } : {}) }
          : ord
      )
    );
    showToast(`Order status updated to ${status}.`);
  };

  // Bookings with double booking prevention
  const createBooking = (
    bookingData: Omit<Booking, 'id' | 'createdAt'>
  ): { success: boolean; error?: string; booking?: Booking } => {
    // Check if slot on that date is already booked
    const conflict = bookings.find(
      (b) =>
        b.date === bookingData.date &&
        b.timeSlot === bookingData.timeSlot &&
        b.status !== 'cancelled'
    );

    if (conflict) {
      const err = `This time slot (${bookingData.timeSlot} on ${bookingData.date}) has already been reserved. Please select another slot.`;
      showToast(err, 'error');
      return { success: false, error: err };
    }

    const newBooking: Booking = {
      ...bookingData,
      id: 'bkg-' + Date.now(),
      createdAt: new Date().toISOString(),
      meetingUrl: bookingData.format === 'Online' ? 'https://meet.google.com/twh-' + Math.random().toString(36).substring(2, 8) : undefined
    };

    setBookings((prev) => [newBooking, ...prev]);
    showToast(`Training session booked for ${newBooking.date} at ${newBooking.timeSlot}!`);
    return { success: true, booking: newBooking };
  };

  const cancelBooking = (bookingId: string) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: 'cancelled' } : b))
    );
    showToast('Session cancelled.', 'info');
  };

  const rescheduleBooking = (bookingId: string, newDate: string, newSlot: string) => {
    const conflict = bookings.find(
      (b) => b.id !== bookingId && b.date === newDate && b.timeSlot === newSlot && b.status !== 'cancelled'
    );
    if (conflict) {
      showToast('Selected slot is already taken. Please choose another slot.', 'error');
      return;
    }
    setBookings((prev) =>
      prev.map((b) =>
        b.id === bookingId ? { ...b, date: newDate, timeSlot: newSlot, status: 'rescheduled' } : b
      )
    );
    showToast(`Session rescheduled to ${newDate} (${newSlot}).`);
  };

  // Programs
  const enrollInProgram = (programId: string) => {
    if (!purchasedProgramIds.includes(programId)) {
      setPurchasedProgramIds((prev) => [...prev, programId]);
    }
    showToast('Enrolled in training program! Access unlocked in Customer Dashboard.');
  };

  // Wishlist
  const toggleWishlist = (productId: string) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast('Removed from wishlist.', 'info');
        return prev.filter((id) => id !== productId);
      } else {
        showToast('Saved to your wishlist.');
        return [...prev, productId];
      }
    });
  };

  // Admin Product management
  const addProduct = (prod: Omit<Product, 'id'>) => {
    const newProd: Product = {
      ...prod,
      id: 'prod-' + Date.now()
    };
    setProducts((prev) => [newProd, ...prev]);
    showToast(`Product "${newProd.name}" created.`);
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)));
    showToast('Product updated successfully.');
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    showToast('Product deleted.', 'info');
  };

  // Admin Program management
  const updateProgram = (id: string, updates: Partial<TrainingProgram>) => {
    setPrograms((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)));
    showToast('Training program updated.');
  };

  // Admin Certifications
  const addCertification = (cert: Omit<Certification, 'id'>) => {
    const newCert: Certification = {
      ...cert,
      id: 'cert-' + Date.now()
    };
    setCertifications((prev) => [newCert, ...prev]);
    showToast('Certification added.');
  };

  const deleteCertification = (id: string) => {
    setCertifications((prev) => prev.filter((c) => c.id !== id));
    showToast('Certification removed.', 'info');
  };

  // Testimonials
  const addTestimonial = (test: Omit<Testimonial, 'id' | 'date'>) => {
    const newTest: Testimonial = {
      ...test,
      id: 'test-' + Date.now(),
      date: new Date().toISOString().split('T')[0]
    };
    setTestimonials((prev) => [newTest, ...prev]);
    showToast('Testimonial submitted for review.');
  };

  const toggleApproveTestimonial = (id: string) => {
    setTestimonials((prev) =>
      prev.map((t) => (t.id === id ? { ...t, approved: !t.approved } : t))
    );
    showToast('Testimonial status updated.');
  };

  const deleteTestimonial = (id: string) => {
    setTestimonials((prev) => prev.filter((t) => t.id !== id));
    showToast('Testimonial deleted.', 'info');
  };

  // Inquiries
  const submitInquiry = (inquiry: Omit<ContactInquiry, 'id' | 'createdAt' | 'status'>) => {
    const newInq: ContactInquiry = {
      ...inquiry,
      id: 'inq-' + Date.now(),
      createdAt: new Date().toISOString(),
      status: 'new'
    };
    setInquiries((prev) => [newInq, ...prev]);
    showToast('Thank you! Your inquiry has been sent to Coach Harshit.');
  };

  const updateInquiryStatus = (id: string, status: ContactInquiry['status']) => {
    setInquiries((prev) => prev.map((inq) => (inq.id === id ? { ...inq, status } : inq)));
    showToast(`Inquiry marked as ${status}.`);
  };

  // Trainer profile
  const updateTrainerProfile = (updates: Partial<TrainerProfile>) => {
    setTrainerProfile((prev) => ({ ...prev, ...updates }));
    showToast('Trainer profile updated.');
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        login,
        logout,
        toggleRole,
        cart,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        appliedCoupon,
        applyCoupon,
        removeCoupon,
        subtotal,
        shippingFee,
        taxAmount,
        discountAmount,
        cartTotal,
        orders,
        createOrder,
        updateOrderStatus,
        bookings,
        createBooking,
        cancelBooking,
        rescheduleBooking,
        purchasedProgramIds,
        enrollInProgram,
        wishlistIds,
        toggleWishlist,
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        programs,
        updateProgram,
        certifications,
        addCertification,
        deleteCertification,
        testimonials,
        addTestimonial,
        toggleApproveTestimonial,
        deleteTestimonial,
        transformations,
        inquiries,
        submitInquiry,
        updateInquiryStatus,
        exercises,
        trainerProfile,
        updateTrainerProfile,
        toasts,
        showToast,
        dismissToast
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
