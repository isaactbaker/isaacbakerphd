import type {
  Patient,
  BehaviouralProfile,
  Intervention,
  HabitCard,
  WeightEntry,
  ChatMessage,
  ClinicalAlert,
  COMBQuestion,
  HabitCompletion,
} from '@/types';

// --- Sample Patient ---
export const samplePatient: Patient = {
  id: 'p-001',
  firstName: 'Sarah',
  lastName: 'Chen',
  email: 'sarah.chen@email.com',
  phone: '0412 345 678',
  dateOfBirth: '1988-03-15',
  tier: 'standard',
  enrolledAt: '2025-12-01',
  medicationStartDate: '2025-12-15',
  medicationPhase: 'consolidation',
  currentMedication: {
    name: 'Semaglutide (Ozempic)',
    dose: '1.0mg',
    frequency: 'Weekly',
    startDate: '2025-12-15',
    nextInjectionDate: '2026-04-06',
  },
  riskScore: 28,
  isActive: true,
};

// --- COM-B Profile ---
export const sampleProfile: BehaviouralProfile = {
  id: 'bp-001',
  patientId: 'p-001',
  createdAt: '2025-12-01',
  scores: [
    { dimension: 'capability', subDimension: 'physical_capability', score: 7, blockers: ['Mild knee pain limits high-impact exercise'], strengths: ['Can cook basic meals', 'Has gym membership'] },
    { dimension: 'capability', subDimension: 'psychological_capability', score: 5, blockers: ['Emotional eating under stress', 'Poor portion awareness'], strengths: ['Good nutrition knowledge', 'Understands medication mechanism'] },
    { dimension: 'opportunity', subDimension: 'physical_opportunity', score: 6, blockers: ['Works from home — constant pantry access', 'Partner orders takeaway frequently'], strengths: ['Lives near fresh food market', 'Has well-equipped kitchen'] },
    { dimension: 'opportunity', subDimension: 'social_opportunity', score: 4, blockers: ['Partner not supportive of dietary changes', 'Work lunches involve fast food'], strengths: ['Close friend also on weight management journey'] },
    { dimension: 'motivation', subDimension: 'reflective_motivation', score: 8, blockers: ['Low confidence from past failed attempts'], strengths: ['Strong rational desire to change', 'Health scare motivated action'] },
    { dimension: 'motivation', subDimension: 'automatic_motivation', score: 4, blockers: ['Identity: "I\'ve always been the big one in my family"', 'Automatic snacking while watching TV'], strengths: ['Beginning to see self as "health-conscious"'] },
  ],
  habitLoops: [
    { cue: 'Stress at work (3pm)', routine: 'Walks to pantry for biscuits/chips', reward: 'Temporary comfort and distraction', frequency: 'daily', isTargetForChange: true },
    { cue: 'Partner orders UberEats after 8pm', routine: 'Joins in ordering takeaway', reward: 'Social bonding, convenience', frequency: 'weekly', isTargetForChange: true },
    { cue: 'Watching TV after dinner', routine: 'Automatic snacking (chocolate, crisps)', reward: 'Oral stimulation, habit', frequency: 'daily', isTargetForChange: true },
  ],
  environmentalTriggers: ['Biscuit tin on kitchen counter', 'UberEats app on phone home screen', 'Snack drawer at eye level in pantry', 'No meal prep routine established'],
  motivationalGaps: ['Identity still tied to "big person" narrative', 'Low self-efficacy from 4 previous failed diets', 'Automatic eating patterns override conscious intent'],
  identityNarrative: 'Sarah sees herself as someone who has "always struggled with weight." She identifies strongly with her family\'s relationship with food — large meals are love. She\'s beginning to shift toward seeing herself as someone who makes deliberate food choices, but the old identity is deeply ingrained.',
  summary: 'Sarah\'s primary blockers are social opportunity (unsupportive partner, work food culture) and automatic motivation (identity, unconscious eating). Her physical capability and reflective motivation are strengths to build on. Protocol should prioritise environmental restructuring, implementation intentions for high-risk moments, and progressive identity reinforcement.',
};

// --- Active Interventions ---
export const sampleInterventions: Intervention[] = [
  {
    id: 'int-001', patientId: 'p-001', type: 'implementation_intention',
    title: 'Evening Takeaway Defence', description: 'When your partner suggests ordering UberEats after 8pm, you\'ll suggest eating the meal you prepped on Sunday instead.',
    actionPrompt: 'Tonight, if takeaway comes up, suggest your prepped meal. Tap to confirm your plan.',
    cue: 'Partner suggests ordering UberEats after 8pm', response: 'Suggest eating the pre-prepared meal from Sunday meal prep',
    difficulty: 3, scheduledFor: '2026-04-03', status: 'active', medicationPhase: 'consolidation', targetCOMBDimension: 'opportunity',
  },
  {
    id: 'int-002', patientId: 'p-001', type: 'habit_stack',
    title: 'Morning Weigh-In Stack', description: 'After making your morning coffee, step on the scale.',
    actionPrompt: 'After your morning coffee, weigh yourself. It takes 10 seconds.',
    difficulty: 1, scheduledFor: '2026-04-03', status: 'active', medicationPhase: 'consolidation', targetCOMBDimension: 'capability',
  },
  {
    id: 'int-003', patientId: 'p-001', type: 'environmental_restructure',
    title: 'Pantry Reset', description: 'Move snacks from eye-level shelf to the highest cupboard. Move fruit to the counter where the biscuit tin was.',
    actionPrompt: 'This weekend: move the biscuit tin to the top shelf. Put a fruit bowl where it was. Take a photo when done.',
    difficulty: 2, scheduledFor: '2026-04-05', status: 'pending', medicationPhase: 'consolidation', targetCOMBDimension: 'opportunity',
  },
  {
    id: 'int-004', patientId: 'p-001', type: 'identity_reinforcement',
    title: 'Identity Journal', description: 'Reflect on a moment today where you made a choice that the "new you" would make.',
    actionPrompt: 'Before bed tonight, write one sentence: "Today I was someone who..." Complete it with a healthy choice you made.',
    difficulty: 2, scheduledFor: '2026-04-03', status: 'active', medicationPhase: 'consolidation', targetCOMBDimension: 'motivation',
  },
  {
    id: 'int-005', patientId: 'p-001', type: 'graded_task',
    title: 'Meal Prep Level 2', description: 'Prepare lunches for 3 days this week. You\'ve been nailing 2 days — time to level up.',
    actionPrompt: 'On Sunday, prep lunches for Monday, Tuesday, and Wednesday. You\'ve got this — you\'ve done 2 days consistently for a month.',
    difficulty: 3, scheduledFor: '2026-04-06', status: 'pending', medicationPhase: 'consolidation', targetCOMBDimension: 'capability',
  },
  {
    id: 'int-006', patientId: 'p-001', type: 'implementation_intention',
    title: '3pm Stress Swap', description: 'When you feel the 3pm stress urge, walk to the kitchen and make a herbal tea instead of reaching for biscuits.',
    actionPrompt: 'At 3pm today, when the urge hits: stand up, fill the kettle, make a peppermint tea. Tap when done.',
    cue: 'Feeling stressed at 3pm, urge to snack', response: 'Make a herbal tea and take 5 deep breaths',
    difficulty: 3, scheduledFor: '2026-04-03', status: 'active', medicationPhase: 'consolidation', targetCOMBDimension: 'capability',
  },
];

// --- Habit Cards ---
export const sampleHabits: HabitCard[] = [
  { id: 'h-001', patientId: 'p-001', interventionId: 'int-002', title: 'Morning Weigh-In', description: 'Weigh yourself after morning coffee', type: 'habit_stack', streak: 23, totalCompletions: 45, automaticityScore: 7, isActive: true, createdAt: '2026-01-15' },
  { id: 'h-002', patientId: 'p-001', interventionId: 'int-006', title: '3pm Tea Swap', description: 'Herbal tea instead of snacking at 3pm', type: 'implementation_intention', streak: 8, totalCompletions: 28, automaticityScore: 4, isActive: true, createdAt: '2026-02-01' },
  { id: 'h-003', patientId: 'p-001', interventionId: 'int-005', title: 'Sunday Meal Prep', description: 'Prep lunches for the week ahead', type: 'graded_task', streak: 6, totalCompletions: 12, automaticityScore: 5, isActive: true, createdAt: '2026-02-15' },
  { id: 'h-004', patientId: 'p-001', interventionId: 'int-004', title: 'Identity Journal', description: 'Write "Today I was someone who..." before bed', type: 'identity_reinforcement', streak: 3, totalCompletions: 18, automaticityScore: 3, isActive: true, createdAt: '2026-02-20' },
  { id: 'h-005', patientId: 'p-001', interventionId: 'int-001', title: 'Evening Meal Plan', description: 'Eat prepped meal instead of takeaway', type: 'implementation_intention', streak: 4, totalCompletions: 15, automaticityScore: 4, isActive: true, createdAt: '2026-03-01' },
];

// --- Weight Entries (30 days, 92kg -> 85kg) ---
export const sampleWeightEntries: WeightEntry[] = Array.from({ length: 30 }, (_, i) => {
  const date = new Date('2026-03-05');
  date.setDate(date.getDate() + i);
  const baseWeight = 92 - (i * 0.23) + (Math.random() * 0.6 - 0.3);
  return {
    id: `w-${String(i + 1).padStart(3, '0')}`,
    patientId: 'p-001',
    date: date.toISOString().split('T')[0],
    weight: Math.round(baseWeight * 10) / 10,
  };
});

// --- Habit Completions ---
export const sampleCompletions: HabitCompletion[] = Array.from({ length: 60 }, (_, i) => {
  const date = new Date('2026-03-05');
  date.setDate(date.getDate() + Math.floor(i / 2));
  const habitIds = ['h-001', 'h-002', 'h-003', 'h-004', 'h-005'];
  return {
    id: `hc-${String(i + 1).padStart(3, '0')}`,
    habitId: habitIds[i % 5],
    date: date.toISOString().split('T')[0],
    completed: Math.random() > 0.2,
    automaticityRating: Math.floor(Math.random() * 3) + 3,
  };
});

// --- Chat Messages ---
export const sampleChatMessages: ChatMessage[] = [
  { id: 'c-001', patientId: 'p-001', role: 'patient', content: "I'm going to a work dinner tonight and I'm worried about overeating.", timestamp: '2026-04-02T14:30:00Z' },
  { id: 'c-002', patientId: 'p-001', role: 'ai_coach', content: "I understand the concern, Sarah. Let's make a plan. Based on your profile, social eating is a trigger for you. Here's your if-then plan for tonight:\n\n**If** the menu arrives → **Then** choose a protein + salad option before looking at anything else.\n**If** someone suggests sharing dishes → **Then** say \"I'll grab my own, thanks — I'm being mindful of what works for me.\"\n**If** you feel the urge to order dessert → **Then** order a herbal tea instead and enjoy the conversation.\n\nRemember: you're someone who makes deliberate food choices. This dinner doesn't define your week — it's one meal.", timestamp: '2026-04-02T14:31:00Z' },
  { id: 'c-003', patientId: 'p-001', role: 'patient', content: 'That helps! The "choose protein + salad first" trick is good — stops me from even looking at the pasta section.', timestamp: '2026-04-02T14:35:00Z' },
  { id: 'c-004', patientId: 'p-001', role: 'ai_coach', content: "Exactly — it's about removing the decision, not relying on willpower. Let me know how it goes tonight. You've handled 3 work dinners well in the past month. You've got this.", timestamp: '2026-04-02T14:36:00Z' },
  { id: 'c-005', patientId: 'p-001', role: 'patient', content: 'I missed my injection this week — totally forgot on Tuesday.', timestamp: '2026-04-03T09:15:00Z' },
  { id: 'c-006', patientId: 'p-001', role: 'ai_coach', content: "No stress — this happens. Looking at your history, this is the first missed dose in 3 months, so it's not a pattern.\n\n**What to do:** Take your injection today instead. Then resume your normal Tuesday schedule next week. Missing one dose won't significantly impact your progress.\n\nIf you find yourself forgetting more often, we can add a reminder to your habit stack. Would you like me to set that up?", timestamp: '2026-04-03T09:16:00Z' },
  { id: 'c-007', patientId: 'p-001', role: 'patient', content: "I've been really struggling with motivation lately. The weight loss has slowed down and I feel like nothing's changing.", timestamp: '2026-04-03T11:00:00Z' },
  { id: 'c-008', patientId: 'p-001', role: 'ai_coach', content: "I hear you, Sarah. Let me show you something your feelings might be missing:\n\n📊 **Your actual data:**\n- You've lost 7kg in 3.5 months\n- Your meal prep habit is at 87% consistency\n- Your automaticity scores are climbing — morning weigh-in is now a 7/10 (almost automatic)\n- You've completed 45 of your target behaviours\n\nWeight loss naturally slows in months 3-6. This is **consolidation phase** — the habits you're building now are what will keep the weight off when you eventually reduce medication.\n\nHere's the reframe: you're not \"just\" losing weight slowly. You're becoming someone who lives differently. The scale will catch up to the behaviour change.\n\n*You're someone who preps meals, weighs in daily, and chooses tea over biscuits. That person didn't exist 4 months ago.*", timestamp: '2026-04-03T11:02:00Z' },
];

// --- Clinical Alerts ---
export const sampleAlerts: ClinicalAlert[] = [
  { id: 'a-001', patientId: 'p-003', type: 'missed_medication', severity: 'high', message: 'Tom Williams has missed 2 consecutive medication doses', createdAt: '2026-04-02T08:00:00Z' },
  { id: 'a-002', patientId: 'p-001', type: 'weight_plateau', severity: 'medium', message: 'Sarah Chen — weight plateau for 3 weeks (hovering at 85.2-85.8kg)', createdAt: '2026-04-01T10:00:00Z' },
  { id: 'a-003', patientId: 'p-005', type: 'declining_engagement', severity: 'medium', message: 'Lisa Park — declining app engagement, last login 5 days ago', createdAt: '2026-04-02T14:00:00Z' },
  { id: 'a-004', patientId: 'p-006', type: 'emotional_distress', severity: 'high', message: 'David Kumar — emotional distress signals detected in recent journal entries', createdAt: '2026-04-03T06:00:00Z' },
  { id: 'a-005', patientId: 'p-004', type: 'weight_regain', severity: 'medium', message: 'Michelle Torres — 1.5kg weight increase over past 2 weeks', createdAt: '2026-04-02T12:00:00Z' },
];

// --- All Patients (for clinical dashboard) ---
export const allPatients: Patient[] = [
  samplePatient,
  { id: 'p-002', firstName: 'James', lastName: 'Morrison', email: 'james.m@email.com', phone: '0423 456 789', dateOfBirth: '1975-08-22', tier: 'concierge', enrolledAt: '2025-11-15', medicationStartDate: '2025-11-20', medicationPhase: 'consolidation', currentMedication: { name: 'Semaglutide (Ozempic)', dose: '1.7mg', frequency: 'Weekly', startDate: '2025-11-20' }, riskScore: 15, isActive: true },
  { id: 'p-003', firstName: 'Tom', lastName: 'Williams', email: 'tom.w@email.com', phone: '0434 567 890', dateOfBirth: '1992-01-10', tier: 'standard', enrolledAt: '2026-01-10', medicationStartDate: '2026-01-15', medicationPhase: 'peak_effect', currentMedication: { name: 'Tirzepatide (Mounjaro)', dose: '5mg', frequency: 'Weekly', startDate: '2026-01-15' }, riskScore: 72, isActive: true },
  { id: 'p-004', firstName: 'Michelle', lastName: 'Torres', email: 'michelle.t@email.com', phone: '0445 678 901', dateOfBirth: '1985-11-30', tier: 'standard', enrolledAt: '2026-02-01', medicationStartDate: '2026-02-10', medicationPhase: 'peak_effect', riskScore: 55, isActive: true },
  { id: 'p-005', firstName: 'Lisa', lastName: 'Park', email: 'lisa.p@email.com', phone: '0456 789 012', dateOfBirth: '1990-06-18', tier: 'standard', enrolledAt: '2025-10-01', medicationStartDate: '2025-10-15', medicationPhase: 'taper_planning', riskScore: 62, isActive: true },
  { id: 'p-006', firstName: 'David', lastName: 'Kumar', email: 'david.k@email.com', phone: '0467 890 123', dateOfBirth: '1983-04-05', tier: 'standard', enrolledAt: '2026-01-20', medicationStartDate: '2026-02-01', medicationPhase: 'peak_effect', riskScore: 78, isActive: true },
  { id: 'p-007', firstName: 'Angela', lastName: 'Webb', email: 'angela.w@email.com', phone: '0478 901 234', dateOfBirth: '1979-09-12', tier: 'concierge', enrolledAt: '2025-12-15', medicationStartDate: '2025-12-20', medicationPhase: 'consolidation', riskScore: 20, isActive: true },
  { id: 'p-008', firstName: 'Ryan', lastName: 'O\'Brien', email: 'ryan.ob@email.com', phone: '0489 012 345', dateOfBirth: '1995-02-28', tier: 'standard', enrolledAt: '2026-03-01', medicationStartDate: '2026-03-10', medicationPhase: 'peak_effect', riskScore: 35, isActive: true },
];

// --- COM-B Assessment Questions ---
export const combQuestions: COMBQuestion[] = [
  // Physical Capability
  { id: 'q-pc-1', dimension: 'capability', subDimension: 'physical_capability', question: 'How confident are you in preparing a healthy meal from scratch?', type: 'scale', helpText: '1 = not at all confident, 10 = very confident' },
  { id: 'q-pc-2', dimension: 'capability', subDimension: 'physical_capability', question: 'Do you have any physical limitations that affect your ability to exercise?', type: 'multiple_choice', options: ['No limitations', 'Mild limitations (e.g., joint pain)', 'Moderate limitations (e.g., mobility issues)', 'Significant limitations (e.g., chronic condition)'] },
  { id: 'q-pc-3', dimension: 'capability', subDimension: 'physical_capability', question: 'How would you rate your current fitness level?', type: 'scale', helpText: '1 = very unfit, 10 = very fit' },
  // Psychological Capability
  { id: 'q-psy-1', dimension: 'capability', subDimension: 'psychological_capability', question: 'How well do you understand what a healthy portion size looks like?', type: 'scale', helpText: '1 = no idea, 10 = very confident' },
  { id: 'q-psy-2', dimension: 'capability', subDimension: 'psychological_capability', question: 'When stressed, how likely are you to eat for comfort rather than hunger?', type: 'scale', helpText: '1 = never, 10 = almost always' },
  { id: 'q-psy-3', dimension: 'capability', subDimension: 'psychological_capability', question: 'Can you usually identify whether you\'re eating from hunger or emotion?', type: 'scale', helpText: '1 = rarely, 10 = almost always' },
  { id: 'q-psy-4', dimension: 'capability', subDimension: 'psychological_capability', question: 'How much do you know about how GLP-1 medications work?', type: 'scale', helpText: '1 = nothing, 10 = very well informed' },
  // Physical Opportunity
  { id: 'q-po-1', dimension: 'opportunity', subDimension: 'physical_opportunity', question: 'Who do you live with?', type: 'multiple_choice', options: ['Alone', 'With a partner', 'With family (including children)', 'Share house / housemates'] },
  { id: 'q-po-2', dimension: 'opportunity', subDimension: 'physical_opportunity', question: 'Where do you primarily work?', type: 'multiple_choice', options: ['From home', 'In an office', 'Hybrid (home + office)', 'Physical/outdoor work', 'Not currently working'] },
  { id: 'q-po-3', dimension: 'opportunity', subDimension: 'physical_opportunity', question: 'How would you rate your access to fresh food and groceries?', type: 'scale', helpText: '1 = very limited, 10 = excellent access' },
  { id: 'q-po-4', dimension: 'opportunity', subDimension: 'physical_opportunity', question: 'How many times per week do you eat takeaway or delivered food?', type: 'scale', helpText: 'Enter a number from 0 to 14' },
  // Social Opportunity
  { id: 'q-so-1', dimension: 'opportunity', subDimension: 'social_opportunity', question: 'How supportive are the people around you of your health goals?', type: 'scale', helpText: '1 = not supportive, 10 = very supportive' },
  { id: 'q-so-2', dimension: 'opportunity', subDimension: 'social_opportunity', question: 'How often do social situations lead you to overeat or make unhealthy choices?', type: 'scale', helpText: '1 = rarely, 10 = almost always' },
  { id: 'q-so-3', dimension: 'opportunity', subDimension: 'social_opportunity', question: 'Do you have someone who would support you through this program?', type: 'multiple_choice', options: ['Yes, definitely', 'Maybe — I\'d need to ask', 'No, I\'d be doing this alone'] },
  // Reflective Motivation
  { id: 'q-rm-1', dimension: 'motivation', subDimension: 'reflective_motivation', question: 'How important is changing your weight and health to you right now?', type: 'scale', helpText: '1 = not very important, 10 = the most important thing' },
  { id: 'q-rm-2', dimension: 'motivation', subDimension: 'reflective_motivation', question: 'How confident are you that you can change your eating habits long-term?', type: 'scale', helpText: '1 = not confident at all, 10 = very confident' },
  { id: 'q-rm-3', dimension: 'motivation', subDimension: 'reflective_motivation', question: 'How many times have you attempted to lose weight in the past?', type: 'multiple_choice', options: ['Never', '1-2 times', '3-5 times', 'More than 5 times', 'I\'ve lost count'] },
  { id: 'q-rm-4', dimension: 'motivation', subDimension: 'reflective_motivation', question: 'What is your primary reason for wanting to change?', type: 'free_text', helpText: 'Take your time with this one — there\'s no wrong answer.' },
  // Automatic Motivation
  { id: 'q-am-1', dimension: 'motivation', subDimension: 'automatic_motivation', question: 'Which statement best describes your relationship with your weight?', type: 'multiple_choice', options: ['I\'ve always been bigger — it\'s just who I am', 'I used to be fit but let myself go over time', 'My weight crept up gradually without me noticing', 'I\'ve yo-yoed my whole life — up and down constantly'] },
  { id: 'q-am-2', dimension: 'motivation', subDimension: 'automatic_motivation', question: 'How often do you find yourself eating without consciously deciding to?', type: 'scale', helpText: '1 = rarely, 10 = very often' },
  { id: 'q-am-3', dimension: 'motivation', subDimension: 'automatic_motivation', question: 'Do you see yourself as someone who lives a healthy lifestyle?', type: 'scale', helpText: '1 = not at all, 10 = absolutely' },
  { id: 'q-am-4', dimension: 'motivation', subDimension: 'automatic_motivation', question: 'Complete this sentence: "I am someone who..."', type: 'free_text', helpText: 'Write the first thing that comes to mind about your relationship with food and health.' },
];
