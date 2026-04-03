'use client';

import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CalendarPlus,
  Check,
  Clock,
  ClipboardList,
  Stethoscope,
  UserCheck,
  Video,
  Zap,
} from 'lucide-react';

// ── Types ──────────────────────────────────────────────────

type ConsultType = {
  id: string;
  label: string;
  description: string;
  duration: string;
  icon: React.ElementType;
  conciergeOnly?: boolean;
};

type TimeSlot = {
  time: string;
  available: boolean;
};

// ── Mock data ──────────────────────────────────────────────

const consultTypes: ConsultType[] = [
  {
    id: 'initial',
    label: 'Initial Consult',
    description: 'Comprehensive assessment with your prescribing doctor. COM-B profiling and treatment plan.',
    duration: '45 min',
    icon: Stethoscope,
  },
  {
    id: 'follow_up',
    label: 'Follow-up',
    description: 'Progress review, dose adjustment discussion, and protocol updates.',
    duration: '20 min',
    icon: UserCheck,
  },
  {
    id: 'nurse_check_in',
    label: 'Nurse Check-in',
    description: 'Quick check-in with your care nurse. Weight, habits, medication adherence.',
    duration: '15 min',
    icon: ClipboardList,
  },
  {
    id: 'strategy_session',
    label: 'Strategy Session',
    description: 'Deep-dive with your clinical lead. Performance optimisation and advanced planning.',
    duration: '60 min',
    icon: Zap,
    conciergeOnly: true,
  },
];

function generateDates(): { date: Date; available: boolean }[] {
  const dates: { date: Date; available: boolean }[] = [];
  const start = new Date('2026-04-04');
  for (let i = 0; i < 14; i++) {
    const d = new Date(start);
    d.setDate(d.getDate() + i);
    const dayOfWeek = d.getDay();
    // Weekends have limited availability
    dates.push({
      date: d,
      available: dayOfWeek !== 0 && (dayOfWeek !== 6 || i < 10),
    });
  }
  return dates;
}

const availableDates = generateDates();

function getTimeSlots(date: Date): TimeSlot[] {
  const dayOfWeek = date.getDay();
  const slots: TimeSlot[] = [];
  const startHour = 8;
  const endHour = dayOfWeek === 6 ? 13 : 17;

  for (let h = startHour; h < endHour; h++) {
    for (const m of ['00', '30']) {
      // Pseudo-random availability based on date and time
      const seed = date.getDate() + h + parseInt(m);
      slots.push({
        time: `${h.toString().padStart(2, '0')}:${m}`,
        available: seed % 3 !== 0,
      });
    }
  }
  return slots;
}

function formatDateShort(d: Date) {
  return d.toLocaleDateString('en-AU', { weekday: 'short', day: 'numeric', month: 'short' });
}

function formatDateLong(d: Date) {
  return d.toLocaleDateString('en-AU', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

// ── Page Component ─────────────────────────────────────────

export default function BookingPage() {
  const [step, setStep] = useState(1);
  const [selectedType, setSelectedType] = useState<ConsultType | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    concerns: '',
    medicationQuestions: '',
    discussion: '',
  });

  const timeSlots = selectedDate ? getTimeSlots(selectedDate) : [];

  const canNext = () => {
    if (step === 1) return !!selectedType;
    if (step === 2) return !!selectedDate;
    if (step === 3) return !!selectedTime;
    if (step === 4) return true;
    return false;
  };

  const steps = [
    { num: 1, label: 'Type' },
    { num: 2, label: 'Date' },
    { num: 3, label: 'Time' },
    { num: 4, label: 'Details' },
    { num: 5, label: 'Confirm' },
  ];

  return (
    <div className="min-h-screen bg-[#FAFAF9]">
      {/* Header */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <Calendar className="w-5 h-5 text-teal-600" />
            <h1 className="text-lg font-semibold text-slate-800">Book a Consult</h1>
          </div>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Progress steps */}
        <div className="flex items-center justify-between mb-8">
          {steps.map((s, i) => (
            <div key={s.num} className="flex items-center">
              <div className="flex flex-col items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-colors ${
                    step > s.num
                      ? 'bg-teal-600 text-white'
                      : step === s.num
                      ? 'bg-teal-600 text-white ring-4 ring-teal-100'
                      : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  {step > s.num ? <Check className="w-4 h-4" /> : s.num}
                </div>
                <span className="text-[10px] text-slate-500 mt-1">{s.label}</span>
              </div>
              {i < steps.length - 1 && (
                <div
                  className={`w-12 sm:w-20 h-0.5 mx-1 ${
                    step > s.num ? 'bg-teal-500' : 'bg-slate-200'
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Step 1: Select type */}
        {step === 1 && (
          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-slate-800 mb-4">
              What type of consult do you need?
            </h2>
            {consultTypes.map((ct) => {
              const Icon = ct.icon;
              const isSelected = selectedType?.id === ct.id;
              return (
                <button
                  key={ct.id}
                  onClick={() => setSelectedType(ct)}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                    isSelected
                      ? 'border-teal-500 bg-teal-50'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                        isSelected ? 'bg-teal-600 text-white' : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-slate-800">{ct.label}</span>
                        {ct.conciergeOnly && (
                          <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full bg-amber-100 text-amber-700">
                            Concierge
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-slate-500 mt-0.5">{ct.description}</p>
                      <div className="flex items-center gap-1 mt-1.5 text-xs text-slate-400">
                        <Clock className="w-3 h-3" />
                        {ct.duration}
                      </div>
                    </div>
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 mt-1 ${
                        isSelected ? 'border-teal-500 bg-teal-500' : 'border-slate-300'
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3 text-white" />}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Step 2: Select date */}
        {step === 2 && (
          <div>
            <h2 className="text-lg font-semibold text-slate-800 mb-4">
              Choose a date
            </h2>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
              {availableDates.map((d, i) => {
                const isSelected =
                  selectedDate?.toDateString() === d.date.toDateString();
                const day = d.date.toLocaleDateString('en-AU', { weekday: 'short' });
                const dateNum = d.date.getDate();
                const month = d.date.toLocaleDateString('en-AU', { month: 'short' });
                return (
                  <button
                    key={i}
                    disabled={!d.available}
                    onClick={() => {
                      setSelectedDate(d.date);
                      setSelectedTime(null);
                    }}
                    className={`p-3 rounded-xl border-2 text-center transition-all ${
                      !d.available
                        ? 'border-slate-100 bg-slate-50 text-slate-300 cursor-not-allowed'
                        : isSelected
                        ? 'border-teal-500 bg-teal-50'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="text-xs text-slate-400 font-medium">{day}</div>
                    <div
                      className={`text-xl font-bold ${
                        isSelected ? 'text-teal-700' : d.available ? 'text-slate-800' : 'text-slate-300'
                      }`}
                    >
                      {dateNum}
                    </div>
                    <div className="text-xs text-slate-400">{month}</div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 3: Select time */}
        {step === 3 && selectedDate && (
          <div>
            <h2 className="text-lg font-semibold text-slate-800 mb-1">
              Choose a time
            </h2>
            <p className="text-sm text-slate-500 mb-4">{formatDateLong(selectedDate)}</p>
            <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
              {timeSlots.map((slot) => {
                const isSelected = selectedTime === slot.time;
                return (
                  <button
                    key={slot.time}
                    disabled={!slot.available}
                    onClick={() => setSelectedTime(slot.time)}
                    className={`py-2.5 px-2 rounded-lg border text-sm font-medium transition-all ${
                      !slot.available
                        ? 'border-slate-100 bg-slate-50 text-slate-300 cursor-not-allowed line-through'
                        : isSelected
                        ? 'border-teal-500 bg-teal-600 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-teal-300'
                    }`}
                  >
                    {slot.time}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 4: Pre-consult form */}
        {step === 4 && (
          <div>
            <h2 className="text-lg font-semibold text-slate-800 mb-1">
              Pre-consult details
            </h2>
            <p className="text-sm text-slate-500 mb-5">
              Help your clinician prepare. All fields are optional.
            </p>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Any concerns or symptoms?
                </label>
                <textarea
                  value={formData.concerns}
                  onChange={(e) =>
                    setFormData({ ...formData, concerns: e.target.value })
                  }
                  placeholder="e.g., nausea after meals, fatigue, mood changes..."
                  rows={3}
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-400 resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Medication questions?
                </label>
                <textarea
                  value={formData.medicationQuestions}
                  onChange={(e) =>
                    setFormData({ ...formData, medicationQuestions: e.target.value })
                  }
                  placeholder="e.g., dose timing, side effects, when to taper..."
                  rows={2}
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-400 resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  What would you like to discuss?
                </label>
                <textarea
                  value={formData.discussion}
                  onChange={(e) =>
                    setFormData({ ...formData, discussion: e.target.value })
                  }
                  placeholder="e.g., struggling with motivation, want to adjust my plan..."
                  rows={2}
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-400 resize-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 5: Confirmation */}
        {step === 5 && selectedType && selectedDate && selectedTime && (
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-emerald-600" />
            </div>
            <h2 className="text-xl font-bold text-slate-800 mb-1">Booking Confirmed!</h2>
            <p className="text-sm text-slate-500 mb-6">
              You&apos;ll receive a confirmation email shortly.
            </p>

            <div className="bg-white rounded-xl border border-slate-200 p-5 text-left max-w-sm mx-auto mb-6">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-teal-50 flex items-center justify-center">
                    <Video className="w-4 h-4 text-teal-600" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-800">
                      {selectedType.label}
                    </div>
                    <div className="text-xs text-slate-500">{selectedType.duration} | Telehealth</div>
                  </div>
                </div>
                <div className="border-t border-slate-100 pt-3 space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="w-4 h-4 text-slate-400" />
                    <span className="text-slate-700">{formatDateLong(selectedDate)}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="w-4 h-4 text-slate-400" />
                    <span className="text-slate-700">{selectedTime} AEST</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2.5 bg-teal-600 text-white rounded-xl hover:bg-teal-700 transition-colors text-sm font-medium">
                <CalendarPlus className="w-4 h-4" />
                Add to Calendar
              </button>
              <button
                onClick={() => {
                  setStep(1);
                  setSelectedType(null);
                  setSelectedDate(null);
                  setSelectedTime(null);
                  setFormData({ concerns: '', medicationQuestions: '', discussion: '' });
                }}
                className="px-4 py-2.5 bg-slate-100 text-slate-700 rounded-xl hover:bg-slate-200 transition-colors text-sm font-medium"
              >
                Book Another
              </button>
            </div>
          </div>
        )}

        {/* Navigation */}
        {step < 5 && (
          <div className="flex justify-between mt-8">
            <button
              onClick={() => setStep(Math.max(1, step - 1))}
              disabled={step === 1}
              className="flex items-center gap-1 px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-800 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
            <button
              onClick={() => setStep(Math.min(5, step + 1))}
              disabled={!canNext()}
              className="flex items-center gap-1 px-5 py-2.5 bg-teal-600 text-white rounded-xl hover:bg-teal-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-sm font-medium"
            >
              {step === 4 ? 'Confirm Booking' : 'Next'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
