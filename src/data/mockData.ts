import { 
  TrainerProfile, 
  TrainingProgram, 
  Product, 
  ExerciseItem, 
  BookingService, 
  Certification, 
  TransformationStory, 
  Testimonial,
  Booking,
  Order
} from '../types';

export const INITIAL_TRAINER_PROFILE: TrainerProfile = {
  name: 'Harshit Tyagi',
  brandName: 'TRAIN WITH HARSHIT',
  headline: 'BUILD YOUR STRONGER SELF.',
  tagline: 'Train with purpose. Build strength. Improve performance. Create a lifestyle you can sustain.',
  bio: 'Harshit is a dedicated fitness professional committed to science-based physical conditioning, barbell mechanics, and progressive overload principles. Operating with a high-integrity ethos, coaching is tailored to biomechanics, individual lifestyle constraints, and sustainable athletic habit formation.',
  philosophy: 'Fitness is not a temporary sprint; it is an enduring operating system for life. We prioritize progressive resistance, joint longevity, movement mastery, and honest consistency over extreme fad diets and quick fixes.',
  methodology: 'Every program is built upon structural assessment, calibrated overload tracking, strict form benchmarks, and nutritional adherence that works seamlessly with your culture and routine.',
  specializations: [
    'Hypertrophy & Muscle Architecture',
    'Barbell Strength Foundations (Squat, Bench, Deadlift)',
    'Fat Loss & Body Recomposition',
    'Movement Mechanics & Joint Pre-hab',
    'Personalized Conditioning Protocols'
  ],
  coachingValues: [
    { title: 'Scientific Honesty', desc: 'No false promises, fake transformation claims, or unsubstantiated supplements. Everything is rooted in exercise physiology.' },
    { title: 'Technique Over Ego', desc: 'Lifting heavy matters, but lifting with disciplined biomechanics and full range of motion preserves longevity.' },
    { title: 'Lifelong Autonomy', desc: 'The ultimate coaching outcome is educating you to become confident, knowledgeable, and self-sufficient in your training.' }
  ],
  contactEmail: 'tyagiharshit1000@gmail.com',
  contactPhone: '+91 74560 94729',
  whatsappNumber: '+917456094729',
  instagramHandle: '@trainbyharshit',
  instagramUrl: 'https://www.instagram.com/trainbyharshit?srtk=YzRsbjJ2NW5zY2pl',
  youtubeHandle: '@trainwithharshit',
  location: 'New Delhi / NCR, India (Available Globally via Online Coaching)',
  portraitImage: '/assets/aistudio/WhatsApp_Image_2026-12-29_at_1.51.59_PM_8bf84892.jpeg',
  heroImage: '/assets/aistudio/WhatsApp_Image_2026-12-29_at_1.51.59_PM_8bf84892.jpeg'
};

export const INITIAL_PROGRAMS: TrainingProgram[] = [
  {
    id: 'prog-1',
    title: 'Beginner Strength Foundation',
    category: 'Beginner Training',
    difficulty: 'Beginner',
    durationWeeks: 8,
    frequencyPerWeek: 3,
    price: 2499,
    description: 'A structured 8-week barbell and compound movement program designed to build fundamental strength, master essential lifting patterns, and establish neuromuscular efficiency.',
    targetAudience: 'Beginners with 0–12 months of lifting experience or returning lifters wanting solid form.',
    split: '3-Day Full Body Alternating Split (Workout A / Workout B)',
    equipmentRequired: ['Barbell', 'Weight Plates', 'Power Rack', 'Adjustable Bench'],
    features: [
      '8 Weeks of progressive step-by-step training',
      'Video form breakdowns for all primary lifts',
      'Warm-up and joint mobility activation protocols',
      'Customizable RPE (Rate of Perceived Exertion) logging sheet'
    ],
    image: '/src/assets/images/workout_technique_demo_1793013596730.jpg',
    isPublished: true,
    curriculum: [
      {
        weekNumber: 1,
        days: [
          {
            dayName: 'Day 1: Full Body A',
            focus: 'Squat & Horizontal Press',
            exercises: [
              { name: 'Barbell Back Squat', sets: 3, reps: '5 reps', restSeconds: 150, notes: 'Focus on bracing and hip crease depth below parallel.' },
              { name: 'Barbell Bench Press', sets: 3, reps: '6-8 reps', restSeconds: 120, notes: 'Touch mid-sternum, keep shoulder blades retracted.' },
              { name: 'Chest-Supported Row', sets: 3, reps: '10-12 reps', restSeconds: 90, notes: 'Full scapular protraction and retraction.' }
            ]
          },
          {
            dayName: 'Day 2: Full Body B',
            focus: 'Hinge & Overhead Press',
            exercises: [
              { name: 'Conventional Deadlift', sets: 3, reps: '5 reps', restSeconds: 180, notes: 'Pack lats, wedge hips, drag bar close to shins.' },
              { name: 'Standing Overhead Press', sets: 3, reps: '6-8 reps', restSeconds: 120, notes: 'Squeeze glutes and core, press head through window.' },
              { name: 'Lat Pulldown', sets: 3, reps: '10-12 reps', restSeconds: 90, notes: 'Controlled tempo, drive elbows down to ribs.' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'prog-2',
    title: 'Muscle Building Essentials (Hypertrophy Split)',
    category: 'Muscle Building',
    difficulty: 'Intermediate',
    durationWeeks: 12,
    frequencyPerWeek: 4,
    price: 3499,
    description: 'An evidence-based 12-week Upper/Lower hypertrophy system engineered to optimize mechanical tension, metabolic stress, and muscle recovery.',
    targetAudience: 'Intermediate trainees wanting to break plateaus and maximize lean muscle mass.',
    split: '4-Day Upper / Lower Split with designated active recovery days',
    equipmentRequired: ['Barbells', 'Dumbbells', 'Cable Machines', 'Bench'],
    features: [
      '12-Week periodized progression cycle',
      'Targeted muscle volume allocation per muscle group',
      'Specific tempo guidelines (eccentric control emphasis)',
      'Deload week protocols included'
    ],
    image: '/src/assets/images/program_muscle_strength_1793013595417.jpg',
    isPublished: true,
    curriculum: [
      {
        weekNumber: 1,
        days: [
          {
            dayName: 'Day 1: Upper Power & Hypertrophy',
            focus: 'Chest, Back & Arms',
            exercises: [
              { name: 'Incline Dumbbell Press', sets: 4, reps: '8-10 reps', restSeconds: 120, notes: '30 degree incline, 3-second lowering.' },
              { name: 'Weighted Pull-Ups or Lat Pulldowns', sets: 4, reps: '6-8 reps', restSeconds: 120, notes: 'Full hang to chin over bar.' },
              { name: 'Cable Lateral Raise', sets: 4, reps: '12-15 reps', restSeconds: 60, notes: 'Lead with elbows, pause at the apex.' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'prog-3',
    title: 'Home Workout & Minimal Gear Protocol',
    category: 'Home Workouts',
    difficulty: 'Beginner',
    durationWeeks: 6,
    frequencyPerWeek: 4,
    price: 1799,
    description: 'High-efficiency bodyweight and resistance band protocol designed to build functional conditioning and endurance without requiring commercial gym machinery.',
    targetAudience: 'Busy professionals or frequent travelers training from home or hotel rooms.',
    split: 'Push / Pull / Legs + Core Conditioning',
    equipmentRequired: ['Loop Resistance Bands', 'Door Anchor', 'Yoga/Exercise Mat'],
    features: [
      'Requires zero heavy gym machinery',
      'Sub-45 minute workout sessions',
      'High-density interval and metabolic finishers',
      'Printable and mobile-accessible format'
    ],
    image: '/src/assets/images/shop_resistance_bands_1793013596048.jpg',
    isPublished: true,
    curriculum: []
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Pro-Grade Heavy Duty Resistance Bands Set',
    category: 'Accessories',
    price: 1499,
    discountPrice: 1199,
    stock: 24,
    sku: 'TWH-RB-001',
    description: 'Set of 5 premium layered natural latex loop resistance bands with anti-snap carabiners, ergonomic non-slip handles, door anchor, and travel pouch. Calibrated for 10 lbs to 50 lbs of progressive resistance.',
    image: '/src/assets/images/shop_resistance_bands_1793013596048.jpg',
    features: [
      '100% natural layered anti-snap Malaysian latex',
      'Heavy-duty alloy carabiners and reinforced nylon webbing',
      'Versatile door anchor and ankle straps included',
      'Water-resistant branded carry sleeve'
    ],
    variants: {
      colors: ['Athletic Stealth Black', 'Signature Crimson Red']
    },
    isPublished: true,
    rating: 4.9,
    reviewCount: 38
  },
  {
    id: 'prod-2',
    name: 'Insulated Matte Stainless Steel Athlete Shaker (750ml)',
    category: 'Accessories',
    price: 1299,
    discountPrice: 999,
    stock: 40,
    sku: 'TWH-SHK-002',
    description: 'Double-wall vacuum insulated 18/8 food-grade stainless steel shaker. Keeps beverages ice cold for up to 24 hours. Odor-resistant with a silent whisk net and leak-proof twist cap.',
    image: '/src/assets/images/hero_athlete_trainer_1793013594034.jpg',
    features: [
      'Double-wall vacuum insulation (zero condensation)',
      '100% BPA-free and odor-repelling stainless steel',
      'Removable silent agitator for smooth lump-free shakes',
      'Embossed milliliter and ounce measurement markings'
    ],
    variants: {
      colors: ['Matte Obsidian', 'Brushed Steel']
    },
    isPublished: true,
    rating: 4.8,
    reviewCount: 29
  },
  {
    id: 'prod-3',
    name: 'Biomechanics & Movement Optimization Guide (PDF E-Book)',
    category: 'Digital Guides',
    price: 699,
    discountPrice: 499,
    stock: 999,
    sku: 'TWH-DIG-003',
    description: 'Comprehensive 85-page educational masterclass document analyzing barbell trajectories, joint leverage angles, scapular kinematics, and injury prevention frameworks.',
    image: '/src/assets/images/workout_technique_demo_1793013596730.jpg',
    features: [
      'Instant verified PDF digital download with watermark',
      'High-resolution annotated diagrams for Big 3 lifts',
      'Common mistake checklists and self-diagnostic cues',
      'Compatible with desktop, tablet, and mobile e-readers'
    ],
    isPublished: true,
    rating: 5.0,
    reviewCount: 17
  },
  {
    id: 'prod-4',
    name: 'Precision Barbell Wrist Wraps (Pair - 18")',
    category: 'Equipment',
    price: 899,
    discountPrice: 749,
    stock: 18,
    sku: 'TWH-WR-004',
    description: 'Heavy-grade competition-length elastic wrist wraps with reinforced thumb loops and industrial velcro closures to stabilize wrists during heavy bench press and overhead lifts.',
    image: '/src/assets/images/program_muscle_strength_1793013595417.jpg',
    features: [
      'Rigid cotton-elastic composite weave for maximum joint bracing',
      'Reinforced thumb loop for rapid tight wrapping',
      'Commercial-grade hook-and-loop closure',
      'Approved for training and powerlifting preparation'
    ],
    isPublished: true,
    rating: 4.9,
    reviewCount: 22
  }
];

export const INITIAL_SERVICES: BookingService[] = [
  {
    id: 'srv-1',
    name: '1-on-1 Personal Training Session',
    description: 'Direct in-person training session focused on technique correction, real-time tempo enforcement, and customized intensity adjustments.',
    durationMinutes: 60,
    price: 1500,
    format: 'In-Person',
    icon: 'Dumbbell',
    cancellationPolicy: 'Free cancellation or rescheduling up to 12 hours prior to session start.'
  },
  {
    id: 'srv-2',
    name: 'Online Coaching Strategy Consultation',
    description: 'Comprehensive 45-minute video call to analyze current training history, nutritional intake, lifestyle hurdles, and map out a structured roadmap.',
    durationMinutes: 45,
    price: 999,
    format: 'Online',
    icon: 'Video',
    cancellationPolicy: 'Reschedule available up to 6 hours prior to consultation time.'
  },
  {
    id: 'srv-3',
    name: 'Barbell & Lifting Form Video Assessment',
    description: 'Deep-dive biomechanical critique of your recorded Squat, Bench Press, or Deadlift footage with timestamped corrective cues and accessory suggestions.',
    durationMinutes: 30,
    price: 799,
    format: 'Online',
    icon: 'Eye',
    cancellationPolicy: 'Submit your footage anytime after booking; review delivered within 24-48 hours.'
  },
  {
    id: 'srv-4',
    name: 'Fitness Goal & Body Composition Consultation',
    description: 'Structured 30-minute goal alignment session exploring realistic caloric targets, training frequency balance, and macro distribution.',
    durationMinutes: 30,
    price: 699,
    format: 'Online',
    icon: 'Target',
    cancellationPolicy: 'Reschedule anytime with 12h advance notice.'
  }
];

export const EXERCISE_DATABASE: ExerciseItem[] = [
  {
    id: 'ex-1',
    name: 'Barbell Back Squat',
    muscleGroup: 'Legs',
    equipment: 'Barbell & Power Rack',
    difficulty: 'Intermediate',
    targetMuscles: ['Quadriceps', 'Gluteus Maximus', 'Adductors', 'Erector Spinae'],
    startingPosition: 'Step under the bar, placing it firmly across upper traps (high bar) or rear delts (low bar). Feet shoulder-width apart, toes angled out 15-30 degrees. Brace core 360 degrees.',
    instructions: [
      'Take a deep diaphragmatic breath into your belly and brace as if about to take a punch.',
      'Initiate the movement by breaking at hips and knees simultaneously.',
      'Descend under control until the crease of your hip is below the top of your patella.',
      'Maintain an upright torso and keep weight centered over the midfoot.',
      'Drive powerfully out of the hole, pushing the floor away while keeping knees tracking in line with toes.'
    ],
    breathingGuidance: 'Inhale and brace at the top before descending. Hold breath (Valsalva maneuver) through the sticking point, exhaling smoothly near the top.',
    commonMistakes: [
      'Knees caving inward (valgus collapse)',
      'Rounding the lower back (butt wink) under excessive depth',
      'Weight shifting onto toes, causing heels to lift off floor'
    ],
    beginnerModifications: [
      'Perform Goblet Squats with a dumbbell or kettlebell held against chest to groove upright posture',
      'Squat to a 16-inch box to teach hip hinge and depth consistency'
    ],
    safetyPrecautions: [
      'Always set safety pins in the power rack at hip height',
      'Never dump a barbell over your head backwards without pins'
    ],
    image: '/src/assets/images/workout_technique_demo_1793013596730.jpg'
  },
  {
    id: 'ex-2',
    name: 'Barbell Bench Press',
    muscleGroup: 'Chest',
    equipment: 'Flat Bench & Barbell',
    difficulty: 'Intermediate',
    targetMuscles: ['Pectoralis Major', 'Anterior Deltoids', 'Triceps Brachii'],
    startingPosition: 'Lie on the bench with eyes directly beneath the racked bar. Retract and depress shoulder blades into the pad. Establish firm foot contact flat on the floor.',
    instructions: [
      'Grip the bar slightly wider than shoulder width with a full wrap grip.',
      'Unrack the bar and stabilize it directly over mid-chest with elbows locked.',
      'Inhale, pull the bar down under control to touch lower sternum.',
      'Keep forearms vertical and elbows tucked at roughly 45–60 degrees from torso.',
      'Press the bar explosively back along a slight diagonal arc toward rack position.'
    ],
    breathingGuidance: 'Inhale deep into abdomen at the top, hold breath through lowering, and press up while exhaling through the lockout.',
    commonMistakes: [
      'Flaring elbows out at 90 degrees, stressing anterior shoulder capsules',
      'Bouncing the barbell off the ribcage',
      'Lifting glutes off the bench to cheat the weight up'
    ],
    beginnerModifications: [
      'Dumbbell Flat Bench Press allows a more natural wrist and shoulder rotation path',
      'Push-Ups with hands elevated on a bench'
    ],
    safetyPrecautions: [
      'Use a safety spotter or train inside a power rack with safety arms installed',
      'Do not use suicide (thumbless) grip on heavy loads'
    ],
    image: '/src/assets/images/program_muscle_strength_1793013595417.jpg'
  },
  {
    id: 'ex-3',
    name: 'Conventional Barbell Deadlift',
    muscleGroup: 'Back',
    equipment: 'Barbell & Bumper Plates',
    difficulty: 'Advanced',
    targetMuscles: ['Glutes', 'Hamstrings', 'Latissimus Dorsi', 'Erector Spinae', 'Traps'],
    startingPosition: 'Stand with feet hip-width apart, barbell cutting midfoot in half (approx 1 inch from shins). Hinge at hips to grip bar just outside knees.',
    instructions: [
      'Bring shins forward to touch the bar without moving it from midfoot.',
      'Squeeze chest up, pack lats by imagining squeezing oranges in armpits.',
      'Take out the slack in the barbell until you hear a metallic click.',
      'Drive feet down into the ground as if pushing the earth away.',
      'Once bar crosses knees, drive hips through to complete lockout in an upright posture.'
    ],
    breathingGuidance: 'Inhale and brace fully before initiating the pull from the floor. Exhale only upon reaching top lockout or on bar return.',
    commonMistakes: [
      'Jerking the bar off the floor with slack still in the arms',
      'Rounding lumbar spine during the initial pull',
      'Hyperextending the lower back at the top lockout'
    ],
    beginnerModifications: [
      'Trap Bar (Hex Bar) Deadlift places less shear stress on the lumbar spine',
      'Kettlebell Romanian Deadlift to master pure hip hinge mechanics first'
    ],
    safetyPrecautions: [
      'Keep the bar in contact with your legs throughout the ascent and descent',
      'Reset breath between every repetition instead of bouncing plates'
    ],
    image: '/src/assets/images/program_muscle_strength_1793013595417.jpg'
  },
  {
    id: 'ex-4',
    name: 'Standing Barbell Overhead Press (OHP)',
    muscleGroup: 'Shoulders',
    equipment: 'Barbell',
    difficulty: 'Intermediate',
    targetMuscles: ['Anterior Deltoids', 'Lateral Deltoids', 'Triceps', 'Upper Traps', 'Core'],
    startingPosition: 'Stand with feet shoulder-width apart. Rest bar on front clavicles with hands just outside shoulders and forearms perpendicular to floor.',
    instructions: [
      'Squeeze glutes, quads, and abs tightly to create a rigid solid pillar.',
      'Tilt head slightly back to clear chin path.',
      'Press the bar vertically in a straight path close to face.',
      'Once bar clears forehead, bring head naturally forward through the "window" of arms.',
      'Lock out overhead with bar centered over midfoot and active traps.'
    ],
    breathingGuidance: 'Inhale at bottom, hold brace through the press, and exhale at top lockout.',
    commonMistakes: [
      'Excessive backward lean in lumbar spine',
      'Pressing bar in an arc forward away from body',
      'Lax glutes causing unstable base'
    ],
    beginnerModifications: [
      'Seated Dumbbell Overhead Press offers back support while developing deltoid strength',
      'Half-Kneeling Landmine Press'
    ],
    safetyPrecautions: [
      'Keep core violently braced to shield lumbar spine from hyperextension'
    ]
  },
  {
    id: 'ex-5',
    name: 'Incline Dumbbell Bicep Curl',
    muscleGroup: 'Biceps',
    equipment: 'Dumbbells & Incline Bench (45°)',
    difficulty: 'Beginner',
    targetMuscles: ['Biceps Brachii (Long Head)', 'Brachialis'],
    startingPosition: 'Sit on an incline bench set to 45–60 degrees. Let arms hang naturally with dumbbells, palms facing inward.',
    instructions: [
      'Keep upper arms pinned in place without swinging elbows forward.',
      'Curl dumbbells upward while supinating (rotating) wrists so palms face shoulders at top.',
      'Squeeze bicep peak contraction for a deliberate 1-second pause.',
      'Lower weights smoothly over 3 seconds to a full elbow extension stretch.'
    ],
    breathingGuidance: 'Exhale while curling upward, inhale on the controlled 3-second descent.',
    commonMistakes: [
      'Swinging shoulders forward to gain momentum',
      'Cutting bottom range of motion short'
    ],
    beginnerModifications: [
      'Standing alternating dumbbell curls with light loads'
    ],
    safetyPrecautions: [
      'Do not jerk elbows into hyperextension at bottom'
    ]
  },
  {
    id: 'ex-6',
    name: 'Cable Tricep Rope Pushdown',
    muscleGroup: 'Triceps',
    equipment: 'Cable Pulley & Rope Attachment',
    difficulty: 'Beginner',
    targetMuscles: ['Triceps Brachii (Lateral & Medial Heads)'],
    startingPosition: 'Set high pulley cable with rope attachment. Stand with slight forward torso lean, elbows tucked into side ribs.',
    instructions: [
      'Pin elbows tight against torso.',
      'Push rope down by extending forearms until elbows lock completely.',
      'Spread the ends of the rope slightly outward at the bottom for maximal peak contraction.',
      'Return rope under control to chest level without letting elbows drift forward.'
    ],
    breathingGuidance: 'Exhale as you press down, inhale as you return to starting stretch.',
    commonMistakes: [
      'Flaring elbows out or moving elbows up and down',
      'Using body momentum to press the stack'
    ],
    beginnerModifications: [
      'Straight bar pushdown if rope wrist positioning feels strained'
    ],
    safetyPrecautions: [
      'Maintain stable athletic stance with bent knees'
    ]
  },
  {
    id: 'ex-7',
    name: 'Hanging Leg / Knee Raise',
    muscleGroup: 'Abs & Core',
    equipment: 'Pull-Up Bar',
    difficulty: 'Intermediate',
    targetMuscles: ['Rectus Abdominis', 'Hip Flexors', 'Obliques'],
    startingPosition: 'Hang from a pull-up bar with an overhand grip, shoulders engaged slightly to protect shoulder capsule.',
    instructions: [
      'Without swinging, tilt pelvis upward using lower abdominal control.',
      'Raise knees up toward chest (or legs straight for advanced progression).',
      'Pause for a fraction of a second at peak abdominal compression.',
      'Lower legs slowly without generating swing momentum.'
    ],
    breathingGuidance: 'Exhale completely at the top as abs contract, inhale as legs descend.',
    commonMistakes: [
      'Swinging and using hip inertia rather than abdominal curling',
      'Arching lower back on descent'
    ],
    beginnerModifications: [
      'Lying Floor Leg Raises or Captains Chair Knee Raises'
    ],
    safetyPrecautions: [
      'Maintain active grip and engaged lats'
    ]
  },
  {
    id: 'ex-8',
    name: 'Thoracic Spine Foam Roller Extension & Opener',
    muscleGroup: 'Mobility & Warm-up',
    equipment: 'Foam Roller',
    difficulty: 'Beginner',
    targetMuscles: ['Thoracic Spine', 'Pectorals', 'Lats'],
    startingPosition: 'Sit on floor, place foam roller horizontally behind mid-upper back. Interlace fingers behind head to support neck.',
    instructions: [
      'Keep glutes glued to the floor.',
      'Gently lean head and shoulders back over the roller to extend upper spine.',
      'Take 2 deep breaths in the extended position.',
      'Roll 1-2 inches higher and repeat across the upper thoracic vertebrae.'
    ],
    breathingGuidance: 'Inhale deep into ribs, exhale as you extend over the roller.',
    commonMistakes: [
      'Extending from the lower lumbar spine instead of mid-upper back'
    ],
    beginnerModifications: [
      'Place a yoga block beneath upper back for static restorative extension'
    ],
    safetyPrecautions: [
      'Do not roll directly over the floating ribs or lower lumbar spine'
    ]
  }
];

export const INITIAL_CERTIFICATIONS: Certification[] = [
  {
    id: 'cert-1',
    title: 'Certified Personal Trainer (CPT)',
    issuingOrg: 'National Academy of Sports Medicine (NASM)',
    dateObtained: '2023-04-15',
    expiryDate: '2027-04-15',
    verificationUrl: 'https://www.nasm.org/verify-credentials',
    image: '/src/assets/images/trainer_about_portrait_1793013595682.jpg',
    description: 'Accredited personal training qualification covering exercise kinetic chain assessment, integrated program design, and human movement biomechanics.'
  },
  {
    id: 'cert-2',
    title: 'Certified Strength & Conditioning Specialist Foundations',
    issuingOrg: 'NSCA Allied Study & Movement Prep',
    dateObtained: '2024-01-20',
    verificationUrl: 'https://www.nsca.com',
    image: '/src/assets/images/program_muscle_strength_1793013595417.jpg',
    description: 'Advanced protocols in periodization, anaerobic power development, athletic conditioning, and injury mitigation.'
  }
];

export const INITIAL_TRANSFORMATIONS: TransformationStory[] = [
  {
    id: 'trans-1',
    clientName: 'Client Transformation',
    goal: 'Sustainable Fat Loss & Metabolic Health',
    timePeriod: '20 Weeks',
    duration: '20 Weeks',
    story: 'Substantial body recomposition and fat reduction through structured progressive strength routines, daily step adherence, and flexible whole-food nutritional budgeting without starving.',
    beforeImage: '/assets/aistudio/IMG_6777_8705a636.PNG',
    afterImage: '/assets/aistudio/IMG_6777_8705a636.PNG',
    verified: true
  },
  {
    id: 'trans-2',
    clientName: 'Athlete Shred',
    goal: 'Hypertrophy Cut & Sub-10% Body Fat',
    timePeriod: '16 Weeks',
    duration: '16 Weeks',
    story: 'Transitioned from off-season mass to deep six-pack core definition and leg vascularity while preserving compound barbell strength and shoulder density.',
    beforeImage: '/assets/aistudio/IMG_6775_de7f4cdb.PNG',
    afterImage: '/assets/aistudio/IMG_6775_de7f4cdb.PNG',
    verified: true
  },
  {
    id: 'trans-3',
    clientName: 'Muscle & V-Taper Progression',
    goal: 'Chest, Core & Shoulder Architecture',
    timePeriod: '14 Weeks',
    duration: '14 Weeks',
    story: 'Eliminated midsection softness while adding lean mass to the upper chest, lats, and serratus anterior with strict biomechanical progressive overload.',
    beforeImage: '/assets/aistudio/IMG_6776_57202aeb.PNG',
    afterImage: '/assets/aistudio/IMG_6776_57202aeb.PNG',
    verified: true
  }
];

export const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    clientName: 'Vikram S.',
    goal: 'Strength & Hypertrophy',
    quote: 'Harshit doesn\'t just tell you what to lift — he teaches you why. His breakdowns of bar paths and tempo completely transformed my squat depth without knee aches.',
    timePeriod: '6 Months of Coaching',
    verified: true,
    approved: true,
    date: '2026-08-14'
  },
  {
    id: 'test-2',
    clientName: 'Ananya D.',
    goal: 'Sustainable Lifestyle Transformation',
    quote: 'Zero gimmicks or starvation diets. Harshit crafted a routine that fit my 10-hour workday, keeping me accountable without burning out.',
    timePeriod: '4 Months of Coaching',
    verified: true,
    approved: true,
    date: '2026-09-02'
  }
];
