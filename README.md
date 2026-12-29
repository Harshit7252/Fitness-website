# TRAIN WITH HARSHIT — Premium Fitness Coaching & E-Commerce Platform

A production-grade, full-stack fitness coaching platform and e-commerce store built for **TRAIN WITH HARSHIT**.

## 1. Overview & Architecture

* **Frontend**: React 19, TypeScript, Tailwind CSS v4, Lucide Icons, Google Fonts (`Oswald`, `Plus Jakarta Sans`, `JetBrains Mono`).
* **Design System**: Dark athletic aesthetic (`#0B0B0D` primary background, `#171719` secondary background, `#E63946` brand accent, `#FFFFFF` text, `#2A2A2E` subtle borders).
* **Backend**: Node.js & Express server (`server.ts`) serving server-authoritative APIs with Vite dev middleware.
* **Payment Integration**: Razorpay India payment architecture (`/api/payments/razorpay/create-order` & signature verification) with sandbox test mode.
* **Database & Persistence**: In-memory server validation + persistent browser local storage synchronization, ready for direct PostgreSQL / Supabase migration.

---

## 2. Core Modules & Pages

1. **Navigation Bar**: Strict 3-zone contract, brand wordmark, cart item counter, role indicator, and "Book a Session" primary action.
2. **Homepage**:
   - Split-screen hero with Coach Harshit's athletic photography.
   - Comprehensive Services Overview (6 service categories with scope-of-practice disclaimers).
   - Featured Training Programs (Muscle Building, Fat Loss, Beginner Strength).
   - Store Showcase (Gym equipment, resistance bands, digital PDF guides).
   - "Why Train with Harshit?" & 4-Step Coaching Blueprint.
   - Verified Certifications Preview & Lightbox viewer.
   - Authentic Transformation Gallery & Customer Testimonials.
   - Final CTA & Comprehensive Legal Footer.
3. **About Me Page**: Full coach biography, training philosophy, specializations, and coaching values.
4. **Training Programs Catalog**: Category filters, difficulty filters, price sorting, and detailed weekly curriculum breakdowns.
5. **Workout Library**: Biomechanical breakdowns for Chest, Back, Shoulders, Biceps, Triceps, Legs, Abs & Core, and Mobility. Includes starting positions, execution steps, diaphragmatic breathing cues, common mistakes, and regressions.
6. **E-Commerce Shop**: Full Indian Rupee store with variant selection, stock validation, promo coupon (`HARSHIT10`), cart drawer, and Razorpay checkout modal with Indian address collection.
7. **Personal Training Booking System**: Interactive date & slot picker (Asia/Kolkata timezone) with server-side double booking prevention, session format selection (online Google Meet vs in-person), and instant confirmation.
8. **Customer Dashboard**: Overview metrics, My Orders tracking, My Bookings with calendar invite links, My Purchased Programs with workout curriculum access, and Digital Downloads.
9. **Trainer Admin Portal**: Full-featured control center for Harshit to manage products & stock, fulfill orders with courier tracking, review bookings, upload certifications, review client inquiries, and moderate testimonials.
10. **Contact Page**: Contact form with validation, service interest picker, official contact channels, and one-click direct WhatsApp integration.

---

## 3. Environment Variables (`.env`)

See `.env.example`:

```env
PORT=3000
NODE_ENV=development

# Razorpay Payment Gateway (Indian Rupees)
RAZORPAY_KEY_ID=rzp_test_sampleKey12345
RAZORPAY_KEY_SECRET=sampleSecretKey67890

# Admin Secret
ADMIN_ACCESS_SECRET=trainwithharshit_admin_secure_secret_2026
```

---

## 4. Local Development & Testing

```bash
# 1. Install dependencies
npm install

# 2. Run dev server (Express + Vite)
npm run dev

# 3. Type check & Lint
npm run lint

# 4. Production Build
npm run build
```

---

## 5. Role Switching in Development

To test both user personas anytime:
- Click the **"CLIENT VIEW" / "ADMIN MODE"** pill in the top navigation bar or the button inside the Customer Dashboard to toggle between **Coach Harshit (Admin)** and **Client Athlete (Customer)**.
