// ============================================================
// The Behaviour Change Engine - Core Type Definitions
// ============================================================

// --- COM-B Model Types ---

export type COMBDimension = 'capability' | 'opportunity' | 'motivation';
export type COMBSubDimension =
  | 'physical_capability'
  | 'psychological_capability'
  | 'physical_opportunity'
  | 'social_opportunity'
  | 'reflective_motivation'
  | 'automatic_motivation';

export interface COMBScore {
  dimension: COMBDimension;
  subDimension: COMBSubDimension;
  score: number; // 1-10
  blockers: string[];
  strengths: string[];
}

export interface BehaviouralProfile {
  id: string;
  patientId: string;
  createdAt: string;
  scores: COMBScore[];
  habitLoops: HabitLoop[];
  environmentalTriggers: string[];
  motivationalGaps: string[];
  identityNarrative: string;
  summary: string;
}

export interface HabitLoop {
  cue: string;
  routine: string;
  reward: string;
  frequency: 'daily' | 'weekly' | 'situational';
  isTargetForChange: boolean;
}

// --- Patient Types ---

export type PatientTier = 'standard' | 'concierge' | 'corporate';

export type MedicationPhase =
  | 'pre_medication'
  | 'peak_effect'        // Months 1-3
  | 'consolidation'      // Months 3-6
  | 'taper_planning'     // Months 6-12
  | 'post_medication';   // Maintenance

export interface Patient {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  tier: PatientTier;
  enrolledAt: string;
  medicationStartDate?: string;
  medicationPhase: MedicationPhase;
  currentMedication?: Medication;
  profile?: BehaviouralProfile;
  riskScore: number; // 0-100, AI-generated
  isActive: boolean;
}

export interface Medication {
  name: string;
  dose: string;
  frequency: string;
  startDate: string;
  nextInjectionDate?: string;
}

// --- Intervention Types ---

export type InterventionType =
  | 'implementation_intention'  // if-then plans
  | 'habit_stack'               // attach to existing habits
  | 'environmental_restructure' // change environment
  | 'identity_reinforcement'    // reframe self-concept
  | 'graded_task'               // progressive difficulty
  | 'education'                 // psychoeducation
  | 'relapse_prevention';       // high-risk situation planning

export type InterventionStatus = 'pending' | 'active' | 'completed' | 'skipped' | 'failed';

export interface Intervention {
  id: string;
  patientId: string;
  type: InterventionType;
  title: string;
  description: string;
  actionPrompt: string;       // What the patient sees
  cue?: string;               // For implementation intentions
  response?: string;          // For implementation intentions
  difficulty: number;         // 1-5
  scheduledFor: string;       // ISO date
  status: InterventionStatus;
  completedAt?: string;
  medicationPhase: MedicationPhase;
  targetCOMBDimension: COMBDimension;
}

// --- Habit Tracking ---

export interface HabitCard {
  id: string;
  patientId: string;
  interventionId: string;
  title: string;
  description: string;
  type: InterventionType;
  streak: number;
  totalCompletions: number;
  automaticityScore: number; // 1-10: "how much did you have to think about this?"
  isActive: boolean;
  createdAt: string;
}

export interface HabitCompletion {
  id: string;
  habitId: string;
  date: string;
  completed: boolean;
  automaticityRating?: number; // 1-5
  notes?: string;
}

// --- Weight & Biomarker Tracking ---

export interface WeightEntry {
  id: string;
  patientId: string;
  date: string;
  weight: number; // kg
  notes?: string;
  photoUrl?: string;
}

export interface BiomarkerResult {
  id: string;
  patientId: string;
  date: string;
  type: 'lipids' | 'hba1c' | 'liver_function' | 'thyroid' | 'metabolic_panel' | 'dexa';
  values: Record<string, number>;
  notes?: string;
}

// --- Meal Tracking (Simple) ---

export type MealType = 'home_cooked' | 'takeaway' | 'restaurant' | 'skipped' | 'meal_prep';

export interface MealEntry {
  id: string;
  patientId: string;
  date: string;
  mealTime: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  type: MealType;
  photoUrl?: string;
  aiAnalysis?: string;
}

// --- Clinical Types ---

export interface Consult {
  id: string;
  patientId: string;
  clinicianId: string;
  scheduledAt: string;
  type: 'initial' | 'follow_up' | 'strategy_session' | 'nurse_check_in';
  status: 'scheduled' | 'completed' | 'cancelled' | 'no_show';
  notes?: string;
  duration: number; // minutes
}

export interface ClinicalAlert {
  id: string;
  patientId: string;
  type: 'missed_medication' | 'weight_plateau' | 'declining_engagement' | 'emotional_distress' | 'weight_regain' | 'missed_consult';
  severity: 'low' | 'medium' | 'high';
  message: string;
  createdAt: string;
  resolvedAt?: string;
  resolvedBy?: string;
}

// --- Journaling ---

export interface JournalEntry {
  id: string;
  patientId: string;
  date: string;
  prompt: string;
  response: string;
  sentiment?: 'positive' | 'neutral' | 'negative' | 'distressed';
  identityThemes?: string[];
}

// --- Chat / AI Coaching ---

export interface ChatMessage {
  id: string;
  patientId: string;
  role: 'patient' | 'ai_coach' | 'clinician';
  content: string;
  timestamp: string;
  escalatedToHuman?: boolean;
}

// --- Corporate/B2B Types ---

export interface CorporateProgram {
  id: string;
  companyName: string;
  enrolledEmployees: number;
  startDate: string;
  aggregateMetrics: {
    avgWeightChange: number;
    engagementRate: number;
    activeAt3Months: number;
    activeAt6Months: number;
    npsScore: number;
  };
}

// --- Eligibility Quiz ---

export interface EligibilityAnswer {
  questionId: string;
  answer: string | number | boolean;
}

export interface EligibilityResult {
  eligible: boolean;
  bmi?: number;
  reasons: string[];
  recommendedTier: PatientTier;
}

// --- Onboarding / COM-B Assessment ---

export interface COMBQuestion {
  id: string;
  dimension: COMBDimension;
  subDimension: COMBSubDimension;
  question: string;
  type: 'scale' | 'multiple_choice' | 'free_text';
  options?: string[];
  helpText?: string;
}

export interface COMBResponse {
  questionId: string;
  value: string | number;
}

// --- Progress & Behaviour Score ---

export interface BehaviourScore {
  overall: number;          // 0-100
  habitsAutomatic: number;  // % of target behaviours becoming automatic
  consistencyRate: number;  // % completion over last 4 weeks
  engagementScore: number;  // app interaction frequency
  trend: 'improving' | 'stable' | 'declining';
}

// --- Executive Briefing (Concierge) ---

export interface ExecutiveBriefing {
  id: string;
  patientId: string;
  month: string;
  weightTrend: { date: string; weight: number }[];
  bodyComposition?: { fatMass: number; leanMass: number; boneDensity: number };
  biomarkerSummary: string;
  behaviourProgress: string;
  clinicalNotes: string;
  recommendations: string[];
  generatedAt: string;
}
