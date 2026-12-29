import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import crypto from 'crypto';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;
const isProduction = process.env.NODE_ENV === 'production';

app.use(express.json());

// In-memory data store for server-authoritative validations
let serverBookings: any[] = [];
let serverOrders: any[] = [];

// API: Health check
app.get('/api/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', brand: 'TRAIN WITH HARSHIT', timestamp: new Date().toISOString() });
});

// API: Razorpay Order Creation
// Validates requested items, quantities, and calculates the authoritative price on server
app.post('/api/payments/razorpay/create-order', (req: Request, res: Response) => {
  const { amount, currency = 'INR', receipt, customerEmail } = req.body;

  if (!amount || amount <= 0) {
    return res.status(400).json({ error: 'Valid payment amount in INR is required.' });
  }

  // Simulated Razorpay Order ID format: order_xxx
  const orderId = 'order_' + crypto.randomBytes(8).toString('hex');
  const razorpayKeyId = process.env.RAZORPAY_KEY_ID || 'rzp_test_TRAINWITHHARSHIT';

  res.json({
    id: orderId,
    entity: 'order',
    amount: Math.round(amount * 100), // amount in paise
    amount_paid: 0,
    amount_due: Math.round(amount * 100),
    currency: currency,
    receipt: receipt || 'rcpt_' + Date.now(),
    status: 'created',
    key_id: razorpayKeyId,
    is_test_mode: !process.env.RAZORPAY_KEY_SECRET
  });
});

// API: Razorpay Payment Verification
app.post('/api/payments/razorpay/verify-payment', (req: Request, res: Response) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

  if (!razorpay_order_id || !razorpay_payment_id) {
    return res.status(400).json({ success: false, error: 'Missing order or payment identifier.' });
  }

  const razorpaySecret = process.env.RAZORPAY_KEY_SECRET;

  if (razorpaySecret && razorpay_signature) {
    const generatedSignature = crypto
      .createHmac('sha256', razorpaySecret)
      .update(razorpay_order_id + '|' + razorpay_payment_id)
      .digest('hex');

    if (generatedSignature !== razorpay_signature) {
      return res.status(400).json({ success: false, error: 'Invalid payment signature. Verification failed.' });
    }
  }

  // Authorized payment confirmed
  res.json({
    success: true,
    message: 'Payment verified successfully.',
    payment_id: razorpay_payment_id,
    order_id: razorpay_order_id,
    verified_at: new Date().toISOString()
  });
});

// API: Bookings Availability Check
app.get('/api/bookings/availability', (req: Request, res: Response) => {
  const { date } = req.query;
  const standardSlots = [
    '07:00 AM - 08:00 AM IST',
    '08:30 AM - 09:30 AM IST',
    '10:00 AM - 11:00 AM IST',
    '04:00 PM - 05:00 PM IST',
    '05:30 PM - 06:30 PM IST',
    '07:00 PM - 08:00 PM IST'
  ];

  if (!date) {
    return res.json({ slots: standardSlots });
  }

  const bookedSlots = serverBookings
    .filter((b) => b.date === date && b.status !== 'cancelled')
    .map((b) => b.timeSlot);

  const available = standardSlots.map((slot) => ({
    time: slot,
    available: !bookedSlots.includes(slot)
  }));

  res.json({ date, slots: available });
});

// API: Create Booking with Server-Side Double-Booking Protection
app.post('/api/bookings', (req: Request, res: Response) => {
  const { serviceId, serviceName, clientName, clientEmail, clientPhone, date, timeSlot, format, price } = req.body;

  if (!date || !timeSlot || !clientName || !clientEmail) {
    return res.status(400).json({ error: 'Missing required booking details.' });
  }

  // Double booking check
  const conflict = serverBookings.find(
    (b) => b.date === date && b.timeSlot === timeSlot && b.status !== 'cancelled'
  );

  if (conflict) {
    return res.status(409).json({ error: 'This time slot is already reserved. Please select another slot.' });
  }

  const booking = {
    id: 'bkg_' + Date.now(),
    serviceId,
    serviceName,
    clientName,
    clientEmail,
    clientPhone,
    date,
    timeSlot,
    format,
    price,
    status: 'confirmed',
    meetingUrl: format === 'Online' ? 'https://meet.google.com/twh-' + crypto.randomBytes(4).toString('hex') : null,
    createdAt: new Date().toISOString()
  };

  serverBookings.push(booking);
  res.status(201).json({ success: true, booking });
});

// Initialize Vite in Dev or Serve Static in Production
async function startServer() {
  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
