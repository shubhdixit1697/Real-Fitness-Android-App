export type MuscleGroupId =
  | 'chest'
  | 'shoulders'
  | 'biceps'
  | 'forearms'
  | 'abs'
  | 'obliques'
  | 'quads'
  | 'calves'
  | 'traps'
  | 'lats'
  | 'triceps'
  | 'lower_back'
  | 'glutes'
  | 'hamstrings';

export interface ExerciseItem {
  id: string;
  name: string;
  equipment: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  setsReps: string;
  gif: number;
  description: string;
  cues: string[];
}

export interface MuscleGroupInfo {
  id: MuscleGroupId;
  name: string;
  anatomicalName: string;
  view: 'front' | 'back' | 'both';
  accentColor: string;
  summary: string;
  exercises: ExerciseItem[];
}

const GIFS = {
  bench_press: require('../../assets/gifs/bench_press.gif'),
  incline_press: require('../../assets/gifs/incline_press.gif'),
  cable_fly: require('../../assets/gifs/cable_fly.gif'),
  pushup: require('../../assets/gifs/pushup.gif'),
  overhead_press: require('../../assets/gifs/overhead_press.gif'),
  lateral_raise: require('../../assets/gifs/lateral_raise.gif'),
  front_raise: require('../../assets/gifs/front_raise.gif'),
  face_pull: require('../../assets/gifs/face_pull.gif'),
  bicep_curl: require('../../assets/gifs/bicep_curl.gif'),
  hammer_curl: require('../../assets/gifs/hammer_curl.gif'),
  tricep_pushdown: require('../../assets/gifs/tricep_pushdown.gif'),
  tricep_dip: require('../../assets/gifs/tricep_dip.gif'),
  skullcrusher: require('../../assets/gifs/skullcrusher.gif'),
  wrist_curl: require('../../assets/gifs/wrist_curl.gif'),
  farmers_walk: require('../../assets/gifs/farmers_walk.gif'),
  crunch: require('../../assets/gifs/crunch.gif'),
  leg_raise: require('../../assets/gifs/leg_raise.gif'),
  plank: require('../../assets/gifs/plank.gif'),
  russian_twist: require('../../assets/gifs/russian_twist.gif'),
  squat: require('../../assets/gifs/squat.gif'),
  leg_press: require('../../assets/gifs/leg_press.gif'),
  lunge: require('../../assets/gifs/lunge.gif'),
  leg_extension: require('../../assets/gifs/leg_extension.gif'),
  rdl: require('../../assets/gifs/rdl.gif'),
  leg_curl: require('../../assets/gifs/leg_curl.gif'),
  hip_thrust: require('../../assets/gifs/hip_thrust.gif'),
  lat_pulldown: require('../../assets/gifs/lat_pulldown.gif'),
  pullup: require('../../assets/gifs/pullup.gif'),
  barbell_row: require('../../assets/gifs/barbell_row.gif'),
  shrug: require('../../assets/gifs/shrug.gif'),
  back_extension: require('../../assets/gifs/back_extension.gif'),
  calf_raise: require('../../assets/gifs/calf_raise.gif'),
} as const;

export const MUSCLE_GROUPS: Record<MuscleGroupId, MuscleGroupInfo> = {
  chest: {
    id: 'chest',
    name: 'Chest',
    anatomicalName: 'Pectoralis Major & Minor',
    view: 'front',
    accentColor: '#F97316',
    summary: 'Drives horizontal pushing, upper-body pressing power, and arm adduction.',
    exercises: [
      {
        id: 'barbell-bench-press',
        name: 'Barbell Bench Press',
        equipment: 'Barbell & Flat Bench',
        difficulty: 'Intermediate',
        setsReps: '4 sets × 6–10 reps',
        gif: GIFS.bench_press,
        description:
          'Lie flat with shoulder blades retracted and feet planted firmly. Lower the bar with control to your mid-chest, pause briefly, and press back up until your arms lock out.',
        cues: ['Keep elbows tucked ~45°', 'Retract shoulder blades into bench', 'Drive feet into floor'],
      },
      {
        id: 'incline-dumbbell-press',
        name: 'Incline Dumbbell Press',
        equipment: 'Dumbbells & 30–45° Bench',
        difficulty: 'Beginner',
        setsReps: '3 sets × 8–12 reps',
        gif: GIFS.incline_press,
        description:
          'Set the bench to 30–45 degrees to emphasize the upper clavicular chest. Press the dumbbells upward in a slight arc without clanging them together, then lower slowly.',
        cues: ['Wrists stacked directly over elbows', 'Control a 2-second descent', 'Avoid arching lower back'],
      },
      {
        id: 'standing-cable-fly',
        name: 'Standing Cable Crossover',
        equipment: 'Dual Cable Pulley',
        difficulty: 'Beginner',
        setsReps: '3 sets × 12–15 reps',
        gif: GIFS.cable_fly,
        description:
          'Step forward in a staggered stance with a slight bend in your elbows. Sweep both handles inward in a wide hugging arc and squeeze your inner chest at peak contraction.',
        cues: ['Keep a fixed soft elbow bend', 'Lead with the chest, not shoulders', 'Pause 1 second at center'],
      },
      {
        id: 'push-ups',
        name: 'Strict Push-Ups',
        equipment: 'Bodyweight',
        difficulty: 'Beginner',
        setsReps: '3 sets × 12–20 reps',
        gif: GIFS.pushup,
        description:
          'Maintain a rigid plank from head to heels with hands slightly wider than shoulder-width. Lower your chest until just above the floor, then push smoothly back to the top.',
        cues: ['Brace abs and glutes', 'Elbows angled 45° back', 'Full range of motion'],
      },
    ],
  },
  shoulders: {
    id: 'shoulders',
    name: 'Shoulders',
    anatomicalName: 'Anterior, Lateral & Rear Deltoids',
    view: 'both',
    accentColor: '#FB923C',
    summary: 'Creates shoulder width, overhead stability, and 3D upper-torso cap.',
    exercises: [
      {
        id: 'overhead-barbell-press',
        name: 'Standing Overhead Press',
        equipment: 'Barbell',
        difficulty: 'Intermediate',
        setsReps: '4 sets × 6–8 reps',
        gif: GIFS.overhead_press,
        description:
          'Grip the bar just outside shoulder width and brace your core tightly. Press vertically overhead while moving your head slightly back, then lock out directly over mid-foot.',
        cues: ['Squeeze glutes to prevent back arch', 'Shrug slightly at top lockout', 'Bar travels straight line'],
      },
      {
        id: 'dumbbell-lateral-raise',
        name: 'Dumbbell Lateral Raise',
        equipment: 'Dumbbells',
        difficulty: 'Beginner',
        setsReps: '4 sets × 12–15 reps',
        gif: GIFS.lateral_raise,
        description:
          'Stand tall with dumbbells at your sides and a slight forward torso lean. Raise the weights out to the sides until shoulder height, leading with your elbows rather than wrists.',
        cues: ['Avoid swinging torso', 'Stop at shoulder level', 'Lower slowly for tension'],
      },
      {
        id: 'dumbbell-front-raise',
        name: 'Dumbbell Front Raise',
        equipment: 'Dumbbells',
        difficulty: 'Beginner',
        setsReps: '3 sets × 10–12 reps',
        gif: GIFS.front_raise,
        description:
          'Hold dumbbells in front of your thighs with palms facing down. Lift smoothly forward to eye level with controlled shoulder flexion, then lower without dropping weight.',
        cues: ['Keep shoulders packed down', 'Minimal body momentum', 'Controlled 2-second eccentric'],
      },
      {
        id: 'rope-face-pull',
        name: 'Cable Face Pull',
        equipment: 'Cable Machine & Rope',
        difficulty: 'Beginner',
        setsReps: '3 sets × 15 reps',
        gif: GIFS.face_pull,
        description:
          'Set the pulley at upper-chest height and pull the rope toward your forehead while pulling the ends apart. Externally rotate your shoulders at the finish to hit rear delts.',
        cues: ['Elbows stay high', 'Pull thumbs backward', 'Squeeze rear delts and mid-traps'],
      },
    ],
  },
  biceps: {
    id: 'biceps',
    name: 'Biceps',
    anatomicalName: 'Biceps Brachii & Brachialis',
    view: 'front',
    accentColor: '#38BDF8',
    summary: 'Flexes the elbow and supinates the forearm for arm thickness and peak.',
    exercises: [
      {
        id: 'standing-bicep-curl',
        name: 'Standing Dumbbell Curl',
        equipment: 'Dumbbells',
        difficulty: 'Beginner',
        setsReps: '3 sets × 10–12 reps',
        gif: GIFS.bicep_curl,
        description:
          'Pin your elbows close to your ribs and curl the dumbbells upward while supinating your palms toward the ceiling. Lower fully to stretch the biceps at the bottom.',
        cues: ['Elbows stay glued to sides', 'Full stretch at bottom', 'No hip swing'],
      },
      {
        id: 'hammer-curl',
        name: 'Dumbbell Hammer Curl',
        equipment: 'Dumbbells',
        difficulty: 'Beginner',
        setsReps: '3 sets × 10–12 reps',
        gif: GIFS.hammer_curl,
        description:
          'Hold dumbbells with a neutral palms-facing-in grip throughout the entire rep. Curl smoothly toward your shoulders to target the brachialis and thick outer arm.',
        cues: ['Neutral wrist alignment', 'Squeeze hard at top', 'Steady tempo'],
      },
    ],
  },
  forearms: {
    id: 'forearms',
    name: 'Forearms',
    anatomicalName: 'Brachioradialis & Wrist Flexors',
    view: 'front',
    accentColor: '#22C55E',
    summary: 'Builds crushing grip strength, wrist stability, and lower-arm muscularity.',
    exercises: [
      {
        id: 'seated-wrist-curl',
        name: 'Bench-Supported Wrist Curl',
        equipment: 'Dumbbells & Flat Bench',
        difficulty: 'Beginner',
        setsReps: '3 sets × 15–20 reps',
        gif: GIFS.wrist_curl,
        description:
          'Rest your forearms flat along a bench with your wrists hanging over the edge. Let the dumbbell roll smoothly toward your fingertips, then curl your wrists upward.',
        cues: ['Isolate wrist movement only', 'Pause at peak flex', 'Slow stretch downward'],
      },
      {
        id: 'farmers-walk',
        name: "Heavy Farmer's Walk",
        equipment: 'Heavy Dumbbells / Kettlebells',
        difficulty: 'Intermediate',
        setsReps: '4 sets × 30–40m',
        gif: GIFS.farmers_walk,
        description:
          'Pick up heavy dumbbells with a tall chest and packed shoulders. Walk briskly in controlled short steps while keeping your grip tight and torso upright.',
        cues: ['Shoulders pulled back and down', 'Brace core hard', 'Keep weights off thighs'],
      },
    ],
  },
  abs: {
    id: 'abs',
    name: 'Abs',
    anatomicalName: 'Rectus Abdominis',
    view: 'front',
    accentColor: '#EAB308',
    summary: 'Flexes the spine, stabilizes the pelvis, and powers every compound lift.',
    exercises: [
      {
        id: 'hanging-leg-raise',
        name: 'Hanging Leg Raise',
        equipment: 'Pull-Up Bar',
        difficulty: 'Intermediate',
        setsReps: '3 sets × 10–15 reps',
        gif: GIFS.leg_raise,
        description:
          'Hang from a pull-up bar with shoulders engaged. Curl your pelvis upward and raise straight legs to parallel or higher without swinging backward.',
        cues: ['Posteriorly tilt pelvis at top', 'Control the descent', 'Avoid body swing'],
      },
      {
        id: 'floor-crunch',
        name: 'Controlled Abdominal Crunch',
        equipment: 'Exercise Mat',
        difficulty: 'Beginner',
        setsReps: '3 sets × 15–20 reps',
        gif: GIFS.crunch,
        description:
          'Lie with knees bent and feet planted. Exhale as you curl your ribcage toward your pelvis—lifting only your upper shoulder blades off the floor—and squeeze hard.',
        cues: ['Do not pull on neck', 'Exhale at top contraction', 'Keep lower back pressed down'],
      },
      {
        id: 'forearm-plank',
        name: 'Forearm Plank Hold',
        equipment: 'Bodyweight / Mat',
        difficulty: 'Beginner',
        setsReps: '3 sets × 45–60 sec',
        gif: GIFS.plank,
        description:
          'Align elbows directly under shoulders and form a straight line from head to heels. Actively pull elbows toward toes to create maximum core tension.',
        cues: ['Squeeze glutes and quads', 'Neutral neck gaze at floor', 'Steady breathing'],
      },
    ],
  },
  obliques: {
    id: 'obliques',
    name: 'Obliques',
    anatomicalName: 'External & Internal Obliques',
    view: 'front',
    accentColor: '#F59E0B',
    summary: 'Controls rotational power, anti-rotation stability, and waist definition.',
    exercises: [
      {
        id: 'russian-twist',
        name: 'Seated Russian Twist',
        equipment: 'Dumbbell / Plate / Bodyweight',
        difficulty: 'Beginner',
        setsReps: '3 sets × 20 total twists',
        gif: GIFS.russian_twist,
        description:
          'Lean back at ~45 degrees with spine long and chest proud. Rotate your ribcage side to side smoothly, tapping the weight lightly beside each hip.',
        cues: ['Rotate from thoracic spine', 'Keep chest lifted', 'Move slowly with control'],
      },
      {
        id: 'anti-rotation-plank',
        name: 'Isometric Braced Plank',
        equipment: 'Bodyweight / Mat',
        difficulty: 'Beginner',
        setsReps: '3 sets × 45 sec',
        gif: GIFS.plank,
        description:
          'Lock your ribcage and hips square to the floor while bracing your lateral core wall. Focus on resisting any hip sag or torso shift.',
        cues: ['Ribs tucked down', 'Engage side waist', 'Consistent tension'],
      },
    ],
  },
  quads: {
    id: 'quads',
    name: 'Quadriceps',
    anatomicalName: 'Rectus Femoris & Vastus Group',
    view: 'front',
    accentColor: '#EF4444',
    summary: 'Extends the knee for squatting power, sprinting speed, and leg size.',
    exercises: [
      {
        id: 'barbell-back-squat',
        name: 'Barbell Back Squat',
        equipment: 'Barbell & Squat Rack',
        difficulty: 'Intermediate',
        setsReps: '4 sets × 5–8 reps',
        gif: GIFS.squat,
        description:
          'Rest the bar securely across your upper back, brace your core, and sit down between your hips until thighs reach parallel. Drive through mid-foot back to standing.',
        cues: ['Knees track over toes', 'Chest stays proud', 'Full depth with neutral spine'],
      },
      {
        id: 'angled-leg-press',
        name: '45° Leg Press',
        equipment: 'Leg Press Machine',
        difficulty: 'Beginner',
        setsReps: '3 sets × 10–12 reps',
        gif: GIFS.leg_press,
        description:
          'Place feet shoulder-width in the middle-lower portion of the sled. Lower the platform deep without lifting your lower back off the pad, then press smoothly.',
        cues: ['Do not lock knees violently', 'Keep glutes glued to seat', 'Lower under control'],
      },
      {
        id: 'split-lunge',
        name: 'Split Squat / Lunge',
        equipment: 'Dumbbells or Bodyweight',
        difficulty: 'Beginner',
        setsReps: '3 sets × 10 reps / leg',
        gif: GIFS.lunge,
        description:
          'Take a long stride forward and drop your back knee straight down toward the floor. Drive strongly through your front heel and mid-foot to return up.',
        cues: ['Front shin mostly vertical', 'Torso slightly angled', 'Keep hips level'],
      },
      {
        id: 'leg-extension',
        name: 'Seated Leg Extension',
        equipment: 'Leg Extension Machine',
        difficulty: 'Beginner',
        setsReps: '3 sets × 12–15 reps',
        gif: GIFS.leg_extension,
        description:
          'Adjust the pad just above your ankles and align knees with the machine pivot. Extend your legs smoothly to full lockout, pause 1 second, and lower slowly.',
        cues: ['Hold handles to anchor hips', 'Squeeze quads at top', '3-second lowering phase'],
      },
    ],
  },
  calves: {
    id: 'calves',
    name: 'Calves',
    anatomicalName: 'Gastrocnemius & Soleus',
    view: 'both',
    accentColor: '#10B981',
    summary: 'Plantarflexes the ankle for explosive jump drive and lower-leg balance.',
    exercises: [
      {
        id: 'standing-calf-raise',
        name: 'Standing Calf Raise',
        equipment: 'Calf Block / Machine',
        difficulty: 'Beginner',
        setsReps: '4 sets × 12–18 reps',
        gif: GIFS.calf_raise,
        description:
          'Stand on the balls of your feet on an elevated edge. Drop your heels for a deep 2-second stretch at the bottom, then drive high onto your big toes and pause.',
        cues: ['Full stretch at bottom', 'Pause 1s at peak height', 'Avoid bouncing reps'],
      },
    ],
  },
  traps: {
    id: 'traps',
    name: 'Traps',
    anatomicalName: 'Upper & Middle Trapezius',
    view: 'back',
    accentColor: '#A855F7',
    summary: 'Elevates and retracts the scapulae for neck support and upper-back yoke.',
    exercises: [
      {
        id: 'dumbbell-shrug',
        name: 'Dumbbell Shrug',
        equipment: 'Dumbbells',
        difficulty: 'Beginner',
        setsReps: '3 sets × 12–15 reps',
        gif: GIFS.shrug,
        description:
          'Hold heavy dumbbells at your sides with straight arms. Elevate your shoulders straight up toward your ears, hold the contraction for a beat, and lower fully.',
        cues: ['Avoid rolling shoulders', 'Keep arms straight', 'Pause at top'],
      },
      {
        id: 'traps-face-pull',
        name: 'High Cable Face Pull',
        equipment: 'Cable Rope',
        difficulty: 'Beginner',
        setsReps: '3 sets × 15 reps',
        gif: GIFS.face_pull,
        description:
          'Pull the rope toward your upper face while squeezing your shoulder blades together. Targets the middle traps and posture muscles.',
        cues: ['Retract shoulder blades', 'Control return', 'Keep ribs down'],
      },
    ],
  },
  lats: {
    id: 'lats',
    name: 'Lats & Upper Back',
    anatomicalName: 'Latissimus Dorsi & Rhomboids',
    view: 'back',
    accentColor: '#6366F1',
    summary: 'Provides V-taper back width, vertical pulling power, and spinal posture.',
    exercises: [
      {
        id: 'wide-lat-pulldown',
        name: 'Wide-Grip Lat Pulldown',
        equipment: 'Cable Lat Pulldown',
        difficulty: 'Beginner',
        setsReps: '4 sets × 10–12 reps',
        gif: GIFS.lat_pulldown,
        description:
          'Grip the bar wider than shoulder-width and lean back slightly. Drive your elbows down toward your hips until the bar reaches your upper chest, then stretch fully up.',
        cues: ['Think "elbows to pockets"', 'Keep chest lifted', 'Full overhead lat stretch'],
      },
      {
        id: 'pull-ups',
        name: 'Bodyweight Pull-Ups',
        equipment: 'Pull-Up Bar',
        difficulty: 'Advanced',
        setsReps: '3 sets × 6–12 reps',
        gif: GIFS.pullup,
        description:
          'Start from a dead hang with shoulders engaged. Pull your chest toward the bar until your chin clears it, then lower under complete control.',
        cues: ['Initiate by depressing scapulae', 'Cross or keep legs straight', 'Zero kipping'],
      },
      {
        id: 'bent-over-barbell-row',
        name: 'Bent-Over Barbell Row',
        equipment: 'Barbell',
        difficulty: 'Intermediate',
        setsReps: '4 sets × 8–10 reps',
        gif: GIFS.barbell_row,
        description:
          'Hinge at the hips to roughly a 45° torso angle with a flat back. Row the barbell into your lower ribs/navel by squeezing your lats and mid-back together.',
        cues: ['Keep lower back neutral', 'Pull bar to belly button', 'Minimize torso heave'],
      },
    ],
  },
  triceps: {
    id: 'triceps',
    name: 'Triceps',
    anatomicalName: 'Triceps Brachii (3 Heads)',
    view: 'back',
    accentColor: '#06B6D4',
    summary: 'Makes up ~2/3 of upper-arm size and locks out every pressing lift.',
    exercises: [
      {
        id: 'cable-tricep-pushdown',
        name: 'Cable Tricep Pushdown',
        equipment: 'Cable Machine & Straight Bar',
        difficulty: 'Beginner',
        setsReps: '3 sets × 12–15 reps',
        gif: GIFS.tricep_pushdown,
        description:
          'Lock your upper arms against your ribs and push the bar downward until your elbows are completely straight. Let the bar rise slowly past 90 degrees without elbows drifting.',
        cues: ['Elbows stay stationary', 'Full lockout squeeze', 'Control the upward return'],
      },
      {
        id: 'parallel-bar-dips',
        name: 'Parallel Bar Tricep Dip',
        equipment: 'Dip Station',
        difficulty: 'Intermediate',
        setsReps: '3 sets × 8–12 reps',
        gif: GIFS.tricep_dip,
        description:
          'Stay relatively upright between parallel bars. Lower yourself until elbows reach 90 degrees, keeping elbows tucked back, then press forcefully to lockout.',
        cues: ['Keep torso upright for triceps', 'Depress shoulders away from ears', 'Smooth depth'],
      },
      {
        id: 'lying-skullcrusher',
        name: 'Lying EZ-Bar Skullcrusher',
        equipment: 'Barbell / EZ-Bar & Bench',
        difficulty: 'Intermediate',
        setsReps: '3 sets × 10–12 reps',
        gif: GIFS.skullcrusher,
        description:
          'Lie flat with arms angled slightly back behind vertical. Bend only at the elbows to lower the bar just behind your forehead, then extend cleanly.',
        cues: ['Upper arms stay angled slightly back', 'No flaring elbows wide', 'Controlled lowering'],
      },
    ],
  },
  lower_back: {
    id: 'lower_back',
    name: 'Lower Back',
    anatomicalName: 'Erector Spinae',
    view: 'back',
    accentColor: '#F43F5E',
    summary: 'Protects the lumbar spine during hinges, squats, and daily posture.',
    exercises: [
      {
        id: 'back-extension-45',
        name: '45° Back Extension',
        equipment: 'Hyperextension Bench',
        difficulty: 'Beginner',
        setsReps: '3 sets × 12–15 reps',
        gif: GIFS.back_extension,
        description:
          'Set the pad just below your hip crease. Hinge downward with a flat back, then squeeze your glutes and spinal erectors to rise until your body forms a straight line.',
        cues: ['Stop at neutral alignment', 'Avoid hyperextending spine', 'Move smoothly'],
      },
      {
        id: 'lower-back-rdl',
        name: 'Barbell Romanian Deadlift',
        equipment: 'Barbell',
        difficulty: 'Intermediate',
        setsReps: '3 sets × 8–10 reps',
        gif: GIFS.rdl,
        description:
          'With soft knees and lats tight, push your hips backward while keeping the barbell close to your legs. Stop below the knees and drive hips through.',
        cues: ['Bar stays in contact with legs', 'Flat neutral spine', 'Hinge at hips, not waist'],
      },
    ],
  },
  glutes: {
    id: 'glutes',
    name: 'Glutes',
    anatomicalName: 'Gluteus Maximus & Medius',
    view: 'back',
    accentColor: '#EC4899',
    summary: 'Primary hip extensor powering heavy lifts, sprints, and pelvic stability.',
    exercises: [
      {
        id: 'barbell-hip-thrust',
        name: 'Barbell Hip Thrust',
        equipment: 'Barbell & Bench',
        difficulty: 'Intermediate',
        setsReps: '4 sets × 8–12 reps',
        gif: GIFS.hip_thrust,
        description:
          'Rest your lower shoulder blades on a bench with feet planted so shins are vertical at the top. Drive your hips upward into full extension and hold 1 second.',
        cues: ['Chin tucked toward chest', 'Vertical shins at top', 'Squeeze glutes, not lower back'],
      },
      {
        id: 'glute-back-squat',
        name: 'Deep Barbell Squat',
        equipment: 'Barbell & Rack',
        difficulty: 'Intermediate',
        setsReps: '4 sets × 6–8 reps',
        gif: GIFS.squat,
        description:
          'Squat below parallel with knees tracking outward to maximally recruit the glutes out of the bottom hole.',
        cues: ['Reach full depth safely', 'Push floor apart with feet', 'Drive hips straight up'],
      },
      {
        id: 'glute-lunge',
        name: 'Long-Stride Lunge',
        equipment: 'Dumbbells',
        difficulty: 'Beginner',
        setsReps: '3 sets × 10 reps / leg',
        gif: GIFS.lunge,
        description:
          'Take a slightly longer stride with a gentle forward torso lean to shift emphasis onto the front glute as you drive upward.',
        cues: ['Push through front heel', 'Control bottom pause', 'Keep knee aligned'],
      },
    ],
  },
  hamstrings: {
    id: 'hamstrings',
    name: 'Hamstrings',
    anatomicalName: 'Biceps Femoris & Semitendinosus',
    view: 'back',
    accentColor: '#8B5CF6',
    summary: 'Flexes the knee and extends the hip for posterior-chain strength and balance.',
    exercises: [
      {
        id: 'hamstring-rdl',
        name: 'Romanian Deadlift (RDL)',
        equipment: 'Barbell or Dumbbells',
        difficulty: 'Intermediate',
        setsReps: '4 sets × 8–10 reps',
        gif: GIFS.rdl,
        description:
          'Unlock your knees slightly and push your hips straight back until you feel a deep stretch across the hamstrings. Drive hips forward to stand tall.',
        cues: ['Shins stay nearly vertical', 'Feel deep hamstring stretch', 'Keep lats engaged'],
      },
      {
        id: 'lying-leg-curl',
        name: 'Lying Hamstring Leg Curl',
        equipment: 'Leg Curl Machine',
        difficulty: 'Beginner',
        setsReps: '3 sets × 12–15 reps',
        gif: GIFS.leg_curl,
        description:
          'Lie prone with hips pressed flat into the bench. Curl the ankle pad smoothly toward your glutes, pause briefly, and lower over a 3-second count.',
        cues: ['Keep hips pressed down', 'Full knee extension at start', 'Control negative'],
      },
    ],
  },
};

export const FRONT_MUSCLES: MuscleGroupId[] = [
  'shoulders',
  'chest',
  'biceps',
  'forearms',
  'abs',
  'obliques',
  'quads',
  'calves',
];

export const BACK_MUSCLES: MuscleGroupId[] = [
  'traps',
  'shoulders',
  'lats',
  'triceps',
  'lower_back',
  'glutes',
  'hamstrings',
  'calves',
];
