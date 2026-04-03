import { type NextRequest } from 'next/server'
import type { Patient, Medication } from '@/types'

const mockPatients: Patient[] = [
  {
    id: 'pat_001',
    firstName: 'Sarah',
    lastName: 'Mitchell',
    email: 'sarah.mitchell@example.com',
    phone: '+44 7700 900123',
    dateOfBirth: '1985-03-14',
    tier: 'concierge',
    enrolledAt: '2025-11-01T09:00:00Z',
    medicationStartDate: '2025-11-15',
    medicationPhase: 'peak_effect',
    currentMedication: {
      name: 'Semaglutide',
      dose: '1.0mg',
      frequency: 'Weekly',
      startDate: '2025-11-15',
      nextInjectionDate: '2026-04-10',
    },
    riskScore: 22,
    isActive: true,
  },
  {
    id: 'pat_002',
    firstName: 'James',
    lastName: 'Okafor',
    email: 'james.okafor@example.com',
    phone: '+44 7700 900456',
    dateOfBirth: '1978-09-22',
    tier: 'standard',
    enrolledAt: '2026-01-10T14:30:00Z',
    medicationStartDate: '2026-01-20',
    medicationPhase: 'consolidation',
    currentMedication: {
      name: 'Tirzepatide',
      dose: '5mg',
      frequency: 'Weekly',
      startDate: '2026-01-20',
      nextInjectionDate: '2026-04-07',
    },
    riskScore: 45,
    isActive: true,
  },
  {
    id: 'pat_003',
    firstName: 'Emily',
    lastName: 'Chen',
    email: 'emily.chen@example.com',
    phone: '+44 7700 900789',
    dateOfBirth: '1992-06-05',
    tier: 'corporate',
    enrolledAt: '2025-06-01T10:00:00Z',
    medicationStartDate: '2025-06-15',
    medicationPhase: 'taper_planning',
    currentMedication: {
      name: 'Semaglutide',
      dose: '2.4mg',
      frequency: 'Weekly',
      startDate: '2025-06-15',
      nextInjectionDate: '2026-04-12',
    },
    riskScore: 31,
    isActive: true,
  },
]

export async function GET() {
  return Response.json({ patients: mockPatients })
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

  const { firstName, lastName, email, phone, dateOfBirth, tier } = body as Record<string, string>

  if (!firstName || !lastName || !email) {
    return Response.json(
      { error: 'Missing required fields: firstName, lastName, and email are required' },
      { status: 400 }
    )
  }

  const validTiers = ['standard', 'concierge', 'corporate']
  if (tier && !validTiers.includes(tier)) {
    return Response.json(
      { error: `Invalid tier. Must be one of: ${validTiers.join(', ')}` },
      { status: 400 }
    )
  }

  const newPatient: Patient = {
    id: `pat_${Date.now()}`,
    firstName,
    lastName,
    email,
    phone: phone || '',
    dateOfBirth: dateOfBirth || '',
    tier: (tier as Patient['tier']) || 'standard',
    enrolledAt: new Date().toISOString(),
    medicationPhase: 'pre_medication',
    riskScore: 0,
    isActive: true,
  }

  return Response.json({ patient: newPatient }, { status: 201 })
}
