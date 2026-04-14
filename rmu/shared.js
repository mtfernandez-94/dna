// Ring Muscle-Up Skill Atlas — shared data module.
//
// Single source of truth for all skill data. Imported by each mockup HTML
// via the import map. Edit this file in one place and every mockup updates.
//
// Data is sourced from Admin/6wk-challenge-launch/docs/ring-muscleup-skill-architecture.md
// Seven components, 42 total levels.
//
//   { code, name, form, showForm, imageSlot, testInstruction, levels: [{ n, s, p }, ...] }
//
//   code            — 3-letter identifier used in labels and detail cards
//   name            — human-readable component name
//   form            — component-wide form standard (shown when showForm is true)
//   showForm        — whether to show the component standard block in the test flow
//   image           — static reference image filename in images/ (null if none)
//   testInstruction — the instruction text shown above the level list in the test flow
//   n               — level number (1-indexed within the component)
//   s               — strength standard (what the athlete must do)
//   p               — per-level form / position note (optional)

export const SKILL_DATA = [
  { code: 'FGH', name: 'False Grip Hang',
    form: 'Full false grip: forearm in contact with the ring, fingers facing down, wrist crease on top of ring, no slip out. All holds 20s unless noted.',
    showForm: false,
    image: 'false-grip-reference.png',
    testInstruction: "Select the highest level you can hit. If you can't clear Level 1, select Level 1.",
    levels: [
      { n: 1, s: 'I can hold a false grip but my elbows are bent', p: 'Hold for 20s' },
      { n: 2, s: 'I can hold a false grip without slipping, elbows completely locked, feet flat on the floor', p: 'Hold for 20s' },
      { n: 3, s: 'I can hold a false grip without slipping, elbows completely locked, only my tippy toes on the floor', p: 'Hold for 20s' },
      { n: 4, s: 'I can do a full false grip hang — elbows locked, feet off the floor, grip doesn\'t slip (20s)', p: '' },
      { n: 5, s: 'I can do 10 passive-to-active hangs in a full false grip', p: '' },
      { n: 6, s: 'I can do 10 passive-to-active hangs in a full false grip, in an L-sit', p: '' },
    ]},
  { code: 'PUL', name: 'Pull',
    form: 'Levels 3–10: dead hang start, no feet touching the floor. Levels 3–7: supinated grip, bar.',
    showForm: false,
    image: null,
    testInstruction: 'Select the highest level you can hit currently.',
    levels: [
      { n: 1, s: 'Segmented ring row — 45° incline, 10 reps', p: '' },
      { n: 2, s: 'Ring row — 30° incline, 10 reps', p: '' },
      { n: 3, s: 'Chest to bar chin-up, medium band (23mm), 1 rep', p: 'Dead hang start, no feet' },
      { n: 4, s: 'Chest to bar chin-up, thin band (13mm), 1 rep', p: 'Dead hang start, no feet' },
      { n: 5, s: 'Assisted chin-up, no band — chest doesn\'t reach the bar', p: 'Dead hang start, no feet' },
      { n: 6, s: 'Unassisted chin-up, chest to bar, 1 rep', p: 'Dead hang start, no feet' },
      { n: 7, s: 'Unassisted chin-up, chest to bar, 5 reps', p: 'Dead hang start, no feet' },
      { n: 8, s: 'Chest to ring chin-up, rings, 5 reps', p: 'Dead hang start, no feet' },
      { n: 9, s: 'False grip high pull, rings, 5 reps', p: 'Dead hang start, no feet' },
      { n: 10, s: 'False grip high pull — EMOM 10×1, wrists to chest, below mid-delt', p: 'Dead hang start, no feet' },
    ]},
  { code: 'LCK', name: 'Lockoff',
    form: 'Chest-to-Ring (L1–3): scapulae depressed & retracted, chest touching rings, elbows behind body. Meerkat (L4–6): wrists below mid-delt, shoulders pulled down, elbows in.',
    showForm: false,
    image: 'meerkat-reference.png',
    testInstruction: 'Select the highest level you can currently hit clean.',
    levels: [
      { n: 1, s: 'I can hold a chest-to-ring lockoff for 30s, feet on the floor', p: 'Chest physically touching rings. Scapulae depressed and retracted, elbows behind body.' },
      { n: 2, s: 'I can hold a chest-to-ring lockoff for 30s, tippy toes only', p: 'Chest physically touching rings. Scapulae depressed and retracted, elbows behind body.' },
      { n: 3, s: 'I can hold a chest-to-ring lockoff for 30s, unassisted', p: 'Chest physically touching rings. Scapulae depressed and retracted, elbows behind body.' },
      { n: 4, s: 'I can hold a meerkat for 20s, tippy toes only', p: 'Wrists below middle of delt. Shoulders pulled down, elbows in.' },
      { n: 5, s: 'I can hold a meerkat for 5s, unassisted', p: 'Wrists below middle of delt. Shoulders pulled down, elbows in.' },
      { n: 6, s: 'I can hold a meerkat for 10s, unassisted', p: 'Wrists below middle of delt. Shoulders pulled down, elbows in.' },
    ]},
  { code: 'TRA', name: 'Transition',
    form: 'Elbows in, no flare. Hips push forward as chest leans back, coordinated. No vertical movement — shoulder stays behind top of ring. False grip maintained, no slip out.',
    showForm: false,
    image: null,
    testInstruction: 'Select the highest level you can currently hit clean. If you lose your false grip during any of the transitions or cannot adhere to the strict tempo, go back one level.',
    levels: [
      { n: 1, s: 'Not-so-baby muscle-up, 5 reps', p: 'Shoulder stays behind top of ring throughout' },
      { n: 2, s: 'Ring row muscle-up, 3 reps, bottom of ring at bottom of chest', p: 'Legs completely locked throughout' },
      { n: 3, s: 'Ring row muscle-up 10-10-10, progressing to stomach height', p: 'Legs completely locked throughout. Strict tempo using metronome.' },
      { n: 4, s: 'Full 5-5-5', p: 'Strict tempo using metronome.' },
      { n: 5, s: 'Full 10-10-10', p: 'Strict tempo using metronome.' },
    ]},
  { code: 'DBS', name: 'Deep Bent Arm Support',
    form: 'Middle of delt below height of top of rings. Forearm vertical, elbows stacked above the ribs. Scapulae retracted.',
    showForm: true,
    image: 'dbs-depth-reference.png',
    testInstruction: 'Select the highest level you can hit currently.',
    levels: [
      { n: 1, s: 'I can hold a deep bent arm support for 30s, feet assisting', p: '' },
      { n: 2, s: 'I can hold a deep bent arm support for 30s, tippy toes only assisting', p: '' },
      { n: 3, s: 'I can hold a deep bent arm support for 30s, unassisted — depth measured against the image above', p: '' },
    ]},
  { code: 'PUS', name: 'Dip',
    form: 'L6–8: middle of delt below height of top of rings at bottom. Forearm vertical, elbows stacked above the ribs, scapulae retracted at bottom of each rep.',
    showForm: false,
    image: 'dbs-depth-reference.png',
    testInstruction: 'Select the highest level you can hit currently.',
    levels: [
      { n: 1, s: 'I can do 20 push-ups on a hip-height box', p: 'Chest to box each rep' },
      { n: 2, s: 'I can do 20 push-ups on a chest-height box', p: 'Chest to box each rep' },
      { n: 3, s: 'I can do 10 negative-to-knee push-ups', p: '' },
      { n: 4, s: 'I can do 5 strict push-ups', p: 'Hollow body — posterior pelvic tilt, hips in line with shoulders' },
      { n: 5, s: 'I can do 10 strict push-ups', p: 'Hollow body — posterior pelvic tilt, hips in line with shoulders' },
      { n: 6, s: 'I can do 5 deep pause ring dips, medium band (23mm), 2s pause', p: 'Mid-delt below top of rings at bottom. Forearm vertical, elbows stacked above ribs, scapulae retracted.' },
      { n: 7, s: 'I can do 5 deep pause ring dips, thin band (13mm), 2s pause', p: 'Mid-delt below top of rings at bottom. Forearm vertical, elbows stacked above ribs, scapulae retracted.' },
      { n: 8, s: 'I can do 5 deep pause ring dips, unassisted, 2s pause', p: 'Mid-delt below top of rings at bottom. Forearm vertical, elbows stacked above ribs, scapulae retracted.' },
    ]},
  { code: 'TOP', name: 'Top Support',
    form: 'Elbows fully locked out, triceps actively squeezed. Shoulders depressed — down and away from ears. Body vertical.',
    showForm: true,
    image: null,
    testInstruction: 'Select the highest level you can hit currently.',
    levels: [
      { n: 1, s: 'I can hold a top support for 30s, feet assisting', p: 'Rings neutral' },
      { n: 2, s: 'I can hold a top support for 30s, tippy toes only', p: 'Rings neutral' },
      { n: 3, s: 'I can hold a top support for 30s, unassisted', p: 'Rings neutral' },
      { n: 4, s: 'I can hold a top support for 30s, unassisted, rings turned out', p: 'Palms forward' },
    ]},
];
