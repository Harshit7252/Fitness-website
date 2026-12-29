import { WorkoutSplit } from '../types';

export const WORKOUT_SPLITS: WorkoutSplit[] = [
  {
    id: 'split-2-day',
    title: '2 Days Full Body Split',
    category: 'Beginner',
    frequency: '2 Days / Week',
    daysPerWeek: 2,
    description: 'A time-efficient full body routine tailored for beginners with tight weekly schedules. Hits every major movement pattern twice per week with maximum recovery between sessions.',
    targetAudience: 'Beginners, busy working professionals, or lifters with limited gym access (e.g., Tuesday & Friday or Monday & Thursday).',
    restSchedule: 'Allow 48 to 72 hours of recovery between Workout 1 and Workout 2.',
    coachTips: 'Focus strictly on progressive overload by logging weights and hitting the top of the rep range before adding load. Maintain strict 3-second negative descent on compound lifts.',
    days: [
      {
        dayId: 'split-2-w1',
        dayTitle: 'Workout 1',
        focus: 'Squat & Horizontal Press Foundation',
        frequency: 'Day 1 (e.g. Tuesday)',
        exercises: [
          {
            order: 1,
            name: 'Squats',
            prescription: '4 sets x 6-12 reps',
            targetMuscle: 'Quadriceps, Glutes & Core',
            equipment: 'Barbell & Power Rack',
            image: '/src/assets/images/barbell_squat_gym_1793122189094.jpg',
            cues: ['Feet shoulder-width', 'Brace core 360°', 'Knees track over toes', 'Full depth below parallel']
          },
          {
            order: 2,
            name: 'Bench Press',
            prescription: '4 sets x 6-12 reps',
            targetMuscle: 'Chest, Triceps & Anterior Deltoids',
            equipment: 'Flat Bench & Barbell',
            image: '/src/assets/images/bench_press_gym_1793122190517.jpg',
            cues: ['Retract scapulae', 'Elbows tucked 45-60°', 'Touch mid-sternum', 'Drive feet firmly into floor']
          },
          {
            order: 3,
            name: 'Seated DB Shoulder Press',
            prescription: '3 sets x 10-15 reps',
            targetMuscle: 'Anterior & Lateral Deltoids',
            equipment: 'Dumbbells & Upright Bench',
            image: '/src/assets/images/dumbbell_press_gym_1793122221039.jpg',
            cues: ['Bench set at 75-80°', 'Lower dumbbells to chin level', 'Full overhead lockout without arching spine']
          },
          {
            order: 4,
            name: 'Rows',
            prescription: '3 sets x 8-15 reps',
            targetMuscle: 'Lats, Rhomboids & Mid-Back',
            equipment: 'Barbell or Dumbbell',
            image: '/src/assets/images/barbell_row_gym_1793122222307.jpg',
            cues: ['45° torso hinge', 'Pull elbows past ribs', 'Squeeze upper back at contraction']
          },
          {
            order: 5,
            name: 'Hanging Leg Raises',
            prescription: '3 sets x 6-12 reps',
            targetMuscle: 'Lower Rectus Abdominis & Hip Flexors',
            equipment: 'Pull-Up Bar',
            image: '/src/assets/images/hanging_leg_raises_1793122310618.jpg',
            cues: ['Dead hang with packed shoulders', 'Curl pelvis upward', 'Control descent without swinging']
          }
        ]
      },
      {
        dayId: 'split-2-w2',
        dayTitle: 'Workout 2',
        focus: 'Hinge, Vertical Press & Posterior Chain',
        frequency: 'Day 2 (e.g. Friday)',
        exercises: [
          {
            order: 1,
            name: 'Deadlifts',
            prescription: '4 sets x 6-10 reps',
            targetMuscle: 'Glutes, Hamstrings, Erector Spinae & Back',
            equipment: 'Barbell & Olympic Plates',
            image: '/src/assets/images/deadlift_pull_gym_1793122191459.jpg',
            cues: ['Bar 1 inch from shins', 'Take out slack', 'Drive heels into floor', 'Neutral cervical spine']
          },
          {
            order: 2,
            name: 'Overhead Press',
            prescription: '4 sets x 8-12 reps',
            targetMuscle: 'Shoulders, Triceps & Upper Chest',
            equipment: 'Barbell or Power Rack',
            image: '/src/assets/images/overhead_press_gym_1793122190592.jpg',
            cues: ['Grip just outside shoulders', 'Squeeze glutes and abs', 'Press vertical bar path']
          },
          {
            order: 3,
            name: 'Pull Ups',
            prescription: '3 sets x max reps',
            targetMuscle: 'Latissimus Dorsi & Biceps',
            equipment: 'Steel Pull-Up Bar',
            image: '/src/assets/images/pullups_back_gym_1793122191386.jpg',
            cues: ['Full stretch at bottom', 'Drive elbows down toward back pockets', 'Chin completely over bar']
          },
          {
            order: 4,
            name: 'DB Incline Press',
            prescription: '3 sets x 10-15 reps',
            targetMuscle: 'Upper Clavicular Pectorals & Front Delts',
            equipment: 'Incline Bench (30°) & Dumbbells',
            image: '/src/assets/images/dumbbell_press_gym_1793122221039.jpg',
            cues: ['30° incline angle', 'Controlled 3-second lowering', 'Converge dumbbells slightly at top']
          },
          {
            order: 5,
            name: 'Planks',
            prescription: '3 sets x 30-60 second holds',
            targetMuscle: 'Transverse Abdominis & Deep Core Stabilizers',
            equipment: 'Gym Rubber Mat',
            image: '/src/assets/images/plank_core_gym_1793122222927.jpg',
            cues: ['Elbows under shoulders', 'Posterior pelvic tilt', 'Glutes squeezed tight', 'Steady breathing']
          }
        ]
      }
    ]
  },
  {
    id: 'split-3-day',
    title: '3 Day Full Body Split',
    category: 'Beginner',
    frequency: '3 Days / Week',
    daysPerWeek: 3,
    description: 'The golden-standard beginner protocol. Stimulates protein synthesis in every major muscle group 3 times weekly (e.g. Monday, Wednesday, Friday), providing the optimal frequency for rapid neuromuscular adaptation.',
    targetAudience: 'Beginners with 1-12 months training background wanting rapid foundational strength and hypertrophy gains.',
    restSchedule: 'Trained every other day (Mon/Wed/Fri or Tue/Thu/Sat) with weekends off.',
    coachTips: 'Compound movements come first when your central nervous system is fresh. Keep rest intervals at 2-3 minutes for primary compound lifts and 60-90 seconds for accessories.',
    days: [
      {
        dayId: 'split-3-w1',
        dayTitle: 'Workout 1',
        focus: 'Squat & Vertical Press Dominant',
        frequency: 'Monday',
        exercises: [
          {
            order: 1,
            name: 'Squats',
            prescription: '4 sets x 6-12 reps',
            targetMuscle: 'Quadriceps, Adductors & Core',
            equipment: 'Barbell & Power Rack',
            image: '/src/assets/images/barbell_squat_gym_1793122189094.jpg',
            cues: ['Deep belly breath', 'Break hips and knees together', 'Explode out of bottom']
          },
          {
            order: 2,
            name: 'Overhead Press',
            prescription: '4 sets x 6-12 reps',
            targetMuscle: 'Anterior Deltoids & Serratus',
            equipment: 'Barbell',
            image: '/src/assets/images/overhead_press_gym_1793122190592.jpg',
            cues: ['Strict press without leg bounce', 'Lockout elbows cleanly overhead']
          },
          {
            order: 3,
            name: 'Rows',
            prescription: '3 sets x 10-15 reps',
            targetMuscle: 'Upper Back & Lats',
            equipment: 'Barbell or Cable',
            image: '/src/assets/images/barbell_row_gym_1793122222307.jpg',
            cues: ['Neutral spine', 'Control eccentric return without rounding back']
          },
          {
            order: 4,
            name: 'Dips',
            prescription: '3 sets x 8-15 reps',
            targetMuscle: 'Lower Chest & Triceps',
            equipment: 'Parallel Bars',
            image: '/src/assets/images/parallel_dips_gym_1793122222689.jpg',
            cues: ['Slight forward torso lean', 'Lower until upper arms are parallel to floor']
          }
        ]
      },
      {
        dayId: 'split-3-w2',
        dayTitle: 'Workout 2',
        focus: 'Horizontal Press & Unilateral Leg Drive',
        frequency: 'Wednesday',
        exercises: [
          {
            order: 1,
            name: 'Bench Press',
            prescription: '4 sets x 6-12 reps',
            targetMuscle: 'Pectoralis Major & Triceps',
            equipment: 'Flat Bench & Barbell',
            image: '/src/assets/images/bench_press_gym_1793122190517.jpg',
            cues: ['Shoulder blades pinned', 'Consistent touchpoint on lower sternum']
          },
          {
            order: 2,
            name: 'Pull Ups',
            prescription: '3 sets x max reps',
            targetMuscle: 'Lats & Forearms',
            equipment: 'Pull-Up Bar',
            image: '/src/assets/images/pullups_back_gym_1793122191386.jpg',
            cues: ['Overhand shoulder-width grip', 'Pull chest up toward the bar']
          },
          {
            order: 3,
            name: 'Split Squats',
            prescription: '3 sets x 8-12 reps each side',
            targetMuscle: 'Quadriceps, Glute Medius & Balance',
            equipment: 'Dumbbells & Flat Bench',
            image: '/src/assets/images/split_squats_gym_1793122222690.jpg',
            cues: ['Rear toe laces flat on bench', 'Lower front knee to 90° angle', 'Keep torso tall']
          },
          {
            order: 4,
            name: 'Planks',
            prescription: '3 sets x 30-60 second holds',
            targetMuscle: 'Core Stability & Anti-Extension',
            equipment: 'Mat',
            image: '/src/assets/images/plank_core_gym_1793122222927.jpg',
            cues: ['Pull elbows toward toes isometrically to amplify core tension']
          }
        ]
      },
      {
        dayId: 'split-3-w3',
        dayTitle: 'Workout 3',
        focus: 'Deadlift & High-Rep Bodyweight Finisher',
        frequency: 'Friday',
        exercises: [
          {
            order: 1,
            name: 'Deadlifts',
            prescription: '4 sets x 6-10 reps',
            targetMuscle: 'Posterior Chain & Traps',
            equipment: 'Barbell & Plates',
            image: '/src/assets/images/deadlift_pull_gym_1793122191459.jpg',
            cues: ['Lats engaged like holding tennis balls in armpits', 'Hip hinge drive']
          },
          {
            order: 2,
            name: 'Seated DB Overhead Press',
            prescription: '4 sets x 10-15 reps',
            targetMuscle: 'Deltoids & Triceps',
            equipment: 'Dumbbells & Bench',
            image: '/src/assets/images/dumbbell_press_gym_1793122221039.jpg',
            cues: ['Strict tempo: 2 seconds down, 1 second pause, explosive press']
          },
          {
            order: 3,
            name: 'Push Ups',
            prescription: '3 sets x 15-20+ reps',
            targetMuscle: 'Chest, Front Delts & Triceps',
            equipment: 'Bodyweight & Mat',
            image: '/src/assets/images/pushups_chest_gym_1793122264798.jpg',
            cues: ['Full lockout at top', 'Chest kisses floor', 'Elbows at 45° angle']
          },
          {
            order: 4,
            name: 'Hanging Leg Raises',
            prescription: '3 sets x 8-12 reps',
            targetMuscle: 'Abdominals & Core Hip Flexors',
            equipment: 'Pull-Up Bar',
            image: '/src/assets/images/hanging_leg_raises_1793122310618.jpg',
            cues: ['Smooth abdominal crunch without hip swing']
          }
        ]
      }
    ]
  },
  {
    id: 'split-4-day',
    title: '4 Day Full Body Split',
    category: 'Beginner',
    frequency: '4 Days / Week',
    daysPerWeek: 4,
    description: 'An athletic 4-day full body setup distributing volume across 4 targeted sessions (e.g. Mon, Tue, Thu, Fri). Allows dedicated focus on posture, glute hypertrophy, and arm accessories without excess fatigue in any single session.',
    targetAudience: 'Beginners to early intermediates ready for higher training volume with 4 lifting days weekly.',
    restSchedule: 'Typical schedule: Train Monday & Tuesday, Rest Wednesday, Train Thursday & Friday, Rest Saturday & Sunday.',
    coachTips: 'Do not go to muscular failure on the first compound exercise of each workout. Leave 1-2 reps in reserve (RIR 1-2) to ensure high bar speed and clean recovery for all 4 training days.',
    days: [
      {
        dayId: 'split-4-w1',
        dayTitle: 'Workout 1',
        focus: 'Overhead Power & Posterior Drive',
        frequency: 'Monday',
        exercises: [
          {
            order: 1,
            name: 'Standing Overhead Press',
            prescription: '4 sets x 6-12 reps',
            targetMuscle: 'Deltoids & Kinetic Chain',
            equipment: 'Barbell',
            image: '/src/assets/images/overhead_press_gym_1793122190592.jpg',
            cues: ['Squeeze glutes', 'Clear chin as bar ascends', 'Lock overhead']
          },
          {
            order: 2,
            name: 'Hip Thrusts',
            prescription: '3 sets x 8-15 reps',
            targetMuscle: 'Gluteus Maximus & Hamstrings',
            equipment: 'Barbell & Bench with Pad',
            image: '/src/assets/images/hip_thrust_gym_1793122266305.jpg',
            cues: ['Upper back across bench', 'Chin tucked', 'Drive through heels to full hip extension']
          },
          {
            order: 3,
            name: 'Pull Ups',
            prescription: '4 sets x Max reps',
            targetMuscle: 'Lats & Upper Back',
            equipment: 'Pull-Up Bar',
            image: '/src/assets/images/pullups_back_gym_1793122191386.jpg',
            cues: ['Full range of motion', 'Control negative descent over 2-3 seconds']
          },
          {
            order: 4,
            name: 'Dips',
            prescription: '3 sets x 10-15 reps',
            targetMuscle: 'Triceps & Lower Chest',
            equipment: 'Parallel Bars',
            image: '/src/assets/images/parallel_dips_gym_1793122222689.jpg',
            cues: ['Lock out triceps cleanly at the apex']
          }
        ]
      },
      {
        dayId: 'split-4-w2',
        dayTitle: 'Workout 2',
        focus: 'Squat Biomechanics & Incline Pectorals',
        frequency: 'Tuesday',
        exercises: [
          {
            order: 1,
            name: 'Squats',
            prescription: '4 sets x 6-12 reps',
            targetMuscle: 'Quadriceps, Adductors & Erector Spinae',
            equipment: 'Barbell & Power Rack',
            image: '/src/assets/images/barbell_squat_gym_1793122189094.jpg',
            cues: ['Deep diaphragmatic brace', 'Drive through midfoot']
          },
          {
            order: 2,
            name: 'Incline DB Bench Press',
            prescription: '3 sets x 10-15 reps',
            targetMuscle: 'Upper Chest & Front Shoulders',
            equipment: 'Incline Bench & Dumbbells',
            image: '/src/assets/images/dumbbell_press_gym_1793122221039.jpg',
            cues: ['Elbows at 45° angle to preserve rotator cuff']
          },
          {
            order: 3,
            name: 'Seated Rows',
            prescription: '3 sets x 10-15 reps',
            targetMuscle: 'Lats, Rhomboids & Rear Delts',
            equipment: 'Cable Machine or Chest Supported Row',
            image: '/src/assets/images/barbell_row_gym_1793122222307.jpg',
            cues: ['Keep shoulders depressed down and away from ears']
          },
          {
            order: 4,
            name: 'Leg Raises',
            prescription: '3 sets x 8-12 reps',
            targetMuscle: 'Lower Rectus Abdominis',
            equipment: 'Pull-Up Bar or Captains Chair',
            image: '/src/assets/images/hanging_leg_raises_1793122310618.jpg',
            cues: ['Curl pelvis toward ribs for maximum abdominal activation']
          }
        ]
      },
      {
        dayId: 'split-4-w3',
        dayTitle: 'Workout 3',
        focus: 'Horizontal Press & Arm Hypertrophy Superset',
        frequency: 'Thursday',
        exercises: [
          {
            order: 1,
            name: 'Bench Press',
            prescription: '4 sets x 6-12 reps',
            targetMuscle: 'Pectoralis Major & Triceps',
            equipment: 'Barbell & Flat Bench',
            image: '/src/assets/images/bench_press_gym_1793122190517.jpg',
            cues: ['Firm leg drive', 'Control bar path diagonally to nipple line']
          },
          {
            order: 2,
            name: 'Bent Over Barbell Row',
            prescription: '3 sets x 8-12 reps',
            targetMuscle: 'Latissimus Dorsi & Trapezius',
            equipment: 'Barbell',
            image: '/src/assets/images/barbell_row_gym_1793122222307.jpg',
            cues: ['Overhand grip', 'Pull bar to belly button']
          },
          {
            order: 3,
            name: 'Split Squats',
            prescription: '3 sets x 8-12 reps each side',
            targetMuscle: 'Quads & Glutes Unilateral',
            equipment: 'Dumbbells & Bench',
            image: '/src/assets/images/split_squats_gym_1793122222690.jpg',
            cues: ['Maintain 90° angle on front knee', 'Keep torso stable']
          },
          {
            order: 4,
            name: 'Bicep Curl x Tricep Extension',
            prescription: '2 sets x 10-20 reps each',
            targetMuscle: 'Biceps Brachii & Triceps Brachii',
            equipment: 'Dumbbells or Cable',
            image: '/src/assets/images/bicep_curl_gym_1793122266936.jpg',
            cues: ['Superset: perform curl immediately followed by tricep extension without rest']
          }
        ]
      },
      {
        dayId: 'split-4-w4',
        dayTitle: 'Workout 4',
        focus: 'Deadlift Power, Shoulders & Isometric Core',
        frequency: 'Friday',
        exercises: [
          {
            order: 1,
            name: 'Deadlifts',
            prescription: '4 sets x 6-10 reps',
            targetMuscle: 'Full Posterior Chain & Core Bracing',
            equipment: 'Barbell & Plates',
            image: '/src/assets/images/deadlift_pull_gym_1793122191459.jpg',
            cues: ['Hips down slightly', 'Chest proud', 'Lockout glutes at top']
          },
          {
            order: 2,
            name: 'Seated DB Overhead Press',
            prescription: '3 sets x 10-15 reps',
            targetMuscle: 'Deltoids & Upper Trapezius',
            equipment: 'Dumbbells',
            image: '/src/assets/images/dumbbell_press_gym_1793122221039.jpg',
            cues: ['Smooth continuous rhythm without pausing at bottom']
          },
          {
            order: 3,
            name: 'Chest Fly or DB Pull Overs',
            prescription: '3 sets x 10-15 reps',
            targetMuscle: 'Sternal Pectorals & Serratus',
            equipment: 'Flat Bench & Dumbbells',
            image: '/src/assets/images/dumbbell_fly_gym_1793122309966.jpg',
            cues: ['Maintain slight bend in elbows', 'Feel deep stretch in chest fibers']
          },
          {
            order: 4,
            name: 'Planks',
            prescription: '3 sets x 30-60 second holds',
            targetMuscle: 'Transverse Abdominis',
            equipment: 'Mat',
            image: '/src/assets/images/plank_core_gym_1793122222927.jpg',
            cues: ['Squeeze glutes and quads to maximize abdominal brace']
          }
        ]
      }
    ]
  },
  {
    id: 'split-ppl',
    title: 'PUSH PULL LEGS WORKOUT SPLIT',
    category: 'Beginner & Intermediate',
    frequency: '6 Days / Week (Mon–Sat + Sunday Rest)',
    daysPerWeek: 6,
    description: 'The premier Push / Pull / Legs hypertrophy split for dedicated lifters. Segregates training into anterior pushing muscles, posterior pulling muscles, and lower body locomotion, hitting every muscle twice every 7 days with Sunday dedicated to full restorative rest.',
    targetAudience: 'Beginners and Intermediates seeking maximum muscle hypertrophy, physique sculpting, and high training volume.',
    restSchedule: '6 Days on (Push 1, Pull 1, Legs 1, Push 2, Pull 2, Legs 2), Sunday Rest.',
    coachTips: 'Hydration and post-workout protein intake are paramount on a 6-day split. If fatigue builds up after 6-8 weeks, implement a planned deload week at 50% training volume.',
    days: [
      {
        dayId: 'ppl-mon',
        dayTitle: 'Monday (PUSH)',
        focus: 'Chest, Shoulders, Triceps & Core Hypertrophy',
        frequency: 'Monday',
        exercises: [
          {
            order: 1,
            name: 'Bench Press',
            prescription: '3 sets x 6-10 reps',
            targetMuscle: 'Pectoralis Major & Triceps',
            equipment: 'Barbell & Flat Bench',
            image: '/src/assets/images/bench_press_gym_1793122190517.jpg',
            cues: ['Explosive concentric push', 'Control bar to sternum over 2 seconds']
          },
          {
            order: 2,
            name: 'Standing Overhead Press',
            prescription: '3 sets x 6-10 reps',
            targetMuscle: 'Anterior & Medial Delts',
            equipment: 'Barbell',
            image: '/src/assets/images/overhead_press_gym_1793122190592.jpg',
            cues: ['Grip outside shoulders', 'Head moves back then forwards through window']
          },
          {
            order: 3,
            name: 'Parallel Dips',
            prescription: '3 sets x 8-15 reps',
            targetMuscle: 'Triceps & Lower Chest',
            equipment: 'Parallel Dip Bars',
            image: '/src/assets/images/parallel_dips_gym_1793122222689.jpg',
            cues: ['Torso tilted forward slightly', 'Do not shrug shoulders at bottom']
          },
          {
            order: 4,
            name: 'Dumbbell Fly',
            prescription: '3 sets x 8-12 reps',
            targetMuscle: 'Chest Sternal Head',
            equipment: 'Flat Bench & Dumbbells',
            image: '/src/assets/images/dumbbell_fly_gym_1793122309966.jpg',
            cues: ['Elbows slightly bent', 'Hug a barrel movement pattern at top']
          },
          {
            order: 5,
            name: 'Lateral DB Raises',
            prescription: '3 sets x 10-15 reps',
            targetMuscle: 'Lateral Deltoids (Shoulder Width)',
            equipment: 'Dumbbells',
            image: '/src/assets/images/lateral_raises_gym_1793122266376.jpg',
            cues: ['Lead with elbows', 'Pinkies slightly elevated at top', 'No torso swinging']
          },
          {
            order: 6,
            name: 'Tricep Extensions',
            prescription: '3 sets x 15-20 reps',
            targetMuscle: 'Triceps Brachii',
            equipment: 'Cable Machine or Dumbbells',
            image: '/src/assets/images/cable_pushdown_gym_1793122266151.jpg',
            cues: ['Lock elbows at sides', 'Complete elbow lockout on each repetition']
          },
          {
            order: 7,
            name: 'Core work',
            prescription: '2-3 sets',
            targetMuscle: 'Rectus Abdominis & Obliques',
            equipment: 'Mat or Bar',
            image: '/src/assets/images/plank_core_gym_1793122222927.jpg',
            cues: ['Choose Planks or Hanging Leg Raises', 'High intensity abdominal contraction']
          }
        ]
      },
      {
        dayId: 'ppl-tue',
        dayTitle: 'Tuesday (PULL)',
        focus: 'Back Width, Thickness, Traps, Biceps & Core',
        frequency: 'Tuesday',
        exercises: [
          {
            order: 1,
            name: 'Pull Ups or Chin Ups',
            prescription: '3 sets x max reps (full range of motion)',
            targetMuscle: 'Latissimus Dorsi & Biceps',
            equipment: 'Pull-Up Bar',
            image: '/src/assets/images/pullups_back_gym_1793122191386.jpg',
            cues: ['Full dead hang stretch at bottom', 'Chin clear over bar at apex']
          },
          {
            order: 2,
            name: 'Bent Over Rows',
            prescription: '3 sets x 6-12 reps',
            targetMuscle: 'Mid-Back & Rhomboids',
            equipment: 'Barbell',
            image: '/src/assets/images/barbell_row_gym_1793122222307.jpg',
            cues: ['Flat back hinge', 'Pull bar to lower stomach']
          },
          {
            order: 3,
            name: 'T-Bar Rows',
            prescription: '3 sets x 8-15 reps',
            targetMuscle: 'Middle & Lower Trapezius',
            equipment: 'T-Bar Machine or Landmine Bar',
            image: '/src/assets/images/barbell_row_gym_1793122222307.jpg',
            cues: ['Close grip handle', 'Squeeze shoulder blades together hard']
          },
          {
            order: 4,
            name: 'Rear Delt Flys',
            prescription: '3 sets x 12-20 reps',
            targetMuscle: 'Posterior Deltoids & Infraspinatus',
            equipment: 'Dumbbells or Cable',
            image: '/src/assets/images/face_pulls_cable_1793122311171.jpg',
            cues: ['Hinge forward', 'Raise arms out to sides like wings']
          },
          {
            order: 5,
            name: 'Shrugs',
            prescription: '3 sets x 12-20 reps',
            targetMuscle: 'Upper Trapezius',
            equipment: 'Barbell or Heavy Dumbbells',
            image: '/src/assets/images/face_pulls_cable_1793122311171.jpg',
            cues: ['Elevate shoulders straight up to ears', 'Hold 1-second pause at top']
          },
          {
            order: 6,
            name: 'Bicep Curls',
            prescription: '3 sets x 15-20 reps',
            targetMuscle: 'Biceps Brachii',
            equipment: 'Dumbbells or EZ-Bar',
            image: '/src/assets/images/bicep_curl_gym_1793122266936.jpg',
            cues: ['Supinate wrists at top', 'Do not sway backwards']
          },
          {
            order: 7,
            name: 'Core work',
            prescription: '2-3 sets',
            targetMuscle: 'Abdominals & Core',
            equipment: 'Mat',
            image: '/src/assets/images/hanging_leg_raises_1793122310618.jpg',
            cues: ['Hanging Knee/Leg Raises or Ab Rollout']
          }
        ]
      },
      {
        dayId: 'ppl-wed',
        dayTitle: 'Wednesday (LEGS)',
        focus: 'Quad Dominance, Posterior Chain, Glutes & Calves',
        frequency: 'Wednesday',
        exercises: [
          {
            order: 1,
            name: 'Back Squats',
            prescription: '3 sets x 5-10 reps',
            targetMuscle: 'Quadriceps & Gluteus Maximus',
            equipment: 'Barbell & Power Rack',
            image: '/src/assets/images/barbell_squat_gym_1793122189094.jpg',
            cues: ['Solid high bar shelf on traps', 'Hit parallel depth or deeper with knee tracking']
          },
          {
            order: 2,
            name: 'Deadlifts',
            prescription: '3 sets x 5-10 reps',
            targetMuscle: 'Hamstrings, Glutes & Spinal Erectors',
            equipment: 'Barbell & Olympic Plates',
            image: '/src/assets/images/deadlift_pull_gym_1793122191459.jpg',
            cues: ['Pull slack out of bar', 'Push the floor away explosively']
          },
          {
            order: 3,
            name: 'Split Squats',
            prescription: '3 sets x 8-12 reps each side',
            targetMuscle: 'Unilateral Quads & Glute Medius',
            equipment: 'Dumbbells & Bench',
            image: '/src/assets/images/split_squats_gym_1793122222690.jpg',
            cues: ['Back foot elevated', 'Knee drops straight down toward floor']
          },
          {
            order: 4,
            name: 'Hip Thrusts',
            prescription: '3 sets x 8-15 reps',
            targetMuscle: 'Gluteus Maximus Lockout',
            equipment: 'Barbell & Bench',
            image: '/src/assets/images/hip_thrust_gym_1793122266305.jpg',
            cues: ['Full extension at top with posterior pelvic tilt']
          },
          {
            order: 5,
            name: 'Calf raises',
            prescription: '3 sets x 12-20 reps',
            targetMuscle: 'Gastrocnemius & Soleus',
            equipment: 'Standing Calf Machine or Dumbbell on Block',
            image: '/src/assets/images/split_squats_gym_1793122222690.jpg',
            cues: ['Deep heel drop stretch at bottom', '2-second peak flex on toes']
          },
          {
            order: 6,
            name: 'Core work',
            prescription: '2-3 sets',
            targetMuscle: 'Abdominals & Core Stability',
            equipment: 'Mat',
            image: '/src/assets/images/plank_core_gym_1793122222927.jpg',
            cues: ['Weighted Planks or Cable Woodchoppers']
          }
        ]
      },
      {
        dayId: 'ppl-thu',
        dayTitle: 'Thursday (PUSH)',
        focus: 'Shoulder Hypertrophy, Incline Pectorals & Triceps',
        frequency: 'Thursday',
        exercises: [
          {
            order: 1,
            name: 'Standing Overhead Barbell Press',
            prescription: '4 sets x 6-10 reps',
            targetMuscle: 'Anterior Deltoids & Kinetic Chain',
            equipment: 'Barbell',
            image: '/src/assets/images/overhead_press_gym_1793122190592.jpg',
            cues: ['Glutes locked', 'Drive bar overhead in straight path']
          },
          {
            order: 2,
            name: 'DB Incline Bench',
            prescription: '3 sets x 8-15 reps',
            targetMuscle: 'Upper Chest Clavicular Head',
            equipment: 'Incline Bench & Dumbbells',
            image: '/src/assets/images/dumbbell_press_gym_1793122221039.jpg',
            cues: ['Control descent', 'Feel stretch across upper pecs']
          },
          {
            order: 3,
            name: 'Upright Rows',
            prescription: '3 sets x 8-15 reps',
            targetMuscle: 'Lateral Deltoids & Traps',
            equipment: 'Barbell or Cable',
            image: '/src/assets/images/lateral_raises_gym_1793122266376.jpg',
            cues: ['Wide grip', 'Pull elbows high up to shoulder height, not chin']
          },
          {
            order: 4,
            name: 'DB Front Raises',
            prescription: '3 sets x 8-15 reps',
            targetMuscle: 'Front Deltoids',
            equipment: 'Dumbbells',
            image: '/src/assets/images/lateral_raises_gym_1793122266376.jpg',
            cues: ['Raise arms to eye level', 'Lower with control']
          },
          {
            order: 5,
            name: 'Push Ups',
            prescription: '3 sets x 20+ reps',
            targetMuscle: 'Chest & Core Fatigue Resistance',
            equipment: 'Bodyweight',
            image: '/src/assets/images/pushups_chest_gym_1793122264798.jpg',
            cues: ['Rhythmic continuous reps with chest touching ground']
          },
          {
            order: 6,
            name: 'Tricep Pressdown',
            prescription: '3 sets x 10-15 reps',
            targetMuscle: 'Triceps Lateral & Medial Heads',
            equipment: 'Cable Pulley & Rope',
            image: '/src/assets/images/cable_pushdown_gym_1793122266151.jpg',
            cues: ['Flare rope at bottom', 'Elbows pinned to sides']
          }
        ]
      },
      {
        dayId: 'ppl-fri',
        dayTitle: 'Friday (PULL)',
        focus: 'Lat Width, Heavy Rows, Rear Delts & Arms',
        frequency: 'Friday',
        exercises: [
          {
            order: 1,
            name: 'Pull Ups',
            prescription: '4 sets x max reps (or weighted pull ups for 6-10 reps)',
            targetMuscle: 'Latissimus Dorsi',
            equipment: 'Pull-Up Bar (Optional Weight Belt)',
            image: '/src/assets/images/pullups_back_gym_1793122191386.jpg',
            cues: ['Dead hang stretch', 'Pull sternum toward bar']
          },
          {
            order: 2,
            name: 'Neutral Grip Pull Ups',
            prescription: '3 sets x max reps',
            targetMuscle: 'Lats & Brachialis',
            equipment: 'Parallel Grip Pull-Up Bar',
            image: '/src/assets/images/pullups_back_gym_1793122191386.jpg',
            cues: ['Palms facing each other', 'Gentle on shoulder joints']
          },
          {
            order: 3,
            name: 'Seated Wide Grip Rows',
            prescription: '3 sets x 10-15 reps',
            targetMuscle: 'Upper Back & Rear Delts',
            equipment: 'Cable Row Machine with Lat Bar',
            image: '/src/assets/images/barbell_row_gym_1793122222307.jpg',
            cues: ['Overhand wide grip', 'Pull to upper abdomen/lower chest']
          },
          {
            order: 4,
            name: 'Seated Close Grip Rows',
            prescription: '3 sets x 12-20 reps',
            targetMuscle: 'Lower Lat Fibers',
            equipment: 'Cable Row Machine with V-Grip',
            image: '/src/assets/images/barbell_row_gym_1793122222307.jpg',
            cues: ['Tuck elbows tight against ribcage']
          },
          {
            order: 5,
            name: 'Face Pulls',
            prescription: '3 sets x 15-20 reps',
            targetMuscle: 'Posterior Deltoids & Rotator Cuff',
            equipment: 'Cable Machine & Rope Attachment',
            image: '/src/assets/images/face_pulls_cable_1793122311171.jpg',
            cues: ['Pull rope toward eyes/forehead', 'Rotate hands externally at finish']
          },
          {
            order: 6,
            name: 'Hammer Curls',
            prescription: '3 sets x 15-20 reps',
            targetMuscle: 'Brachialis & Forearm Brachioradialis',
            equipment: 'Dumbbells',
            image: '/src/assets/images/bicep_curl_gym_1793122266936.jpg',
            cues: ['Neutral grip (palms facing inward)', 'Builds arm thickness']
          }
        ]
      },
      {
        dayId: 'ppl-sat',
        dayTitle: 'Saturday (LEGS)',
        focus: 'Heavy Deadlifts, Glute Hyperextension & Quad Burnout',
        frequency: 'Saturday',
        exercises: [
          {
            order: 1,
            name: 'Deadlifts',
            prescription: '4 sets x 5-8 reps',
            targetMuscle: 'Posterior Chain & Traps',
            equipment: 'Barbell & Plates',
            image: '/src/assets/images/deadlift_pull_gym_1793122191459.jpg',
            cues: ['Heavy working sets', 'Reset breath between reps', 'No touch-and-go bouncing']
          },
          {
            order: 2,
            name: 'Hip Thrusts',
            prescription: '3 sets x 8-15 reps',
            targetMuscle: 'Glutes & Hamstrings',
            equipment: 'Barbell & Bench',
            image: '/src/assets/images/hip_thrust_gym_1793122266305.jpg',
            cues: ['Drive forcefully through heels', 'Hold 1-second contraction at top']
          },
          {
            order: 3,
            name: 'Leg Press or Lunges',
            prescription: '3 sets x 10-20 reps each side',
            targetMuscle: 'Quads & Glutes',
            equipment: '45° Leg Press Machine or Walking Dumbbells',
            image: '/src/assets/images/leg_press_extensions_1793122310566.jpg',
            cues: ['Do not lock knees completely at top of leg press']
          },
          {
            order: 4,
            name: 'Leg Extensions',
            prescription: '3 sets x 10-20 reps',
            targetMuscle: 'Quadriceps Rectus Femoris Isolation',
            equipment: 'Seated Leg Extension Machine',
            image: '/src/assets/images/leg_press_extensions_1793122310566.jpg',
            cues: ['Point toes slightly up', 'Hold peak quad contraction for 1 second']
          },
          {
            order: 5,
            name: 'Seated Calf Raises',
            prescription: '3 sets x 10-20 reps',
            targetMuscle: 'Soleus Calf Muscle',
            equipment: 'Seated Calf Machine',
            image: '/src/assets/images/split_squats_gym_1793122222690.jpg',
            cues: ['Slow 3-second descent into deep stretch']
          },
          {
            order: 6,
            name: 'Core Work',
            prescription: '3 sets',
            targetMuscle: 'Abs & Stabilizers',
            equipment: 'Mat',
            image: '/src/assets/images/plank_core_gym_1793122222927.jpg',
            cues: ['Finish strong with Hollow Body Holds or Weighted Planks']
          }
        ]
      },
      {
        dayId: 'ppl-sun',
        dayTitle: 'Sunday (REST)',
        focus: 'Active Rest, Mobility, Hydration & Tissue Recovery',
        frequency: 'Sunday',
        isRest: true,
        exercises: []
      }
    ]
  }
];
