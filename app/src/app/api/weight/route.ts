import { type NextRequest } from 'next/server'
import type { WeightEntry } from '@/types'

const mockWeightEntries: WeightEntry[] = [
  {
    id: 'w_001',
    patientId: 'pat_001',
    date: '2025-11-15',
    weight: 98.2,
    notes: 'Starting weight, first day of medication',
  },
  {
    id: 'w_002',
    patientId: 'pat_001',
    date: '2025-12-01',
    weight: 96.5,
    notes: 'Noticing reduced appetite',
  },
  {
    id: 'w_003',
    patientId: 'pat_001',
    date: '2025-12-15',
    weight: 94.8,
  },
  {
    id: 'w_004',
    patientId: 'pat_001',
    date: '2026-01-01',
    weight: 93.1,
    notes: 'Holiday period, pleased to have stayed on track',
  },
  {
    id: 'w_005',
    patientId: 'pat_001',
    date: '2026-01-15',
    weight: 91.7,
  },
  {
    id: 'w_006',
    patientId: 'pat_001',
    date: '2026-02-01',
    weight: 90.4,
    notes: 'Clothes fitting much better',
  },
  {
    id: 'w_007',
    patientId: 'pat_001',
    date: '2026-02-15',
    weight: 89.6,
  },
  {
    id: 'w_008',
    patientId: 'pat_001',
    date: '2026-03-01',
    weight: 88.9,
  },
  {
    id: 'w_009',
    patientId: 'pat_001',
    date: '2026-03-15',
    weight: 88.2,
    notes: 'Rate of loss slowing, expected at this stage',
  },
  {
    id: 'w_010',
    patientId: 'pat_001',
    date: '2026-04-01',
    weight: 87.5,
  },
  // Patient 2
  {
    id: 'w_011',
    patientId: 'pat_002',
    date: '2026-01-20',
    weight: 112.0,
    notes: 'Starting weight',
  },
  {
    id: 'w_012',
    patientId: 'pat_002',
    date: '2026-02-15',
    weight: 108.3,
  },
  {
    id: 'w_013',
    patientId: 'pat_002',
    date: '2026-03-15',
    weight: 105.1,
    notes: 'Good progress, staying consistent with meal prep',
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

  const entries = mockWeightEntries.filter((e) => e.patientId === patientId)

  return Response.json({ entries })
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

  const { patientId, weight, date, notes } = body as {
    patientId?: string
    weight?: number
    date?: string
    notes?: string
  }

  if (!patientId) {
    return Response.json(
      { error: 'Missing required field: patientId' },
      { status: 400 }
    )
  }

  if (weight === undefined || weight === null) {
    return Response.json(
      { error: 'Missing required field: weight (in kg)' },
      { status: 400 }
    )
  }

  if (typeof weight !== 'number' || weight <= 0 || weight > 500) {
    return Response.json(
      { error: 'Invalid weight value. Must be a number between 0 and 500 kg.' },
      { status: 400 }
    )
  }

  const entry: WeightEntry = {
    id: `w_${Date.now()}`,
    patientId,
    date: date || new Date().toISOString().split('T')[0],
    weight,
    notes,
  }

  return Response.json({ entry }, { status: 201 })
}
