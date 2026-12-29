export type MuscleGroupId =
  | 'neck'
  | 'traps'
  | 'front-delts'
  | 'side-delts'
  | 'rear-delts'
  | 'chest'
  | 'lats'
  | 'mid-back'
  | 'lower-back'
  | 'biceps'
  | 'triceps'
  | 'forearms'
  | 'abs'
  | 'obliques'
  | 'hip-flexors'
  | 'glutes'
  | 'quads'
  | 'adductors'
  | 'hamstrings'
  | 'calves';

export type AnimationType =
  | 'bench-press'
  | 'incline-press'
  | 'chest-fly'
  | 'pushup'
  | 'dips'
  | 'overhead-press'
  | 'lateral-raise'
  | 'front-raise'
  | 'rear-delt-fly'
  | 'face-pull'
  | 'shrug'
  | 'upright-row'
  | 'pullup'
  | 'lat-pulldown'
  | 'barbell-row'
  | 'seated-row'
  | 'deadlift'
  | 'back-extension'
  | 'bicep-curl'
  | 'hammer-curl'
  | 'tricep-pushdown'
  | 'overhead-tricep'
  | 'wrist-curl'
  | 'plank'
  | 'hanging-leg-raise'
  | 'crunch'
  | 'russian-twist'
  | 'side-plank'
  | 'neck-flexion'
  | 'squat'
  | 'split-squat'
  | 'leg-press'
  | 'leg-extension'
  | 'romanian-deadlift'
  | 'leg-curl'
  | 'hip-thrust'
  | 'hip-abduction'
  | 'adductor-squeeze'
  | 'calf-raise'
  | 'seated-calf-raise'
  | 'mountain-climber';

export interface AnimatedWorkout {
  id: string;
  name: string;
  animationType: AnimationType;
  prescription: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  equipment: string;
  targetHead: string;
  secondaryMuscles: string[];
  breathingCue: string;
  steps: string[];
  commonMistake: string;
  photo?: string;
}

export interface MuscleGroupData {
  id: MuscleGroupId;
  name: string;
  scientificName: string;
  region: 'Upper Body' | 'Core' | 'Lower Body';
  views: ('front' | 'back')[];
  functionSummary: string;
  recommendedFrequency: string;
  coachTip: string;
  workouts: AnimatedWorkout[];
}

export const MUSCLE_ANATOMY_DATA: MuscleGroupData[] = [
  // ===================== UPPER BODY (FRONT) =====================
  {
    id: 'chest',
    name: 'Chest',
    scientificName: 'Pectoralis Major & Minor',
    region: 'Upper Body',
    views: ['front'],
    functionSummary: 'Primary horizontal pushing muscle responsible for bringing the upper arm across the torso (adduction) and pressing load away from the body.',
    recommendedFrequency: '2× per week · 10–16 weekly sets',
    coachTip: 'Combine a flat compound press, a 30° incline press for upper chest fullness, and a stretched fly movement for complete fiber recruitment.',
    workouts: [
      {
        id: 'chest-1',
        name: 'Barbell Flat Bench Press',
        animationType: 'bench-press',
        prescription: '4 sets × 6–10 reps',
        difficulty: 'Intermediate',
        equipment: 'Barbell & Flat Bench',
        targetHead: 'Mid & Lower Sternal Pectorals',
        secondaryMuscles: ['Anterior Deltoids', 'Triceps'],
        breathingCue: 'Inhale and brace at top; exhale steadily driving past the mid-point.',
        steps: [
          'Retract and depress shoulder blades firmly into the bench pad with feet flat on the floor.',
          'Grip bar slightly wider than shoulder width and unrack directly over mid-chest.',
          'Lower under control to the lower sternum with elbows tucked around 45–60°.',
          'Drive powerfully up and slightly back toward the rack position to lockout.'
        ],
        commonMistake: 'Flaring elbows out to 90°, which overloads the anterior shoulder capsule.',
        photo: '/src/assets/images/bench_press_gym_1793122190517.jpg'
      },
      {
        id: 'chest-2',
        name: 'Incline Dumbbell Press (30°)',
        animationType: 'incline-press',
        prescription: '3 sets × 8–12 reps',
        difficulty: 'Beginner',
        equipment: 'Dumbbells & Incline Bench',
        targetHead: 'Upper Clavicular Pectorals',
        secondaryMuscles: ['Front Delts', 'Triceps'],
        breathingCue: 'Inhale lowering into the deep stretch; exhale pressing dumbbells up.',
        steps: [
          'Set bench to a modest 30° angle to bias the upper chest without excessive front delt takeover.',
          'Keep wrists stacked directly over elbows as you lower dumbbells to outer upper chest.',
          'Pause for 1 second at the stretched bottom position without bouncing.',
          'Press smoothly upward in a slight arc without clanging dumbbells at the top.'
        ],
        commonMistake: 'Setting bench too steep (45°+), turning it into a shoulder press.',
        photo: '/src/assets/images/dumbbell_press_gym_1793122221039.jpg'
      },
      {
        id: 'chest-3',
        name: 'Dumbbell Chest Fly',
        animationType: 'chest-fly',
        prescription: '3 sets × 10–15 reps',
        difficulty: 'Beginner',
        equipment: 'Dumbbells & Flat Bench',
        targetHead: 'Inner & Outer Pectoral Stretch',
        secondaryMuscles: ['Anterior Deltoids'],
        breathingCue: 'Deep inhale opening arms wide; exhale hugging dumbbells together.',
        steps: [
          'Hold dumbbells over chest with a slight, locked bend in both elbows.',
          'Open arms wide along an arc until you feel a controlled stretch across the pec fibers.',
          'Stop just below bench depth to protect the shoulder joint.',
          'Squeeze chest to arc the weights smoothly back together overhead.'
        ],
        commonMistake: 'Turning the fly into a press or dropping elbows too deep below the torso.',
        photo: '/src/assets/images/dumbbell_fly_gym_1793122309966.jpg'
      },
      {
        id: 'chest-4',
        name: 'Strict Push-Ups',
        animationType: 'pushup',
        prescription: '3 sets × 15–25 reps',
        difficulty: 'Beginner',
        equipment: 'Bodyweight',
        targetHead: 'Full Chest & Scapular Stability',
        secondaryMuscles: ['Core', 'Triceps', 'Serratus Anterior'],
        breathingCue: 'Inhale lowering chest to floor; exhale pressing back to high plank.',
        steps: [
          'Place hands slightly wider than shoulders with glutes and abs locked tight.',
          'Lower entire body as a rigid straight plank until chest brushes the floor.',
          'Maintain elbows at roughly 45° relative to your torso.',
          'Press through palms to full lockout while slightly protracting shoulder blades.'
        ],
        commonMistake: 'Letting hips sag downward or stopping halfway short of full depth.',
        photo: '/src/assets/images/pushups_chest_gym_1793122264798.jpg'
      }
    ]
  },
  {
    id: 'front-delts',
    name: 'Front Shoulders',
    scientificName: 'Anterior Deltoids',
    region: 'Upper Body',
    views: ['front'],
    functionSummary: 'Raises the arm forward (shoulder flexion) and assists heavily in overhead and incline pressing movements.',
    recommendedFrequency: '1–2× per week · 6–12 direct sets',
    coachTip: 'Keep your ribcage stacked over your pelvis during vertical pressing so your lower back never arches.',
    workouts: [
      {
        id: 'fdelt-1',
        name: 'Standing Barbell Overhead Press',
        animationType: 'overhead-press',
        prescription: '4 sets × 6–10 reps',
        difficulty: 'Intermediate',
        equipment: 'Barbell & Rack',
        targetHead: 'Anterior Deltoid & Pressing Power',
        secondaryMuscles: ['Triceps', 'Upper Traps', 'Core'],
        breathingCue: 'Deep belly brace before press; exhale smoothly locking out overhead.',
        steps: [
          'Set bar across front shoulders with forearms vertical and grip just outside shoulder width.',
          'Squeeze glutes and quads hard to create a rigid pillar.',
          'Tuck chin slightly back as bar drives straight upward past your face.',
          'Push head gently through once the bar clears to finish stacked directly over mid-foot.'
        ],
        commonMistake: 'Leaning backward and arching the lumbar spine to press heavier load.',
        photo: '/src/assets/images/overhead_press_gym_1793122190592.jpg'
      },
      {
        id: 'fdelt-2',
        name: 'Seated Dumbbell Shoulder Press',
        animationType: 'incline-press',
        prescription: '3 sets × 10–12 reps',
        difficulty: 'Beginner',
        equipment: 'Dumbbells & Bench',
        targetHead: 'Anterior & Lateral Deltoids',
        secondaryMuscles: ['Triceps', 'Upper Chest'],
        breathingCue: 'Inhale descending to ear/chin level; exhale driving upward.',
        steps: [
          'Sit upright with back supported on a 75–85° bench and feet firmly anchored.',
          'Press dumbbells upward slightly forward of the body plane (scapular plane).',
          'Lower slowly over 2–3 seconds until upper arms dip slightly below parallel.',
          'Repeat rhythmically with zero torso bounce.'
        ],
        commonMistake: 'Flaring elbows straight sideways in line with ears instead of 30° forward.',
        photo: '/src/assets/images/dumbbell_press_gym_1793122221039.jpg'
      },
      {
        id: 'fdelt-3',
        name: 'Dumbbell Front Raises',
        animationType: 'front-raise',
        prescription: '3 sets × 10–15 reps',
        difficulty: 'Beginner',
        equipment: 'Dumbbells',
        targetHead: 'Anterior Deltoid Isolation',
        secondaryMuscles: ['Upper Chest'],
        breathingCue: 'Exhale raising to shoulder height; inhale controlling the descent.',
        steps: [
          'Stand tall holding dumbbells in front of thighs with a soft elbow bend.',
          'Raise arms straight forward until parallel with the floor (eye/shoulder level).',
          'Hold a clean half-second contraction at the top.',
          'Lower over 2 full seconds fighting gravity without swinging hips.'
        ],
        commonMistake: 'Using momentum from the lower back or swinging above head height.'
      }
    ]
  },
  {
    id: 'side-delts',
    name: 'Side Shoulders',
    scientificName: 'Lateral Deltoids',
    region: 'Upper Body',
    views: ['front', 'back'],
    functionSummary: 'Abducts the arm straight out to the side, creating broad, capped shoulder width and V-taper proportions.',
    recommendedFrequency: '2–3× per week · 10–18 weekly sets',
    coachTip: 'Side delts recover rapidly and respond best to strict high-rep tension with moderate weights.',
    workouts: [
      {
        id: 'sdelt-1',
        name: 'Standing Dumbbell Lateral Raise',
        animationType: 'lateral-raise',
        prescription: '4 sets × 12–18 reps',
        difficulty: 'Beginner',
        equipment: 'Dumbbells',
        targetHead: 'Lateral Deltoid Width',
        secondaryMuscles: ['Upper Traps'],
        breathingCue: 'Exhale lifting elbows out wide; inhale lowering steadily.',
        steps: [
          'Stand with slight forward lean and dumbbells resting lightly at your sides.',
          'Sweep arms out ~20–30° forward of your torso plane, leading with elbows.',
          'Stop at shoulder height with thumbs neutral or slightly lower than pinkies.',
          'Lower under strict 2-second control without crashing dumbbells onto thighs.'
        ],
        commonMistake: 'Shrugging traps upward and using hip English to heave heavy dumbbells.',
        photo: '/src/assets/images/lateral_raises_gym_1793122266376.jpg'
      },
      {
        id: 'sdelt-2',
        name: 'Wide-Grip Upright Row',
        animationType: 'upright-row',
        prescription: '3 sets × 10–15 reps',
        difficulty: 'Intermediate',
        equipment: 'Barbell or EZ-Bar',
        targetHead: 'Lateral Deltoids & Traps',
        secondaryMuscles: ['Biceps', 'Upper Traps'],
        breathingCue: 'Exhale pulling elbows high; inhale lowering down the torso.',
        steps: [
          'Grip bar slightly wider than shoulder width to reduce shoulder impingement.',
          'Pull elbows straight out and up until upper arms reach shoulder height.',
          'Keep bar gliding close to your torso.',
          'Pause at upper chest height before descending smoothly.'
        ],
        commonMistake: 'Using a very narrow grip and pulling above collarbone height.'
      },
      {
        id: 'sdelt-3',
        name: 'Standing Barbell Overhead Press',
        animationType: 'overhead-press',
        prescription: '3 sets × 6–10 reps',
        difficulty: 'Intermediate',
        equipment: 'Barbell',
        targetHead: 'Overall Deltoid Mass',
        secondaryMuscles: ['Front Delts', 'Triceps'],
        breathingCue: 'Inhale and brace tightly; exhale through lockout.',
        steps: [
          'Press smoothly vertically keeping shoulders packed.',
          'Drive elbows slightly forward under the bar at the bottom position.',
          'Achieve full vertical alignment at the top of each repetition.'
        ],
        commonMistake: 'Allowing the bar to drift forward away from your center of mass.',
        photo: '/src/assets/images/overhead_press_gym_1793122190592.jpg'
      }
    ]
  },
  {
    id: 'biceps',
    name: 'Biceps',
    scientificName: 'Biceps Brachii & Brachialis',
    region: 'Upper Body',
    views: ['front'],
    functionSummary: 'Flexes the elbow joint and supinates the forearm (rotating palms upward), creating arm peak and thickness.',
    recommendedFrequency: '2× per week · 8–14 weekly sets',
    coachTip: 'Pin elbows firmly beside your ribs and fully straighten your arm at the bottom of every single rep.',
    workouts: [
      {
        id: 'bic-1',
        name: 'Standing Dumbbell Bicep Curl',
        animationType: 'bicep-curl',
        prescription: '3 sets × 10–15 reps',
        difficulty: 'Beginner',
        equipment: 'Dumbbells',
        targetHead: 'Biceps Long & Short Heads',
        secondaryMuscles: ['Brachialis', 'Forearms'],
        breathingCue: 'Exhale curling upward and supinating; inhale on the 3s descent.',
        steps: [
          'Stand tall with dumbbells at arms length, shoulders relaxed back.',
          'Curl weights upward while turning palms up toward your shoulders.',
          'Hold a deliberate 1-second peak squeeze at the top.',
          'Lower slowly until elbows are fully extended before the next rep.'
        ],
        commonMistake: 'Swinging shoulders and lower back forward to throw the weights up.',
        photo: '/src/assets/images/bicep_curl_gym_1793122266936.jpg'
      },
      {
        id: 'bic-2',
        name: 'Neutral-Grip Hammer Curl',
        animationType: 'hammer-curl',
        prescription: '3 sets × 12–15 reps',
        difficulty: 'Beginner',
        equipment: 'Dumbbells',
        targetHead: 'Brachialis & Arm Thickness',
        secondaryMuscles: ['Brachioradialis (Forearms)'],
        breathingCue: 'Exhale lifting thumbs toward shoulders; inhale lowering with control.',
        steps: [
          'Grip dumbbells with palms facing inward toward your torso throughout.',
          'Keep upper arms locked beside your ribcage.',
          'Curl smoothly until forearms press firmly against biceps.',
          'Lower completely to full extension without swaying.'
        ],
        commonMistake: 'Cutting the bottom stretch short or letting elbows drift forward.'
      },
      {
        id: 'bic-3',
        name: 'Supinated Chin-Ups',
        animationType: 'pullup',
        prescription: '3 sets × max reps',
        difficulty: 'Intermediate',
        equipment: 'Pull-Up Bar',
        targetHead: 'Compound Biceps & Lats',
        secondaryMuscles: ['Latissimus Dorsi', 'Core'],
        breathingCue: 'Exhale pulling chin above bar; inhale descending smoothly.',
        steps: [
          'Grab the pull-up bar with palms facing toward you, shoulder width apart.',
          'Pull elbows down toward your front pockets until chin clears the bar.',
          'Lower all the way down to a controlled dead-hang stretch.'
        ],
        commonMistake: 'Doing half reps without unlocking elbows at the bottom.',
        photo: '/src/assets/images/pullups_back_gym_1793122191386.jpg'
      }
    ]
  },
  {
    id: 'forearms',
    name: 'Forearms',
    scientificName: 'Brachioradialis & Wrist Flexors/Extensors',
    region: 'Upper Body',
    views: ['front', 'back'],
    functionSummary: 'Controls grip strength, wrist stabilization, and elbow flexion — essential for deadlifts, rows, and pull-ups.',
    recommendedFrequency: '2× per week · 6–10 direct sets',
    coachTip: 'Heavy strap-free pulling builds thick forearms naturally; add wrist curls to finish them off.',
    workouts: [
      {
        id: 'fa-1',
        name: 'Dumbbell Wrist Curls',
        animationType: 'wrist-curl',
        prescription: '3 sets × 15–20 reps',
        difficulty: 'Beginner',
        equipment: 'Dumbbells & Bench',
        targetHead: 'Wrist Flexors (Inner Forearm)',
        secondaryMuscles: ['Grip Stabilizers'],
        breathingCue: 'Exhale curling wrists up; inhale letting weight roll to fingertips.',
        steps: [
          'Rest forearms flat across a bench or thighs with wrists extending just past the edge.',
          'Let dumbbells gently roll down into your fingers for a full stretch.',
          'Curl fingers closed and flex wrists firmly upward.',
          'Squeeze for 1 second at the top before repeating slowly.'
        ],
        commonMistake: 'Using weights too heavy that shorten the wrist range of motion.'
      },
      {
        id: 'fa-2',
        name: 'Hammer Curls (Brachioradialis)',
        animationType: 'hammer-curl',
        prescription: '3 sets × 12–15 reps',
        difficulty: 'Beginner',
        equipment: 'Dumbbells',
        targetHead: 'Brachioradialis (Outer Forearm)',
        secondaryMuscles: ['Biceps', 'Brachialis'],
        breathingCue: 'Exhale lifting smoothly; inhale descending.',
        steps: [
          'Hold dumbbells tightly with neutral thumbs-up grip.',
          'Keep wrists rigid and neutral — do not bend backwards.',
          'Control every inch of the eccentric lowering phase.'
        ],
        commonMistake: 'Bending wrists limp during heavy curling reps.'
      },
      {
        id: 'fa-3',
        name: 'Dead-Hang / Strict Pull-Ups',
        animationType: 'pullup',
        prescription: '3 sets × max reps / 30–45s hold',
        difficulty: 'Beginner',
        equipment: 'Pull-Up Bar',
        targetHead: 'Crush Grip & Forearm Endurance',
        secondaryMuscles: ['Lats', 'Upper Back'],
        breathingCue: 'Maintain steady diaphragmatic breaths while gripping tightly.',
        steps: [
          'Grip bar firmly wrapping thumbs completely around.',
          'Keep shoulders active and body still without swinging.',
          'Perform full reps or hold hang until grip fatigues cleanly.'
        ],
        commonMistake: 'Relaxing shoulder sockets completely into passive sagging.'
      }
    ]
  },
  {
    id: 'neck',
    name: 'Neck',
    scientificName: 'Sternocleidomastoid & Splenius',
    region: 'Upper Body',
    views: ['front', 'back'],
    functionSummary: 'Stabilizes the cervical spine, improves posture, and absorbs impact in athletic and combat sports.',
    recommendedFrequency: '2× per week · 4–6 light controlled sets',
    coachTip: 'Always train neck with light load, slow tempo, and high reps — never jerk or bounce your head.',
    workouts: [
      {
        id: 'neck-1',
        name: 'Controlled Neck Flexion & Chin Tucks',
        animationType: 'neck-flexion',
        prescription: '3 sets × 15–20 reps',
        difficulty: 'Beginner',
        equipment: 'Bodyweight or Light Plate',
        targetHead: 'Front Neck Flexors & Posture',
        secondaryMuscles: ['Upper Cervical Stabilizers'],
        breathingCue: 'Slow exhale tucking chin to chest; inhale returning to neutral.',
        steps: [
          'Lie flat on a bench with head gently suspended past the edge.',
          'Tuck chin slowly toward your collarbone until front neck muscles engage.',
          'Pause 1 second at peak contraction with zero head jerking.',
          'Return under strict control to neutral alignment.'
        ],
        commonMistake: 'Dropping the head back past safe cervical extension or going too heavy.'
      },
      {
        id: 'neck-2',
        name: 'Barbell Overhead Shrugs',
        animationType: 'shrug',
        prescription: '3 sets × 12–15 reps',
        difficulty: 'Beginner',
        equipment: 'Dumbbells or Barbell',
        targetHead: 'Neck Base & Upper Trapezius',
        secondaryMuscles: ['Levator Scapulae', 'Grip'],
        breathingCue: 'Exhale elevating shoulders; inhale lowering slowly.',
        steps: [
          'Stand tall with neutral gaze straight ahead.',
          'Elevate shoulders straight up toward ears without jutting head forward.',
          'Hold top contraction 1–2 seconds to strengthen neck support pillars.'
        ],
        commonMistake: 'Rolling shoulders forward in circles instead of vertical elevation.'
      }
    ]
  },
  {
    id: 'traps',
    name: 'Traps',
    scientificName: 'Trapezius (Upper, Middle & Lower)',
    region: 'Upper Body',
    views: ['front', 'back'],
    functionSummary: 'Elevates, retracts, and depresses the shoulder blades, giving upper-back thickness and neck stability.',
    recommendedFrequency: '2× per week · 8–12 sets',
    coachTip: 'Pause for a full second at the top of every shrug instead of rushing bouncy half-reps.',
    workouts: [
      {
        id: 'trap-1',
        name: 'Barbell / Dumbbell Shrugs',
        animationType: 'shrug',
        prescription: '4 sets × 12–15 reps',
        difficulty: 'Beginner',
        equipment: 'Dumbbells or Barbell',
        targetHead: 'Upper Trapezius Peak',
        secondaryMuscles: ['Forearms', 'Levator Scapulae'],
        breathingCue: 'Exhale elevating straight up; inhale lowering into stretch.',
        steps: [
          'Stand upright with arms straight beside thighs holding heavy load.',
          'Drive shoulders straight up toward your ears without bending elbows.',
          'Pause 1 full second squeezing the traps tight.',
          'Lower slowly until you feel a deep downward stretch.'
        ],
        commonMistake: 'Rolling shoulders in circles — traps only respond to straight elevation/retraction.'
      },
      {
        id: 'trap-2',
        name: 'Wide-Grip Upright Row',
        animationType: 'upright-row',
        prescription: '3 sets × 10–15 reps',
        difficulty: 'Intermediate',
        equipment: 'Barbell',
        targetHead: 'Upper Traps & Lateral Delts',
        secondaryMuscles: ['Side Delts', 'Biceps'],
        breathingCue: 'Exhale driving elbows upward; inhale lowering down.',
        steps: [
          'Grip bar shoulder width or slightly wider.',
          'Pull elbows high and out until bar reaches upper sternum.',
          'Control descent steadily back to thighs.'
        ],
        commonMistake: 'Pulling elbows too tightly inward, aggravating shoulder tendons.'
      },
      {
        id: 'trap-3',
        name: 'Conventional Barbell Deadlift',
        animationType: 'deadlift',
        prescription: '3 sets × 5–8 reps',
        difficulty: 'Intermediate',
        equipment: 'Barbell & Plates',
        targetHead: 'Isometric Full Trap Load',
        secondaryMuscles: ['Glutes', 'Hamstrings', 'Lower Back'],
        breathingCue: 'Inhale and brace before pulling off floor; exhale at lockout.',
        steps: [
          'Keep shoulders pulled down and back ("packed lats") throughout the pull.',
          'Drive feet straight down to lift the bar smoothly along the shins.',
          'Stand tall and proud at lockout with shoulders squared.'
        ],
        commonMistake: 'Shrugging up forcefully at the top or rounding the upper back under slack.',
        photo: '/src/assets/images/deadlift_pull_gym_1793122191459.jpg'
      }
    ]
  },

  // ===================== UPPER BODY (BACK) =====================
  {
    id: 'rear-delts',
    name: 'Rear Shoulders',
    scientificName: 'Posterior Deltoids',
    region: 'Upper Body',
    views: ['back'],
    functionSummary: 'Pulls the upper arm backward (horizontal abduction) and externally rotates the shoulder for 3D shoulder balance and posture.',
    recommendedFrequency: '2–3× per week · 8–14 weekly sets',
    coachTip: 'Prioritize rear delts on every pull day to fix rounded desk posture and keep pressing joints healthy.',
    workouts: [
      {
        id: 'rdelt-1',
        name: 'Cable Rope Face Pulls',
        animationType: 'face-pull',
        prescription: '4 sets × 15–20 reps',
        difficulty: 'Beginner',
        equipment: 'Cable Machine & Rope',
        targetHead: 'Posterior Delts & Rotator Cuff',
        secondaryMuscles: ['Mid Traps', 'Rhomboids'],
        breathingCue: 'Exhale pulling rope beside forehead; inhale extending back.',
        steps: [
          'Set cable pulley at upper chest/face height with a long rope attachment.',
          'Pull rope handles straight toward your forehead while splitting elbows wide.',
          'Rotate thumbs backward at the finish to hit external rotators.',
          'Hold 1 second squeeze, then return slowly.'
        ],
        commonMistake: 'Pulling too low toward the chest or letting elbows drop below shoulders.',
        photo: '/src/assets/images/face_pulls_cable_1793122311171.jpg'
      },
      {
        id: 'rdelt-2',
        name: 'Bent-Over Rear Delt Flys',
        animationType: 'rear-delt-fly',
        prescription: '3 sets × 12–20 reps',
        difficulty: 'Beginner',
        equipment: 'Dumbbells',
        targetHead: 'Posterior Deltoid Isolation',
        secondaryMuscles: ['Mid Back'],
        breathingCue: 'Exhale sweeping arms out wide; inhale returning under control.',
        steps: [
          'Hinge forward at hips until torso is nearly parallel with floor, spine flat.',
          'Let light dumbbells hang under shoulders with slight elbow bend.',
          'Raise arms out wide to sides squeezing the backs of your shoulders.',
          'Lower gently without letting weights swing together at bottom.'
        ],
        commonMistake: 'Using heavy momentum and pinching traps instead of rear delts.'
      }
    ]
  },
  {
    id: 'lats',
    name: 'Lats',
    scientificName: 'Latissimus Dorsi',
    region: 'Upper Body',
    views: ['back'],
    functionSummary: 'The broadest muscle of the back — drives vertical pulling and creates a strong athletic V-taper torso.',
    recommendedFrequency: '2× per week · 10–16 weekly sets',
    coachTip: 'Think about driving your elbows down toward your hips — not pulling with your biceps.',
    workouts: [
      {
        id: 'lat-1',
        name: 'Strict Pull-Ups',
        animationType: 'pullup',
        prescription: '4 sets × max reps',
        difficulty: 'Intermediate',
        equipment: 'Pull-Up Bar',
        targetHead: 'Full Lat Width & Strength',
        secondaryMuscles: ['Biceps', 'Mid Back', 'Core'],
        breathingCue: 'Exhale driving chest up to bar; inhale descending to full stretch.',
        steps: [
          'Grab bar slightly wider than shoulder width with an overhand full grip.',
          'Depress shoulder blades first, then drive elbows down toward your back pockets.',
          'Pull until chin clearly passes above bar level.',
          'Lower under strict 2–3 second control all the way to dead hang.'
        ],
        commonMistake: 'Kipping legs for momentum or cutting the bottom stretch short.',
        photo: '/src/assets/images/pullups_back_gym_1793122191386.jpg'
      },
      {
        id: 'lat-2',
        name: 'Wide-Grip Lat Pulldown',
        animationType: 'lat-pulldown',
        prescription: '3 sets × 10–12 reps',
        difficulty: 'Beginner',
        equipment: 'Cable Pulldown Machine',
        targetHead: 'Upper & Outer Lats',
        secondaryMuscles: ['Biceps', 'Teres Major'],
        breathingCue: 'Exhale pulling bar smoothly to upper chest; inhale stretching upward.',
        steps: [
          'Lock knees snugly under thigh pad and lean back slightly (~10–15°).',
          'Pull bar down smoothly toward your upper collarbone leading with elbows.',
          'Squeeze lats tightly for 1 second at bottom.',
          'Let bar travel fully upward allowing lats to stretch overhead.'
        ],
        commonMistake: 'Swinging torso backward parallel to the floor to yank the stack.'
      },
      {
        id: 'lat-3',
        name: 'Seated Close-Grip Cable Row',
        animationType: 'seated-row',
        prescription: '3 sets × 12–15 reps',
        difficulty: 'Beginner',
        equipment: 'Cable Row & V-Grip',
        targetHead: 'Lower Lat Insertion',
        secondaryMuscles: ['Biceps', 'Rhomboids'],
        breathingCue: 'Exhale pulling handle to lower stomach; inhale reaching forward.',
        steps: [
          'Sit tall with knees slightly bent and chest proud.',
          'Keep elbows tucked tightly against ribs as you drive handle to lower abs.',
          'Pause and squeeze lats firmly before extending arms forward under control.'
        ],
        commonMistake: 'Rounding the lower back forward excessively on the stretch.'
      }
    ]
  },
  {
    id: 'mid-back',
    name: 'Mid Back',
    scientificName: 'Rhomboids & Middle Trapezius',
    region: 'Upper Body',
    views: ['back'],
    functionSummary: 'Retracts shoulder blades together toward the spine, creating thick back density and upright posture.',
    recommendedFrequency: '2× per week · 8–12 sets',
    coachTip: 'Keep every horizontal row crisp with a full shoulder-blade stretch forward and full squeeze back.',
    workouts: [
      {
        id: 'mb-1',
        name: 'Bent-Over Barbell Row',
        animationType: 'barbell-row',
        prescription: '4 sets × 6–10 reps',
        difficulty: 'Intermediate',
        equipment: 'Barbell',
        targetHead: 'Rhomboids & Overall Back Thickness',
        secondaryMuscles: ['Lats', 'Lower Back', 'Biceps'],
        breathingCue: 'Brace and inhale before pulling; exhale bringing bar to belly button.',
        steps: [
          'Hinge forward at roughly 45° with flat neutral back and soft knees.',
          'Row barbell tightly toward lower stomach pulling shoulder blades together.',
          'Pause briefly at torso contact.',
          'Lower under strict control keeping torso angle rock solid.'
        ],
        commonMistake: 'Standing almost straight up and turning the row into a shrug.',
        photo: '/src/assets/images/barbell_row_gym_1793122222307.jpg'
      },
      {
        id: 'mb-2',
        name: 'Seated Wide-Grip Row',
        animationType: 'seated-row',
        prescription: '3 sets × 10–15 reps',
        difficulty: 'Beginner',
        equipment: 'Cable Row Machine',
        targetHead: 'Middle Traps & Rhomboids',
        secondaryMuscles: ['Rear Delts', 'Lats'],
        breathingCue: 'Exhale drawing elbows wide behind torso; inhale stretching forward.',
        steps: [
          'Hold straight lat bar slightly wider than shoulders.',
          'Pull toward lower chest flaring elbows out around 45–60°.',
          'Focus on pinching shoulder blades around an imaginary pencil.'
        ],
        commonMistake: 'Shrugging shoulders up toward ears during the pull.'
      },
      {
        id: 'mb-3',
        name: 'Cable Rope Face Pulls',
        animationType: 'face-pull',
        prescription: '3 sets × 15–20 reps',
        difficulty: 'Beginner',
        equipment: 'Cable Machine & Rope',
        targetHead: 'Upper/Mid Back Balance',
        secondaryMuscles: ['Rear Delts', 'Rotator Cuff'],
        breathingCue: 'Exhale pulling to brow; inhale returning.',
        steps: [
          'Keep elbows elevated equal with shoulders.',
          'Squeeze mid-back hard at full external rotation.'
        ],
        commonMistake: 'Using too heavy a weight that causes torso lean.',
        photo: '/src/assets/images/face_pulls_cable_1793122311171.jpg'
      }
    ]
  },
  {
    id: 'lower-back',
    name: 'Lower Back',
    scientificName: 'Erector Spinae',
    region: 'Core',
    views: ['back'],
    functionSummary: 'Supports the entire spine, stabilizes heavy squats and deadlifts, and powers hip-to-torso extension.',
    recommendedFrequency: '1–2× per week · 4–8 quality sets',
    coachTip: 'Prioritize neutral spine bracing and slow control — never hyperextend past straight body alignment.',
    workouts: [
      {
        id: 'lb-1',
        name: 'Conventional Barbell Deadlift',
        animationType: 'deadlift',
        prescription: '4 sets × 5–8 reps',
        difficulty: 'Intermediate',
        equipment: 'Barbell & Plates',
        targetHead: 'Spinal Erectors & Full Posterior Chain',
        secondaryMuscles: ['Glutes', 'Hamstrings', 'Traps', 'Grip'],
        breathingCue: 'Deep 360° brace before lift; exhale upon reaching lockout.',
        steps: [
          'Stand with bar directly over mid-foot, about 1 inch from shins.',
          'Pack lats tight, flatten spine, and pull slack out of the bar.',
          'Push floor away with legs until bar clears knees, then drive hips through.',
          'Lower under controlled hinge keeping bar close to thighs and shins.'
        ],
        commonMistake: 'Rounding the lumbar spine off the floor or hyperextending backward at the top.',
        photo: '/src/assets/images/deadlift_pull_gym_1793122191459.jpg'
      },
      {
        id: 'lb-2',
        name: '45° Back Extension (Hyperextension)',
        animationType: 'back-extension',
        prescription: '3 sets × 12–15 reps',
        difficulty: 'Beginner',
        equipment: 'Hyperextension Bench',
        targetHead: 'Erector Spinae & Glutes',
        secondaryMuscles: ['Hamstrings'],
        breathingCue: 'Inhale lowering torso smoothly; exhale extending straight.',
        steps: [
          'Position pad just below hip bones so hips can hinge freely.',
          'Keep arms crossed over chest and lower smoothly until torso nears 90° angle.',
          'Extend back up using glutes and lower back until spine forms a straight line.',
          'Stop at neutral — do not arch backwards past straight.'
        ],
        commonMistake: 'Hyperextending high past neutral spine line at the apex.'
      },
      {
        id: 'lb-3',
        name: 'Romanian Deadlift (RDL)',
        animationType: 'romanian-deadlift',
        prescription: '3 sets × 8–12 reps',
        difficulty: 'Intermediate',
        equipment: 'Barbell or Dumbbells',
        targetHead: 'Isometric Lower Back & Hamstrings',
        secondaryMuscles: ['Glutes', 'Forearms'],
        breathingCue: 'Inhale pushing hips straight back; exhale returning tall.',
        steps: [
          'Maintain slight locked knee bend and rigid neutral spine.',
          'Hinge hips straight backward as bar slides down front of thighs.',
          'Drive hips smoothly forward once hamstrings feel a deep stretch.'
        ],
        commonMistake: 'Bending the lower back instead of hinging from the hip joint.'
      }
    ]
  },
  {
    id: 'triceps',
    name: 'Triceps',
    scientificName: 'Triceps Brachii (Long, Lateral & Medial)',
    region: 'Upper Body',
    views: ['back'],
    functionSummary: 'Extends the elbow joint and makes up roughly two-thirds of total upper-arm mass and pressing lockout strength.',
    recommendedFrequency: '2× per week · 8–14 weekly sets',
    coachTip: 'Include one pressdown for the lateral head and one overhead extension to stretch the long head.',
    workouts: [
      {
        id: 'tri-1',
        name: 'Cable Tricep Rope Pushdown',
        animationType: 'tricep-pushdown',
        prescription: '3 sets × 12–15 reps',
        difficulty: 'Beginner',
        equipment: 'Cable Pulley & Rope',
        targetHead: 'Lateral & Medial Tricep Heads',
        secondaryMuscles: ['Forearm Stabilizers'],
        breathingCue: 'Exhale extending arms to lockout; inhale returning to chest level.',
        steps: [
          'Stand facing high pulley with slight forward lean, elbows pinned tight to ribs.',
          'Press rope straight down until elbows lock out fully.',
          'Split rope ends gently outward at bottom to peak-contract the triceps.',
          'Return under control to 90° elbow flexion without drifting elbows forward.'
        ],
        commonMistake: 'Swinging torso weight onto the stack and letting elbows flare upward.',
        photo: '/src/assets/images/cable_pushdown_gym_1793122266151.jpg'
      },
      {
        id: 'tri-2',
        name: 'Overhead Tricep Extension',
        animationType: 'overhead-tricep',
        prescription: '3 sets × 10–15 reps',
        difficulty: 'Beginner',
        equipment: 'Dumbbell or Cable Rope',
        targetHead: 'Tricep Long Head Stretch',
        secondaryMuscles: ['Core Stabilizers'],
        breathingCue: 'Inhale lowering behind head into stretch; exhale locking overhead.',
        steps: [
          'Hold dumbbell overhead keeping core braced and ribs tucked down.',
          'Bend elbows lowering the weight smoothly behind the base of your neck.',
          'Extend straight up to full lockout without flaring elbows excessively wide.'
        ],
        commonMistake: 'Arching the lower back instead of bracing abdominals.'
      },
      {
        id: 'tri-3',
        name: 'Parallel Bar Dips',
        animationType: 'dips',
        prescription: '3 sets × 8–15 reps',
        difficulty: 'Intermediate',
        equipment: 'Parallel Dip Bars',
        targetHead: 'Compound Triceps & Lower Chest',
        secondaryMuscles: ['Front Delts', 'Chest'],
        breathingCue: 'Inhale lowering steadily; exhale pressing back to straight arms.',
        steps: [
          'Keep torso upright to bias triceps (or lean slightly forward for chest).',
          'Lower under control until upper arms reach parallel with the ground.',
          'Drive firmly upward to full elbow lockout at the top.'
        ],
        commonMistake: 'Shrugging ears down toward shoulders or dropping too deep with poor mobility.',
        photo: '/src/assets/images/parallel_dips_gym_1793122222689.jpg'
      }
    ]
  },

  // ===================== CORE =====================
  {
    id: 'abs',
    name: 'Abs',
    scientificName: 'Rectus Abdominis',
    region: 'Core',
    views: ['front'],
    functionSummary: 'Flexes the spine (bringing ribs toward pelvis) and resists lumbar hyperextension to keep the midline rigid.',
    recommendedFrequency: '2–3× per week · 6–12 sets',
    coachTip: 'Train abs like any muscle with progressive overload — curl your spine smoothly rather than just pumping hip flexors.',
    workouts: [
      {
        id: 'abs-1',
        name: 'Hanging Leg Raises',
        animationType: 'hanging-leg-raise',
        prescription: '3 sets × 8–12 reps',
        difficulty: 'Intermediate',
        equipment: 'Pull-Up Bar',
        targetHead: 'Lower & Full Rectus Abdominis',
        secondaryMuscles: ['Hip Flexors', 'Grip'],
        breathingCue: 'Exhale forcefully curling pelvis up; inhale lowering without swinging.',
        steps: [
          'Hang from pull-up bar with shoulders gently engaged.',
          'Lift legs while curling your pelvis upward toward your ribcage.',
          'Pause for 1 second squeezing lower abs tight.',
          'Lower slowly all the way down with zero backward swing momentum.'
        ],
        commonMistake: 'Only lifting thighs to 90° using hip flexors without curling the pelvis.',
        photo: '/src/assets/images/hanging_leg_raises_1793122310618.jpg'
      },
      {
        id: 'abs-2',
        name: 'Strict Forearm Plank',
        animationType: 'plank',
        prescription: '3 sets × 30–60 sec holds',
        difficulty: 'Beginner',
        equipment: 'Gym Mat',
        targetHead: 'Deep Core & Anti-Extension Bracing',
        secondaryMuscles: ['Glutes', 'Shoulders', 'Quads'],
        breathingCue: 'Short, tight rhythmic breaths while maintaining full abdominal brace.',
        steps: [
          'Place elbows directly beneath shoulders with forearms parallel.',
          'Tuck tailbone under slightly (posterior pelvic tilt) and squeeze glutes.',
          'Pull elbows gently toward toes isometrically to double ab tension.'
        ],
        commonMistake: 'Letting lower back sag downward or pushing hips up high like a tent.',
        photo: '/src/assets/images/plank_core_gym_1793122222927.jpg'
      },
      {
        id: 'abs-3',
        name: 'Weighted Ab Crunch',
        animationType: 'crunch',
        prescription: '3 sets × 15–20 reps',
        difficulty: 'Beginner',
        equipment: 'Mat & Optional Plate',
        targetHead: 'Upper Rectus Abdominis',
        secondaryMuscles: ['Obliques'],
        breathingCue: 'Exhale completely at top crunch; inhale lowering shoulder blades.',
        steps: [
          'Lie with knees bent and lower back pressed into floor.',
          'Curl upper torso upward bringing ribs toward pelvis smoothly.',
          'Hold peak abdominal squeeze for 1 full second before uncurling.'
        ],
        commonMistake: 'Pulling forward on the back of your neck with your hands.'
      }
    ]
  },
  {
    id: 'obliques',
    name: 'Obliques',
    scientificName: 'External & Internal Obliques',
    region: 'Core',
    views: ['front', 'back'],
    functionSummary: 'Rotates and laterally flexes the torso while resisting sideways collapse during heavy carries and unilateral lifts.',
    recommendedFrequency: '2× per week · 6–8 sets',
    coachTip: 'Combine rotational control with isometric side planks for resilient waist stability.',
    workouts: [
      {
        id: 'obl-1',
        name: 'Russian Twists',
        animationType: 'russian-twist',
        prescription: '3 sets × 16–24 total twists',
        difficulty: 'Beginner',
        equipment: 'Mat & Optional Dumbbell/Plate',
        targetHead: 'Rotational Oblique Power',
        secondaryMuscles: ['Rectus Abdominis', 'Hip Flexors'],
        breathingCue: 'Short exhale on each twist side.',
        steps: [
          'Sit leaning back around 45° with chest proud and spine neutral.',
          'Rotate entire ribcage side-to-side touching weight gently beside each hip.',
          'Move slowly from the torso — not just swinging arms.'
        ],
        commonMistake: 'Rounding the lower back and moving only the hands.'
      },
      {
        id: 'obl-2',
        name: 'Side Forearm Plank',
        animationType: 'side-plank',
        prescription: '3 sets × 30–45s each side',
        difficulty: 'Beginner',
        equipment: 'Gym Mat',
        targetHead: 'Lateral Core & Anti-Side-Bending',
        secondaryMuscles: ['Glute Medius', 'Shoulders'],
        breathingCue: 'Steady deep breaths keeping hips stacked high.',
        steps: [
          'Stack elbow directly under bottom shoulder and line body straight head-to-heel.',
          'Drive bottom hip away from the floor squeezing waist side tight.',
          'Hold steady without allowing hips to drop or rotate forward.'
        ],
        commonMistake: 'Letting the shoulder shrug up into the ear or top hip roll forward.'
      }
    ]
  },
  {
    id: 'hip-flexors',
    name: 'Hip Flexors',
    scientificName: 'Iliopsoas & Tensor Fasciae Latae',
    region: 'Core',
    views: ['front'],
    functionSummary: 'Drives the knee upward toward the chest for sprinting speed, jumping mechanics, and lower-body agility.',
    recommendedFrequency: '2× per week · 4–6 sets',
    coachTip: 'Strong, flexible hip flexors improve squat depth and relieve chronic lower-back tightness.',
    workouts: [
      {
        id: 'hf-1',
        name: 'Hanging Knee / Leg Raises',
        animationType: 'hanging-leg-raise',
        prescription: '3 sets × 10–15 reps',
        difficulty: 'Intermediate',
        equipment: 'Pull-Up Bar',
        targetHead: 'Active Hip Flexion Strength',
        secondaryMuscles: ['Lower Abs', 'Grip'],
        breathingCue: 'Exhale driving knees high; inhale extending fully.',
        steps: [
          'Start from a stable hang with packed shoulders.',
          'Raise knees or straight legs smoothly past 90° hip flexion.',
          'Lower under steady control to full straight hip stretch.'
        ],
        commonMistake: 'Using momentum swing rather than controlled muscular pull.',
        photo: '/src/assets/images/hanging_leg_raises_1793122310618.jpg'
      },
      {
        id: 'hf-2',
        name: 'Mountain Climbers (Controlled)',
        animationType: 'mountain-climber',
        prescription: '3 sets × 20–30 total drives',
        difficulty: 'Beginner',
        equipment: 'Gym Mat',
        targetHead: 'Dynamic Hip Flexion & Core Stability',
        secondaryMuscles: ['Abs', 'Shoulders', 'Quads'],
        breathingCue: 'Rhythmic steady breathing matching knee drives.',
        steps: [
          'Hold a locked high push-up plank with flat spine.',
          'Drive one knee decisively toward your chest without bouncing hips upward.',
          'Switch legs smoothly keeping shoulders stacked over wrists.'
        ],
        commonMistake: 'Piking hips up toward the ceiling during fast reps.'
      }
    ]
  },

  // ===================== LOWER BODY =====================
  {
    id: 'quads',
    name: 'Quads',
    scientificName: 'Quadriceps Femoris',
    region: 'Lower Body',
    views: ['front'],
    functionSummary: 'Four powerful thigh muscles that extend the knee joint, absorb landing impact, and power heavy squats.',
    recommendedFrequency: '2× per week · 10–16 weekly sets',
    coachTip: 'Train deep knee-over-toe flexion on squats and split squats paired with a peak-contraction leg extension.',
    workouts: [
      {
        id: 'quad-1',
        name: 'Barbell Back Squat',
        animationType: 'squat',
        prescription: '4 sets × 6–10 reps',
        difficulty: 'Intermediate',
        equipment: 'Barbell & Power Rack',
        targetHead: 'Full Quadriceps & Total Leg Mass',
        secondaryMuscles: ['Glutes', 'Adductors', 'Core'],
        breathingCue: 'Deep belly brace at top; hold past bottom hole and exhale near lockout.',
        steps: [
          'Position barbell firmly across upper traps with shoulder-width stance.',
          'Initiate by breaking hips and knees simultaneously.',
          'Descend until hip crease drops below top of knee cap, knees tracking over toes.',
          'Drive powerfully upward pushing the floor away evenly through mid-foot.'
        ],
        commonMistake: 'Knees caving inward or heels lifting off the floor.',
        photo: '/src/assets/images/barbell_squat_gym_1793122189094.jpg'
      },
      {
        id: 'quad-2',
        name: 'Bulgarian Split Squat',
        animationType: 'split-squat',
        prescription: '3 sets × 8–12 reps / side',
        difficulty: 'Intermediate',
        equipment: 'Dumbbells & Bench',
        targetHead: 'Unilateral Quads & Balance',
        secondaryMuscles: ['Glutes', 'Core'],
        breathingCue: 'Inhale descending vertically; exhale driving front heel down.',
        steps: [
          'Rest top laces of rear foot comfortably on a flat bench.',
          'Keep front foot planted firmly flat and drop back knee softly toward floor.',
          'Lower until front thigh sits parallel or slightly deeper.',
          'Drive straight up through the front leg to finish.'
        ],
        commonMistake: 'Shifting body weight onto the back foot instead of the working front leg.',
        photo: '/src/assets/images/split_squats_gym_1793122222690.jpg'
      },
      {
        id: 'quad-3',
        name: '45° Leg Press Machine',
        animationType: 'leg-press',
        prescription: '3 sets × 10–15 reps',
        difficulty: 'Beginner',
        equipment: 'Leg Press Machine',
        targetHead: 'Heavy Quad Hypertrophy',
        secondaryMuscles: ['Glutes'],
        breathingCue: 'Inhale lowering sled deeply; exhale pressing to soft lockout.',
        steps: [
          'Place feet mid-to-low on platform about shoulder width apart.',
          'Lower sled steadily while keeping lower back glued against the back pad.',
          'Press smoothly upward stopping just shy of snapping knees locked.'
        ],
        commonMistake: 'Locking knees violently at the top or lifting tailbone off the pad.',
        photo: '/src/assets/images/leg_press_extensions_1793122310566.jpg'
      },
      {
        id: 'quad-4',
        name: 'Seated Leg Extensions',
        animationType: 'leg-extension',
        prescription: '3 sets × 12–15 reps',
        difficulty: 'Beginner',
        equipment: 'Leg Extension Machine',
        targetHead: 'Rectus Femoris Isolation',
        secondaryMuscles: ['VMO (Inner Quad Teardrop)'],
        breathingCue: 'Exhale extending fully; inhale controlling descent.',
        steps: [
          'Align knee joint directly with machine pivot bolt.',
          'Extend legs completely pulling toes subtly toward your shins.',
          'Hold a rigid 1-second peak quad squeeze at the top.'
        ],
        commonMistake: 'Kicking weight up explosively and dropping it down without control.'
      }
    ]
  },
  {
    id: 'adductors',
    name: 'Inner Thighs',
    scientificName: 'Hip Adductors',
    region: 'Lower Body',
    views: ['front'],
    functionSummary: 'Draws the thighs together and contributes huge stability and drive out of the bottom of a deep squat.',
    recommendedFrequency: '1–2× per week · 6–8 sets',
    coachTip: 'Deep squats naturally strengthen adductors — add direct squeezes for knee tracking and athletic agility.',
    workouts: [
      {
        id: 'add-1',
        name: 'Seated Adductor Squeeze / Press',
        animationType: 'adductor-squeeze',
        prescription: '3 sets × 12–15 reps',
        difficulty: 'Beginner',
        equipment: 'Adductor Machine or Ball/Block',
        targetHead: 'Adductor Magnus & Longus',
        secondaryMuscles: ['Core Stabilizers'],
        breathingCue: 'Exhale squeezing legs tightly together; inhale opening smoothly.',
        steps: [
          'Sit tall with back flush against pad and feet resting securely.',
          'Open legs wide until you feel a comfortable inner-thigh stretch.',
          'Squeeze knees smoothly together and hold 1 full second peak contraction.'
        ],
        commonMistake: 'Using momentum to slam pads closed or arching lower back.'
      },
      {
        id: 'add-2',
        name: 'Deep Wide-Stance Squat',
        animationType: 'squat',
        prescription: '3 sets × 8–12 reps',
        difficulty: 'Beginner',
        equipment: 'Barbell or Goblet Dumbbell',
        targetHead: 'Compound Adductor & Quad Power',
        secondaryMuscles: ['Quads', 'Glutes'],
        breathingCue: 'Inhale sinking deep; exhale driving knees apart and up.',
        steps: [
          'Set stance slightly wider than shoulders with toes flared 30°.',
          'Sink deep keeping knees actively tracking outward over toes.',
          'Drive up evenly engaging inner thighs and glutes.'
        ],
        commonMistake: 'Allowing knees to collapse inward during the ascent.',
        photo: '/src/assets/images/barbell_squat_gym_1793122189094.jpg'
      }
    ]
  },
  {
    id: 'glutes',
    name: 'Glutes',
    scientificName: 'Gluteus Maximus & Medius',
    region: 'Lower Body',
    views: ['back'],
    functionSummary: 'The largest and strongest muscle group in the human body — powers hip extension, posture, sprinting, and knee stability.',
    recommendedFrequency: '2–3× per week · 10–16 weekly sets',
    coachTip: 'Pair hip thrusts (shortened peak tension) with deep squats or RDLs (deep stretched tension).',
    workouts: [
      {
        id: 'glu-1',
        name: 'Barbell Hip Thrust',
        animationType: 'hip-thrust',
        prescription: '4 sets × 8–12 reps',
        difficulty: 'Beginner',
        equipment: 'Barbell, Pad & Bench',
        targetHead: 'Gluteus Maximus Peak Lockout',
        secondaryMuscles: ['Hamstrings', 'Core'],
        breathingCue: 'Inhale lowering hips; exhale driving hips up squeezing glutes.',
        steps: [
          'Rest upper back (bottom of shoulder blades) across a sturdy flat bench.',
          'Position feet so shins are strictly vertical at the top lockout.',
          'Keep chin gently tucked looking forward and drive through heels.',
          'Hold a hard 1-second glute squeeze at flat table-top hip extension.'
        ],
        commonMistake: 'Over-arching the lower back instead of tucking the pelvis under at top.',
        photo: '/src/assets/images/hip_thrust_gym_1793122266305.jpg'
      },
      {
        id: 'glu-2',
        name: 'Bulgarian Split Squat',
        animationType: 'split-squat',
        prescription: '3 sets × 8–12 reps / side',
        difficulty: 'Intermediate',
        equipment: 'Dumbbells & Bench',
        targetHead: 'Stretched Glute Hypertrophy',
        secondaryMuscles: ['Quads', 'Adductors'],
        breathingCue: 'Inhale hinging slightly forward; exhale driving up through heel.',
        steps: [
          'Take a slightly longer front stance and hinge torso ~15° forward to load glutes.',
          'Drop deep feeling the working glute stretch under load.',
          'Push forcefully through front mid-foot and heel to stand tall.'
        ],
        commonMistake: 'Rushing repetitions with bouncy knees instead of smooth depth.',
        photo: '/src/assets/images/split_squats_gym_1793122222690.jpg'
      },
      {
        id: 'glu-3',
        name: 'Hip Abduction (Glute Medius)',
        animationType: 'hip-abduction',
        prescription: '3 sets × 15–20 reps',
        difficulty: 'Beginner',
        equipment: 'Abduction Machine or Band',
        targetHead: 'Gluteus Medius (Side Glute)',
        secondaryMuscles: ['Outer Hip Stabilizers'],
        breathingCue: 'Exhale pressing knees wide; inhale returning steadily.',
        steps: [
          'Sit slightly leaning forward keeping spine straight.',
          'Drive knees outward wide squeezing side glutes hard.',
          'Pause briefly before returning under tension.'
        ],
        commonMistake: 'Rocking torso back and forth to yank open heavy weight.'
      }
    ]
  },
  {
    id: 'hamstrings',
    name: 'Hamstrings',
    scientificName: 'Biceps Femoris, Semitendinosus & Semimembranosus',
    region: 'Lower Body',
    views: ['back'],
    functionSummary: 'Hinges the hips backward and curls the knee joint — vital for sprinting power, deadlifts, and ACL knee protection.',
    recommendedFrequency: '2× per week · 8–12 weekly sets',
    coachTip: 'Train both a hip-hinge (Romanian Deadlift) and a knee-curl (Leg Curl) to hit all 4 hamstring heads.',
    workouts: [
      {
        id: 'ham-1',
        name: 'Romanian Deadlift (RDL)',
        animationType: 'romanian-deadlift',
        prescription: '4 sets × 8–10 reps',
        difficulty: 'Intermediate',
        equipment: 'Barbell or Dumbbells',
        targetHead: 'Stretched Hamstrings & Hip Hinge',
        secondaryMuscles: ['Glutes', 'Lower Back', 'Grip'],
        breathingCue: 'Deep inhale hinging hips back; exhale standing tall.',
        steps: [
          'Stand tall with slight unlock in knees (keep that exact knee bend!).',
          'Push hips straight backward sliding bar closely along your thighs.',
          'Stop around mid-shin when hips stop travelling backward and hamstrings stretch deeply.',
          'Drive hips smoothly forward squeezing glutes to finish.'
        ],
        commonMistake: 'Squatting the knees forward or rounding the lower back trying to touch the floor.'
      },
      {
        id: 'ham-2',
        name: 'Seated / Lying Leg Curl',
        animationType: 'leg-curl',
        prescription: '3 sets × 10–15 reps',
        difficulty: 'Beginner',
        equipment: 'Leg Curl Machine',
        targetHead: 'Shortened Knee-Flexion Hamstrings',
        secondaryMuscles: ['Calves'],
        breathingCue: 'Exhale curling pad tightly under; inhale extending slowly.',
        steps: [
          'Anchor hips snugly against bench or thigh pad.',
          'Curl heels smoothly all the way in squeezing the backs of your thighs.',
          'Lower over 2–3 seconds back to almost full leg straightness.'
        ],
        commonMistake: 'Lifting hips off the pad to cheat the weight upward.'
      },
      {
        id: 'ham-3',
        name: 'Conventional Barbell Deadlift',
        animationType: 'deadlift',
        prescription: '3 sets × 5–8 reps',
        difficulty: 'Intermediate',
        equipment: 'Barbell',
        targetHead: 'Maximum Posterior Chain Force',
        secondaryMuscles: ['Glutes', 'Lower Back', 'Traps'],
        breathingCue: 'Inhale and brace tightly off floor; exhale at top lockout.',
        steps: [
          'Grip bar outside shins, pull slack out, and push floor down.',
          'Keep weight centered evenly across entire foot.'
        ],
        commonMistake: 'Hips shooting up too fast before the barbell moves off the floor.',
        photo: '/src/assets/images/deadlift_pull_gym_1793122191459.jpg'
      }
    ]
  },
  {
    id: 'calves',
    name: 'Calves',
    scientificName: 'Gastrocnemius & Soleus',
    region: 'Lower Body',
    views: ['front', 'back'],
    functionSummary: 'Raises the heels (plantarflexion) for explosive jumping, running stride power, and ankle joint stability.',
    recommendedFrequency: '2–3× per week · 8–14 weekly sets',
    coachTip: 'Pause for a FULL 2 seconds at the deep stretched bottom — bouncing relies on Achilles tendon recoil, not muscle!',
    workouts: [
      {
        id: 'cal-1',
        name: 'Standing Calf Raises',
        animationType: 'calf-raise',
        prescription: '4 sets × 12–20 reps',
        difficulty: 'Beginner',
        equipment: 'Calf Machine or Step + Dumbbell',
        targetHead: 'Gastrocnemius (Upper Calf Diamond)',
        secondaryMuscles: ['Soleus', 'Ankle Stabilizers'],
        breathingCue: 'Exhale pressing high onto big toes; inhale dropping heels deep.',
        steps: [
          'Stand with balls of feet firmly on the step edge and knees straight.',
          'Drop heels fully downward holding a 2-second dead stretch.',
          'Drive up explosively as high as possible onto the balls of your feet.',
          'Hold a crisp 1-second peak flex before repeating slowly.'
        ],
        commonMistake: 'Rapidly bouncing up and down using elastic tendon spring instead of muscle.'
      },
      {
        id: 'cal-2',
        name: 'Seated Calf Raises',
        animationType: 'seated-calf-raise',
        prescription: '3 sets × 15–20 reps',
        difficulty: 'Beginner',
        equipment: 'Seated Calf Machine',
        targetHead: 'Soleus (Deep Lower Calf Width)',
        secondaryMuscles: ['Foot Intrinsic Stabilizers'],
        breathingCue: 'Exhale raising knees; inhale sinking heels down fully.',
        steps: [
          'Sit with knees bent at 90° and pad snugly resting across lower thighs.',
          'Lower heels fully to stretch the deep soleus fibers.',
          'Press smoothly high onto toes and pause briefly at peak contraction.'
        ],
        commonMistake: 'Cutting range of motion to quick tiny pulses at the top.'
      }
    ]
  }
];

export const getMuscleById = (id: MuscleGroupId): MuscleGroupData => {
  return MUSCLE_ANATOMY_DATA.find((m) => m.id === id) || MUSCLE_ANATOMY_DATA[0];
};
