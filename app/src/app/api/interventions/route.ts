import { type NextRequest } from 'next/server'
import type {
  Intervention,
  InterventionType,
  InterventionStatus,
  MedicationPhase,
  COMBDimension,
} from '@/types'

const mockInterventions: Intervention[] = [
  {
    id: 'int_001',
    patientId: 'pat_001',
    type: 'implementation_intention',
    title: 'After-work healthy meal plan',
    description:
      'Replace the automatic takeaway habit with a pre-planned healthy meal when arriving home from work.',
    actionPrompt: 'When I get home from work and feel the urge to order takeaway, I will instead prepare my pre-prepped meal from the fridge.',
    cue: 'Arriving home from work feeling tired',
    response: 'Heat up the pre-prepped meal from the fridge',
    difficulty: 2,
    scheduledFor: '2026-04-03',
    status: 'active',
    medicationPhase: 'peak_effect',
    targetCOMBDimension: 'capability',
  },
  {
    id: 'int_002',
    patientId: 'pat_001',
    type: 'habit_stack',
    title: 'Morning walk after coffee',
    description:
      'Attach a 15-minute walk to the existing morning coffee habit to build regular movement.',
    actionPrompt: 'After I finish my morning coffee, I will put on my trainers and walk for 15 minutes.',
    difficulty: 1,
    scheduledFor: '2026-04-03',
    status: 'active',
    medicationPhase: 'peak_effect',
    targetCOMBDimension: 'motivation',
  },
  {
    id: 'int_003',
    patientId: 'pat_001',
    type: 'environmental_restructure',
    title: 'Kitchen reorganisation',
    description:
      'Move unhealthy snacks out of sight and place fruit bowl and nuts at eye level.',
    actionPrompt: 'This weekend, reorganise your kitchen so healthy options are visible and convenient.',
    difficulty: 2,
    scheduledFor: '2026-04-05',
    status: 'pending',
    medicationPhase: 'peak_effect',
    targetCOMBDimension: 'opportunity',
  },
  {
    id: 'int_004',
    patientId: 'pat_001',
    type: 'identity_reinforcement',
    title: 'Health identity journaling',
    description:
      'Daily reflection prompt to strengthen the identity of being "someone who prioritises health".',
    actionPrompt: 'Before bed, write one sentence about something healthy you did today and how it felt.',
    difficulty: 1,
    scheduledFor: '2026-04-03',
    status: 'active',
    medicationPhase: 'peak_effect',
    targetCOMBDimension: 'motivation',
  },
  {
    id: 'int_005',
    patientId: 'pat_002',
    type: 'graded_task',
    title: 'Progressive meal prep',
    description:
      'Start with prepping one meal per week, increasing gradually to five.',
    actionPrompt: 'This week, choose one day to prep lunches for the next two days.',
    difficulty: 3,
    scheduledFor: '2026-04-04',
    status: 'pending',
    medicationPhase: 'consolidation',
    targetCOMBDimension: 'capability',
  },
  {
    id: 'int_006',
    patientId: 'pat_002',
    type: 'relapse_prevention',
    title: 'Weekend social eating plan',
    description:
      'Develop a specific strategy for maintaining goals during weekend social meals.',
    actionPrompt: 'Before your next social meal, decide in advance what you will order and your portion approach.',
    difficulty: 4,
    scheduledFor: '2026-04-06',
    status: 'pending',
    medicationPhase: 'consolidation',
    targetCOMBDimension: 'opportunity',
  },
]

const interventionTemplates: Record<
  MedicationPhase,
  Array<{
    type: InterventionType
    title: string
    description: string
    actionPrompt: string
    difficulty: number
    targetCOMBDimension: COMBDimension
  }>
> = {
  pre_medication: [
    {
      type: 'education',
      title: 'Understanding your behaviour patterns',
      description: 'Learn how the COM-B model explains your current habits and where change is possible.',
      actionPrompt: 'Read through your COM-B profile summary and highlight one area you want to work on first.',
      difficulty: 1,
      targetCOMBDimension: 'capability',
    },
  ],
  peak_effect: [
    {
      type: 'implementation_intention',
      title: 'Appetite window meal planning',
      description: 'Use the reduced appetite from medication to establish structured eating patterns.',
      actionPrompt: 'When you notice reduced hunger, use that window to plan and prep tomorrow\'s meals.',
      difficulty: 2,
      targetCOMBDimension: 'capability',
    },
    {
      type: 'habit_stack',
      title: 'Post-meal movement habit',
      description: 'Attach a 10-minute walk to your lunch break while motivation is high.',
      actionPrompt: 'After finishing lunch, immediately put on your shoes and walk for 10 minutes.',
      difficulty: 1,
      targetCOMBDimension: 'motivation',
    },
  ],
  consolidation: [
    {
      type: 'graded_task',
      title: 'Expand your cooking repertoire',
      description: 'Try one new healthy recipe each week to build capability and prevent boredom.',
      actionPrompt: 'Pick one new recipe this week from your healthy recipes list and cook it.',
      difficulty: 3,
      targetCOMBDimension: 'capability',
    },
    {
      type: 'environmental_restructure',
      title: 'Social environment audit',
      description: 'Identify social situations that derail your progress and create specific plans for each.',
      actionPrompt: 'List your top 3 challenging social situations and write one coping strategy for each.',
      difficulty: 3,
      targetCOMBDimension: 'opportunity',
    },
  ],
  taper_planning: [
    {
      type: 'relapse_prevention',
      title: 'Appetite return preparation',
      description: 'Build robust habits now so they persist when medication effects reduce.',
      actionPrompt: 'Review your current habits and rate each one: will it survive without medication support?',
      difficulty: 4,
      targetCOMBDimension: 'motivation',
    },
    {
      type: 'identity_reinforcement',
      title: 'Future self visualisation',
      description: 'Strengthen your identity as someone who maintains health independently.',
      actionPrompt: 'Write a letter from your future self (1 year from now) describing the healthy life you maintain.',
      difficulty: 2,
      targetCOMBDimension: 'motivation',
    },
  ],
  post_medication: [
    {
      type: 'relapse_prevention',
      title: 'High-risk situation mapping',
      description: 'Identify and plan for situations most likely to trigger old habits without medication.',
      actionPrompt: 'Create an if-then plan for each of your top 3 high-risk situations.',
      difficulty: 5,
      targetCOMBDimension: 'motivation',
    },
  ],
}

export async function GET(request: NextRequest) {
  const patientId = request.nextUrl.searchParams.get('patientId')

  if (!patientId) {
    return Response.json(
      { error: 'Missing required query parameter: patientId' },
      { status: 400 }
    )
  }

  const patientInterventions = mockInterventions.filter(
    (i) => i.patientId === patientId
  )

  return Response.json({ interventions: patientInterventions })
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

  const { patientId, medicationPhase } = body as {
    patientId?: string
    medicationPhase?: MedicationPhase
  }

  if (!patientId) {
    return Response.json(
      { error: 'Missing required field: patientId' },
      { status: 400 }
    )
  }

  const validPhases: MedicationPhase[] = [
    'pre_medication',
    'peak_effect',
    'consolidation',
    'taper_planning',
    'post_medication',
  ]

  if (!medicationPhase || !validPhases.includes(medicationPhase)) {
    return Response.json(
      {
        error: `Missing or invalid medicationPhase. Must be one of: ${validPhases.join(', ')}`,
      },
      { status: 400 }
    )
  }

  const templates = interventionTemplates[medicationPhase]
  const generatedInterventions: Intervention[] = templates.map(
    (template, index) => ({
      ...template,
      id: `int_${Date.now()}_${index}`,
      patientId,
      scheduledFor: new Date(
        Date.now() + (index + 1) * 24 * 60 * 60 * 1000
      ).toISOString().split('T')[0],
      status: 'pending' as InterventionStatus,
      medicationPhase,
    })
  )

  return Response.json(
    { interventions: generatedInterventions },
    { status: 201 }
  )
}

export async function PATCH(request: NextRequest) {
  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return Response.json(
      { error: 'Invalid JSON in request body' },
      { status: 400 }
    )
  }

  const { interventionId, status } = body as {
    interventionId?: string
    status?: InterventionStatus
  }

  if (!interventionId) {
    return Response.json(
      { error: 'Missing required field: interventionId' },
      { status: 400 }
    )
  }

  const validStatuses: InterventionStatus[] = [
    'pending',
    'active',
    'completed',
    'skipped',
    'failed',
  ]

  if (!status || !validStatuses.includes(status)) {
    return Response.json(
      {
        error: `Missing or invalid status. Must be one of: ${validStatuses.join(', ')}`,
      },
      { status: 400 }
    )
  }

  const intervention = mockInterventions.find(
    (i) => i.id === interventionId
  )

  if (!intervention) {
    return Response.json(
      { error: `Intervention not found: ${interventionId}` },
      { status: 404 }
    )
  }

  const updated: Intervention = {
    ...intervention,
    status,
    completedAt:
      status === 'completed' ? new Date().toISOString() : undefined,
  }

  return Response.json({ intervention: updated })
}
