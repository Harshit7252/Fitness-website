export type Role = 'customer' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  phone?: string;
  createdAt: string;
}

export interface Address {
  fullName: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface ProductVariant {
  sizes?: string[];
  colors?: string[];
}

export interface Product {
  id: string;
  name: string;
  category: 'Accessories' | 'Equipment' | 'Apparel' | 'Digital Guides';
  price: number; // in INR
  discountPrice?: number;
  stock: number;
  sku: string;
  description: string;
  image: string;
  features: string[];
  variants?: ProductVariant;
  isPublished: boolean;
  rating?: number;
  reviewCount?: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}

export interface ProgramExercise {
  name: string;
  sets: number;
  reps: string;
  restSeconds: number;
  notes: string;
}

export interface ProgramDay {
  dayName: string;
  focus: string;
  exercises: ProgramExercise[];
}

export interface ProgramWeek {
  weekNumber: number;
  days: ProgramDay[];
}

export interface TrainingProgram {
  id: string;
  title: string;
  category: 'Muscle Building' | 'Fat Loss' | 'Strength Training' | 'Beginner Training' | 'Home Workouts' | 'Conditioning';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  durationWeeks: number;
  frequencyPerWeek: number;
  price: number; // in INR
  description: string;
  targetAudience: string;
  split: string;
  equipmentRequired: string[];
  features: string[];
  image: string;
  isPublished: boolean;
  curriculum: ProgramWeek[];
}

export type MuscleGroup = 
  | 'Chest' 
  | 'Back' 
  | 'Shoulders' 
  | 'Biceps' 
  | 'Triceps' 
  | 'Legs' 
  | 'Abs & Core' 
  | 'Cardio' 
  | 'Mobility & Warm-up';

export interface ExerciseItem {
  id: string;
  name: string;
  muscleGroup: MuscleGroup;
  equipment: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  targetMuscles: string[];
  startingPosition: string;
  instructions: string[];
  breathingGuidance: string;
  commonMistakes: string[];
  beginnerModifications: string[];
  safetyPrecautions: string[];
  image?: string;
}

export interface SplitExercise {
  order: number;
  name: string;
  prescription: string; // e.g. "4 sets x 6-12 reps"
  targetMuscle: string;
  equipment: string;
  image: string;
  cues?: string[];
  notes?: string;
}

export interface SplitDay {
  dayId: string;
  dayTitle: string; // e.g. "Workout 1", "Monday (PUSH)"
  focus: string; // e.g. "Compound Strength & Core"
  frequency?: string;
  isRest?: boolean;
  exercises: SplitExercise[];
}

export interface WorkoutSplit {
  id: string;
  title: string;
  category: 'Beginner' | 'Beginner & Intermediate';
  frequency: string; // e.g. "2 Days / Week", "3 Days / Week", "4 Days / Week", "6 Days / Week"
  daysPerWeek: number;
  description: string;
  targetAudience: string;
  restSchedule: string;
  coachTips: string;
  days: SplitDay[];
}

export interface BookingService {
  id: string;
  name: string;
  description: string;
  durationMinutes: number;
  price: number; // in INR
  format: 'Online' | 'In-Person' | 'Both';
  icon: string;
  cancellationPolicy: string;
}

export interface Booking {
  id: string;
  serviceId: string;
  serviceName: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  date: string; // YYYY-MM-DD
  timeSlot: string; // e.g. "10:00 AM - 11:00 AM IST"
  format: 'Online' | 'In-Person';
  durationMinutes: number;
  price: number;
  status: 'confirmed' | 'rescheduled' | 'cancelled' | 'completed';
  meetingUrl?: string;
  notes?: string;
  createdAt: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  price: number;
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
  image: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: Address;
  items: OrderItem[];
  subtotal: number;
  shippingFee: number;
  tax: number;
  discount: number;
  couponCode?: string;
  total: number;
  paymentMethod: 'Razorpay' | 'UPI' | 'Test Mode Sandbox';
  paymentStatus: 'paid' | 'pending' | 'failed';
  paymentId?: string;
  orderStatus: 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  trackingNumber?: string;
  createdAt: string;
}

export interface Certification {
  id: string;
  title: string;
  issuingOrg: string;
  dateObtained: string;
  expiryDate?: string;
  verificationUrl?: string;
  image: string;
  description: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  goal: string;
  quote: string;
  timePeriod: string;
  verified: boolean;
  approved: boolean;
  date: string;
}

export interface TransformationStory {
  id: string;
  clientName: string;
  goal: string;
  timePeriod: string;
  duration?: string;
  story: string;
  beforeImage: string;
  afterImage: string;
  verified: boolean;
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  phone?: string;
  serviceInterest: string;
  message: string;
  preferredContact: 'Email' | 'WhatsApp' | 'Phone';
  createdAt: string;
  status: 'new' | 'contacted' | 'resolved';
}

export interface TrainerProfile {
  name: string;
  brandName: string;
  headline: string;
  tagline: string;
  bio: string;
  philosophy: string;
  methodology: string;
  specializations: string[];
  coachingValues: { title: string; desc: string }[];
  contactEmail: string;
  contactPhone: string;
  whatsappNumber: string;
  instagramHandle: string;
  instagramUrl?: string;
  youtubeHandle: string;
  location: string;
  portraitImage: string;
  heroImage: string;
}
