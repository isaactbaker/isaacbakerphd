import { type NextRequest } from 'next/server'
import type { HabitCard, HabitCompletion } from '@/types'

const mockHabitCards: HabitCard[] = [
  {
    id: 'hab_001',
    patientId: 'pat_001',
    interventionId: 'int_001',
    title: 'Healthy evening meal',
    description: 'Prepare and eat a pre-prepped healthy meal instead of ordering takeaway after work.',
    type: 'implementation_intention',
    streak: 12,
    totalCompletions: 45,
    automaticityScore: 6,
    isActive: true,
    createdAt: '2025-12-01T09:00:00Z',
  },
  {
    id: 'hab_002',
    patientId: 'pat_001',
    interventionId: 'int_002',
    title: 'Morning walk',
    description: 'Take a 15-minute walk immediately after morning coffee.',
    type: 'habit_stack',
    streak: 21,
    totalCompletions: 68,
    automaticityScore: 8,
    isActive: true,
    createdAt: '2025-11-20T09:00:00Z',
  },
  {
    id: 'hab_003',
    patientId: 'pat_001',
    interventionId: 'int_004',
    title: 'Evening health reflection',
    description: 'Write one sentence before bed about a healthy choice you made today.',
    type: 'identity_reinforcement',
    streak: 5,
    totalCompletions: 30,
    automaticityScore: 4,
    isActive: true,
    createdAt: '2026-01-10T09:00:00Z',
  },
  {
    id: 'hab_004',
    patientId: 'pat_002',
    interventionId: 'int_005',
    title: 'Weekly meal prep',
    description: 'Prep lunches for the week every Sunday afternoon.',
    type: 'graded_task',
    streak: 3,
    totalCompletions: 8,
    automaticityScore: 3,
    isActive: true,
    createdAt: '2026-02-01T09:00:00Z',
  },
  {
    id: 'hab_005',
    patientId: 'pat_002',
    interventionId: 'int_006',
    title: 'Social meal pre-planning',
    description: 'Before any social meal, decide in advance what to order and portion approach.',
    type: 'relapse_prevention',
    streak: 0,
    totalCompletions: 4,
    automaticityScore: 2,
    isActive: true,
    createdAt: '2026-02-15T09:00:00Z',
  },
]

export async function GET(request: NextRequest) {
  const patientId = request.nextUrl.searchParams.get('patientId')

  if (!patientId) {
    return Response.json(
      { error: 'Missing required query parameter: patientId' },
      { status: 400 }
    )
  }

  const habits = mockHabitCards.filter((h) => h.patientId === patientId)

  return Response.json({ habits })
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

  const { habitId, completed, automaticityRating, notes, date } = body as {
    habitId?: string
    completed?: boolean
    automaticityRating?: number
    notes?: string
    date?: string
  }

  if (!habitId) {
    return Response.json(
      { error: 'Missing required field: habitId' },
      { status: 400 }
    )
  }

  if (completed === undefined || completed === null) {
    return Response.json(
      { error: 'Missing required field: completed (boolean)' },
      { status: 400 }
    )
  }

  if (typeof completed !== 'boolean') {
    return Response.json(
      { error: 'Field "completed" must be a boolean' },
      { status: 400 }
    )
  }

  const habit = mockHabitCards.find((h) => h.id === habitId)
  if (!habit) {
    return Response.json(
      { error: `Habit not found: ${habitId}` },
      { status: 404 }
    )
  }

  if (
    automaticityRating !== undefined &&
    (typeof automaticityRating !== 'number' ||
      automaticityRating < 1 ||
      automaticityRating > 5)
  ) {
    return Response.json(
      { error: 'automaticityRating must be a number between 1 and 5' },
      { status: 400 }
    )
  }

  const completion: HabitCompletion = {
    id: `hc_${Date.now()}`,
    habitId,
    date: date || new Date().toISOString().split('T')[0],
    completed,
    automaticityRating,
    notes,
  }

  const updatedHabit: HabitCard = {
    ...habit,
    totalCompletions: completed
      ? habit.totalCompletions + 1
      : habit.totalCompletions,
    streak: completed ? habit.streak + 1 : 0,
  }

  return Response.json(
    { completion, habit: updatedHabit },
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

  const { habitId, automaticityScore } = body as {
    habitId?: string
    automaticityScore?: number
  }

  if (!habitId) {
    return Response.json(
      { error: 'Missing required field: habitId' },
      { status: 400 }
    )
  }

  if (automaticityScore === undefined || automaticityScore === null) {
    return Response.json(
      { error: 'Missing required field: automaticityScore' },
      { status: 400 }
    )
  }

  if (
    typeof automaticityScore !== 'number' ||
    automaticityScore < 1 ||
    automaticityScore > 10
  ) {
    return Response.json(
      { error: 'automaticityScore must be a number between 1 and 10' },
      { status: 400 }
    )
  }

  const habit = mockHabitCards.find((h) => h.id === habitId)
  if (!habit) {
    return Response.json(
      { error: `Habit not found: ${habitId}` },
      { status: 404 }
    )
  }

  const updated: HabitCard = {
    ...habit,
    automaticityScore,
  }

  return Response.json({ habit: updated })
}
