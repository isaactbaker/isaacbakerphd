import { type NextRequest } from 'next/server'
import type {
  COMBQuestion,
  COMBResponse,
  COMBScore,
  BehaviouralProfile,
  COMBDimension,
  COMBSubDimension,
} from '@/types'

const combQuestions: COMBQuestion[] = [
  // Physical Capability
  {
    id: 'q1',
    dimension: 'capability',
    subDimension: 'physical_capability',
    question: 'How confident are you in your ability to prepare a healthy meal from scratch?',
    type: 'scale',
    helpText: '1 = Not at all confident, 10 = Extremely confident',
  },
  {
    id: 'q2',
    dimension: 'capability',
    subDimension: 'physical_capability',
    question: 'How would you rate your current physical fitness level for regular exercise?',
    type: 'scale',
    helpText: '1 = Very low, 10 = Very high',
  },
  // Psychological Capability
  {
    id: 'q3',
    dimension: 'capability',
    subDimension: 'psychological_capability',
    question: 'How well do you understand which foods support your weight management goals?',
    type: 'scale',
    helpText: '1 = Not at all, 10 = Extremely well',
  },
  {
    id: 'q4',
    dimension: 'capability',
    subDimension: 'psychological_capability',
    question: 'When you feel an urge to eat something unhealthy, how able are you to pause and choose differently?',
    type: 'scale',
    helpText: '1 = Not at all able, 10 = Very able',
  },
  // Physical Opportunity
  {
    id: 'q5',
    dimension: 'opportunity',
    subDimension: 'physical_opportunity',
    question: 'How easy is it for you to access healthy food options in your daily environment?',
    type: 'scale',
    helpText: '1 = Very difficult, 10 = Very easy',
  },
  {
    id: 'q6',
    dimension: 'opportunity',
    subDimension: 'physical_opportunity',
    question: 'Do you have the time in your weekly schedule to prepare meals and exercise?',
    type: 'scale',
    helpText: '1 = No time at all, 10 = Plenty of time',
  },
  // Social Opportunity
  {
    id: 'q7',
    dimension: 'opportunity',
    subDimension: 'social_opportunity',
    question: 'How supportive are the people around you (family, friends, colleagues) of your health goals?',
    type: 'scale',
    helpText: '1 = Not supportive, 10 = Extremely supportive',
  },
  {
    id: 'q8',
    dimension: 'opportunity',
    subDimension: 'social_opportunity',
    question: 'How often do social situations (meals out, events) make it harder to stick to your goals?',
    type: 'scale',
    helpText: '1 = Almost always, 10 = Rarely',
  },
  // Reflective Motivation
  {
    id: 'q9',
    dimension: 'motivation',
    subDimension: 'reflective_motivation',
    question: 'How important is achieving a healthier weight to you personally right now?',
    type: 'scale',
    helpText: '1 = Not important, 10 = The most important thing',
  },
  {
    id: 'q10',
    dimension: 'motivation',
    subDimension: 'reflective_motivation',
    question: 'How confident are you that you can sustain healthy habits long-term, even after medication ends?',
    type: 'scale',
    helpText: '1 = Not confident, 10 = Extremely confident',
  },
  // Automatic Motivation
  {
    id: 'q11',
    dimension: 'motivation',
    subDimension: 'automatic_motivation',
    question: 'When stressed or bored, how strong is your automatic impulse to reach for food?',
    type: 'scale',
    helpText: '1 = Extremely strong impulse, 10 = No impulse at all',
  },
  {
    id: 'q12',
    dimension: 'motivation',
    subDimension: 'automatic_motivation',
    question: 'Do you see yourself as "someone who lives healthily", or does that feel like a different person?',
    type: 'multiple_choice',
    options: [
      'That feels like a completely different person',
      'I can sometimes see myself that way',
      'I am starting to identify as that person',
      'That is who I am',
    ],
  },
]

function scoreResponses(responses: COMBResponse[]): COMBScore[] {
  const questionMap = new Map(combQuestions.map((q) => [q.id, q]))
  const subDimensionScores = new Map<COMBSubDimension, number[]>()

  for (const response of responses) {
    const question = questionMap.get(response.questionId)
    if (!question) continue

    let numericValue: number
    if (question.type === 'multiple_choice' && question.options) {
      const index = question.options.indexOf(String(response.value))
      numericValue = index >= 0 ? Math.round(((index + 1) / question.options.length) * 10) : 5
    } else {
      numericValue = Number(response.value)
      if (isNaN(numericValue) || numericValue < 1 || numericValue > 10) {
        numericValue = 5
      }
    }

    const existing = subDimensionScores.get(question.subDimension) || []
    existing.push(numericValue)
    subDimensionScores.set(question.subDimension, existing)
  }

  const dimensionMap: Record<COMBSubDimension, COMBDimension> = {
    physical_capability: 'capability',
    psychological_capability: 'capability',
    physical_opportunity: 'opportunity',
    social_opportunity: 'opportunity',
    reflective_motivation: 'motivation',
    automatic_motivation: 'motivation',
  }

  const blockersBySubDimension: Record<COMBSubDimension, string[]> = {
    physical_capability: ['Limited cooking skills', 'Physical limitations restricting exercise'],
    psychological_capability: ['Low nutritional knowledge', 'Difficulty resisting impulses'],
    physical_opportunity: ['Limited access to healthy food', 'Time constraints'],
    social_opportunity: ['Unsupportive social circle', 'Social eating pressure'],
    reflective_motivation: ['Low perceived importance', 'Low long-term confidence'],
    automatic_motivation: ['Strong stress-eating impulse', 'Weak health identity'],
  }

  const strengthsBySubDimension: Record<COMBSubDimension, string[]> = {
    physical_capability: ['Good cooking ability', 'Physically able to exercise'],
    psychological_capability: ['Strong nutritional understanding', 'Good impulse regulation'],
    physical_opportunity: ['Easy access to healthy options', 'Flexible schedule'],
    social_opportunity: ['Strong social support', 'Resilient in social situations'],
    reflective_motivation: ['High personal importance', 'Strong long-term belief'],
    automatic_motivation: ['Low emotional eating drive', 'Identifies as healthy person'],
  }

  const scores: COMBScore[] = []
  for (const [subDimension, values] of subDimensionScores) {
    const avg = Math.round(values.reduce((a, b) => a + b, 0) / values.length)
    scores.push({
      dimension: dimensionMap[subDimension],
      subDimension,
      score: avg,
      blockers: avg <= 5 ? blockersBySubDimension[subDimension] : [],
      strengths: avg > 5 ? strengthsBySubDimension[subDimension] : [],
    })
  }

  return scores
}

export async function GET() {
  return Response.json({ questions: combQuestions })
}

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return Response.json(
      { error: 'Invalid JSON in request body' },
      { status: 400 }
    )
  }

  const { patientId, responses } = body as {
    patientId?: string
    responses?: COMBResponse[]
  }

  if (!patientId) {
    return Response.json(
      { error: 'Missing required field: patientId' },
      { status: 400 }
    )
  }

  if (!responses || !Array.isArray(responses) || responses.length === 0) {
    return Response.json(
      { error: 'Missing or empty responses array. Submit at least one COMBResponse.' },
      { status: 400 }
    )
  }

  for (const r of responses) {
    if (!r.questionId || r.value === undefined) {
      return Response.json(
        { error: 'Each response must include questionId and value' },
        { status: 400 }
      )
    }
  }

  const scores = scoreResponses(responses)

  const lowScores = scores.filter((s) => s.score <= 4)
  const motivationalGaps: string[] = []
  const environmentalTriggers: string[] = []

  for (const s of scores) {
    if (s.dimension === 'motivation' && s.score <= 5) {
      motivationalGaps.push(
        `Low ${s.subDimension.replace('_', ' ')} (score: ${s.score}/10)`
      )
    }
    if (s.dimension === 'opportunity' && s.score <= 5) {
      environmentalTriggers.push(
        `${s.subDimension.replace('_', ' ')} barriers detected (score: ${s.score}/10)`
      )
    }
  }

  const avgScore =
    scores.length > 0
      ? Math.round(scores.reduce((sum, s) => sum + s.score, 0) / scores.length)
      : 5

  const profile: BehaviouralProfile = {
    id: `prof_${Date.now()}`,
    patientId,
    createdAt: new Date().toISOString(),
    scores,
    habitLoops: [
      {
        cue: 'Feeling stressed after work',
        routine: 'Ordering takeaway',
        reward: 'Comfort and convenience',
        frequency: 'daily',
        isTargetForChange: true,
      },
      {
        cue: 'Sitting on sofa after dinner',
        routine: 'Snacking while watching TV',
        reward: 'Taste pleasure and relaxation',
        frequency: 'daily',
        isTargetForChange: true,
      },
    ],
    environmentalTriggers:
      environmentalTriggers.length > 0
        ? environmentalTriggers
        : ['No significant environmental barriers detected'],
    motivationalGaps:
      motivationalGaps.length > 0
        ? motivationalGaps
        : ['No significant motivational gaps detected'],
    identityNarrative:
      avgScore >= 7
        ? 'Patient shows a strong emerging identity as someone who prioritises health.'
        : avgScore >= 4
          ? 'Patient is in transition -- beginning to see themselves as health-conscious but not yet fully committed.'
          : 'Patient does not yet identify as someone who lives healthily. Identity work is a priority.',
    summary: `COM-B assessment complete. Average score: ${avgScore}/10 across ${scores.length} sub-dimensions. ${lowScores.length} area(s) flagged for targeted intervention.`,
  }

  return Response.json({ profile }, { status: 201 })
}
