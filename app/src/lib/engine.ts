import type {
  BehaviouralProfile,
  MedicationPhase,
  Intervention,
  HabitCard,
  HabitCompletion,
  WeightEntry,
  Patient,
  BehaviourScore,
  COMBScore,
  COMBResponse,
  COMBQuestion,
  COMBSubDimension,
  InterventionType,
} from '@/types';

/**
 * Core Behaviour Change Engine
 * Implements adaptive intervention generation, risk prediction,
 * COM-B scoring, and behaviour score calculation.
 */

// --- Intervention Generation ---

const interventionTemplates: Record<MedicationPhase, { types: InterventionType[]; difficultyRange: [number, number]; focus: string }> = {
  pre_medication: {
    types: ['education', 'environmental_restructure'],
    difficultyRange: [1, 2],
    focus: 'Foundation building before medication starts',
  },
  peak_effect: {
    types: ['implementation_intention', 'habit_stack', 'environmental_restructure', 'graded_task'],
    difficultyRange: [1, 3],
    focus: 'Install foundational habits while medication suppresses appetite',
  },
  consolidation: {
    types: ['implementation_intention', 'habit_stack', 'identity_reinforcement', 'graded_task'],
    difficultyRange: [2, 4],
    focus: 'Reinforce habits and build identity while behaviours consolidate',
  },
  taper_planning: {
    types: ['relapse_prevention', 'identity_reinforcement', 'implementation_intention'],
    difficultyRange: [3, 5],
    focus: 'Build relapse prevention plans and strengthen autonomous motivation',
  },
  post_medication: {
    types: ['relapse_prevention', 'identity_reinforcement'],
    difficultyRange: [3, 5],
    focus: 'Maintain habits independently and prevent relapse',
  },
};

export function generateInterventions(
  profile: BehaviouralProfile,
  phase: MedicationPhase
): Omit<Intervention, 'id' | 'patientId' | 'scheduledFor' | 'status'>[] {
  const template = interventionTemplates[phase];
  const weakestDimensions = [...profile.scores]
    .sort((a, b) => a.score - b.score)
    .slice(0, 3);

  const interventions: Omit<Intervention, 'id' | 'patientId' | 'scheduledFor' | 'status'>[] = [];

  for (const dim of weakestDimensions) {
    for (const type of template.types) {
      if (interventions.length >= 5) break;

      const intervention = createIntervention(type, dim, profile, template.difficultyRange);
      if (intervention) interventions.push(intervention);
    }
  }

  return interventions;
}

function createIntervention(
  type: InterventionType,
  targetDim: COMBScore,
  profile: BehaviouralProfile,
  difficultyRange: [number, number]
): Omit<Intervention, 'id' | 'patientId' | 'scheduledFor' | 'status'> | null {
  const difficulty = Math.min(
    difficultyRange[1],
    Math.max(difficultyRange[0], Math.ceil((10 - targetDim.score) / 2))
  );

  const blocker = targetDim.blockers[0] || 'general improvement';

  const templates: Record<InterventionType, () => { title: string; description: string; actionPrompt: string; cue?: string; response?: string }> = {
    implementation_intention: () => {
      const trigger = profile.environmentalTriggers[0] || 'a challenging moment';
      return {
        title: `If-Then Plan: ${blocker.slice(0, 30)}`,
        description: `Create a specific plan to handle: ${blocker}`,
        actionPrompt: `When you encounter ${trigger}, you will [your planned response]. Tap to set your plan.`,
        cue: trigger,
        response: 'Your pre-committed healthy alternative',
      };
    },
    habit_stack: () => ({
      title: `Habit Stack: Build on existing routine`,
      description: `Attach a new healthy behaviour to something you already do every day.`,
      actionPrompt: `After your existing routine, add this new 2-minute behaviour. Tap to confirm you did it.`,
    }),
    environmental_restructure: () => ({
      title: `Environment Change: Remove friction`,
      description: `Modify your physical environment to make healthy choices easier: ${blocker}`,
      actionPrompt: `This week, make one change to your environment that removes a trigger. Take a photo when done.`,
    }),
    identity_reinforcement: () => ({
      title: `Identity Reflection`,
      description: `Strengthen your self-concept as someone who makes healthy choices.`,
      actionPrompt: `Before bed, complete this sentence: "Today I was someone who..." Write about a healthy choice you made.`,
    }),
    graded_task: () => ({
      title: `Step Up: Progressive Challenge`,
      description: `A slightly harder version of a behaviour you've been building.`,
      actionPrompt: `This week, increase your target by one step. You've proven you can do the current level.`,
    }),
    education: () => ({
      title: `Understanding Your Journey`,
      description: `Learn about how your medication and behaviour change work together.`,
      actionPrompt: `Read today's 2-minute education piece about your current phase.`,
    }),
    relapse_prevention: () => ({
      title: `High-Risk Situation Plan`,
      description: `Build a specific plan for a situation that could trigger old habits.`,
      actionPrompt: `Identify your highest-risk situation this week and create an if-then plan for it.`,
    }),
  };

  const gen = templates[type]();
  return {
    type,
    title: gen.title,
    description: gen.description,
    actionPrompt: gen.actionPrompt,
    cue: gen.cue,
    response: gen.response,
    difficulty,
    medicationPhase: profile.scores[0] ? 'consolidation' : 'peak_effect',
    targetCOMBDimension: targetDim.dimension,
  };
}

// --- Behaviour Score Calculation ---

export function calculateBehaviourScore(
  habits: HabitCard[],
  completions: HabitCompletion[]
): BehaviourScore {
  if (habits.length === 0) {
    return { overall: 0, habitsAutomatic: 0, consistencyRate: 0, engagementScore: 0, trend: 'stable' };
  }

  // Automaticity: % of habits scoring >= 7 on automaticity
  const automaticHabits = habits.filter(h => h.automaticityScore >= 7).length;
  const habitsAutomatic = Math.round((automaticHabits / habits.length) * 100);

  // Consistency: completion rate over last 28 days
  const fourWeeksAgo = new Date();
  fourWeeksAgo.setDate(fourWeeksAgo.getDate() - 28);
  const recentCompletions = completions.filter(
    c => new Date(c.date) >= fourWeeksAgo
  );
  const completedCount = recentCompletions.filter(c => c.completed).length;
  const consistencyRate = recentCompletions.length > 0
    ? Math.round((completedCount / recentCompletions.length) * 100)
    : 0;

  // Engagement: based on total completions relative to expected
  const avgCompletionsPerHabit = habits.reduce((sum, h) => sum + h.totalCompletions, 0) / habits.length;
  const engagementScore = Math.min(100, Math.round(avgCompletionsPerHabit * 3));

  // Overall: weighted composite
  const overall = Math.round(
    habitsAutomatic * 0.3 +
    consistencyRate * 0.4 +
    engagementScore * 0.3
  );

  // Trend: compare last 2 weeks vs previous 2 weeks
  const twoWeeksAgo = new Date();
  twoWeeksAgo.setDate(twoWeeksAgo.getDate() - 14);
  const recentHalf = completions.filter(c => new Date(c.date) >= twoWeeksAgo && c.completed).length;
  const olderHalf = completions.filter(c => new Date(c.date) >= fourWeeksAgo && new Date(c.date) < twoWeeksAgo && c.completed).length;

  let trend: 'improving' | 'stable' | 'declining' = 'stable';
  if (recentHalf > olderHalf * 1.15) trend = 'improving';
  else if (recentHalf < olderHalf * 0.85) trend = 'declining';

  return { overall, habitsAutomatic, consistencyRate, engagementScore, trend };
}

// --- Risk Score Calculation ---

export function calculateRiskScore(
  patient: Patient,
  habits: HabitCard[],
  weights: WeightEntry[]
): number {
  let risk = 0;

  // Weight trend risk: gaining or plateauing increases risk
  if (weights.length >= 7) {
    const recent = weights.slice(-7);
    const older = weights.slice(-14, -7);
    if (older.length > 0) {
      const recentAvg = recent.reduce((s, w) => s + w.weight, 0) / recent.length;
      const olderAvg = older.reduce((s, w) => s + w.weight, 0) / older.length;
      if (recentAvg > olderAvg) risk += 25; // gaining weight
      else if (Math.abs(recentAvg - olderAvg) < 0.3) risk += 10; // plateau
    }
  }

  // Engagement risk: low streaks or automaticity
  const avgStreak = habits.length > 0
    ? habits.reduce((s, h) => s + h.streak, 0) / habits.length
    : 0;
  if (avgStreak < 3) risk += 20;
  else if (avgStreak < 7) risk += 10;

  const avgAutomaticity = habits.length > 0
    ? habits.reduce((s, h) => s + h.automaticityScore, 0) / habits.length
    : 0;
  if (avgAutomaticity < 3) risk += 15;
  else if (avgAutomaticity < 5) risk += 5;

  // Medication phase risk: taper planning is inherently higher risk
  if (patient.medicationPhase === 'taper_planning') risk += 15;
  else if (patient.medicationPhase === 'post_medication') risk += 20;

  // No recent weight entries = higher risk (disengagement signal)
  if (weights.length > 0) {
    const lastEntry = new Date(weights[weights.length - 1].date);
    const daysSince = (Date.now() - lastEntry.getTime()) / (1000 * 60 * 60 * 24);
    if (daysSince > 7) risk += 20;
    else if (daysSince > 3) risk += 5;
  } else {
    risk += 25;
  }

  return Math.min(100, Math.max(0, risk));
}

// --- Next Intervention ---

export function getNextIntervention(interventions: Intervention[]): Intervention | null {
  const today = new Date().toISOString().split('T')[0];
  const active = interventions
    .filter(i => i.status === 'active' && i.scheduledFor <= today)
    .sort((a, b) => a.difficulty - b.difficulty);
  return active[0] || interventions.find(i => i.status === 'pending') || null;
}

// --- Adaptive Difficulty ---

export function adjustDifficulty(
  habit: HabitCard,
  recentCompletions: HabitCompletion[]
): { newDifficulty: number; recommendation: string } {
  const last14 = recentCompletions.slice(-14);
  const completionRate = last14.length > 0
    ? last14.filter(c => c.completed).length / last14.length
    : 0;

  const avgAutomaticity = last14.length > 0
    ? last14.reduce((s, c) => s + (c.automaticityRating || 3), 0) / last14.length
    : 3;

  if (completionRate >= 0.85 && avgAutomaticity >= 6) {
    return {
      newDifficulty: Math.min(5, (habit.automaticityScore >= 7 ? 5 : 4)),
      recommendation: 'Ready to level up. Increase the challenge.',
    };
  } else if (completionRate < 0.5) {
    return {
      newDifficulty: Math.max(1, 2),
      recommendation: 'Struggling with current level. Dial back and rebuild momentum.',
    };
  }

  return {
    newDifficulty: 3,
    recommendation: 'On track. Maintain current difficulty.',
  };
}

// --- COM-B Assessment Scoring ---

export function scoreCOMBAssessment(
  responses: COMBResponse[],
  questions: COMBQuestion[]
): COMBScore[] {
  const subDimensions: COMBSubDimension[] = [
    'physical_capability', 'psychological_capability',
    'physical_opportunity', 'social_opportunity',
    'reflective_motivation', 'automatic_motivation',
  ];

  const dimensionMap: Record<COMBSubDimension, 'capability' | 'opportunity' | 'motivation'> = {
    physical_capability: 'capability',
    psychological_capability: 'capability',
    physical_opportunity: 'opportunity',
    social_opportunity: 'opportunity',
    reflective_motivation: 'motivation',
    automatic_motivation: 'motivation',
  };

  return subDimensions.map(subDim => {
    const dimQuestions = questions.filter(q => q.subDimension === subDim);
    const dimResponses = dimQuestions.map(q => {
      const resp = responses.find(r => r.questionId === q.id);
      return { question: q, response: resp };
    });

    // Calculate score (1-10)
    let totalScore = 0;
    let count = 0;
    const blockers: string[] = [];
    const strengths: string[] = [];

    for (const { question, response } of dimResponses) {
      if (!response) continue;

      if (question.type === 'scale') {
        const val = typeof response.value === 'number' ? response.value : parseInt(String(response.value), 10);
        if (!isNaN(val)) {
          // Invert score for negative indicators (stress eating, unconscious eating, social overeating)
          const isNegativeIndicator = question.id.includes('psy-2') || question.id.includes('am-2') || question.id.includes('so-2') || question.id.includes('po-4');
          const normalised = isNegativeIndicator ? (11 - val) : val;
          totalScore += normalised;
          count++;

          if (normalised <= 4) blockers.push(question.question);
          else if (normalised >= 7) strengths.push(question.question);
        }
      } else if (question.type === 'multiple_choice') {
        // Score based on option index (higher = worse for some, better for others)
        const optionIndex = question.options?.indexOf(String(response.value)) ?? 0;
        const score = Math.max(1, 10 - optionIndex * 2.5);
        totalScore += score;
        count++;
        if (score <= 4) blockers.push(question.question);
        else if (score >= 7) strengths.push(question.question);
      }
      // Free text doesn't contribute to numeric score but is captured for profile
    }

    const avgScore = count > 0 ? Math.round((totalScore / count) * 10) / 10 : 5;

    return {
      dimension: dimensionMap[subDim],
      subDimension: subDim,
      score: Math.min(10, Math.max(1, avgScore)),
      blockers,
      strengths,
    };
  });
}
