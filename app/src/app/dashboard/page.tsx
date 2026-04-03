'use client';

import { useState } from 'react';
import {
  CheckCircle2,
  SkipForward,
  Syringe,
  TrendingDown,
  Flame,
  Brain,
  Calendar,
  Activity,
  ChevronRight,
  Scale,
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';
import type {
  Intervention,
  HabitCard,
  BehaviourScore,
} from '@/types';

// --- Mock Data ---

const todaysIntervention: Intervention = {
  id: 'int-1',
  patientId: 'p-1',
  type: 'implementation_intention',
  title: 'Pre-dinner walk',
  description: 'Take a 10-minute walk before dinner to build an appetite-regulation habit.',
  actionPrompt: 'When you start thinking about dinner, put on your shoes and walk for 10 minutes before you eat.',
  cue: 'Thinking about dinner',
  response: 'Put on shoes and walk 10 min',
  difficulty: 2,
  scheduledFor: '2026-04-03',
  status: 'pending',
  medicationPhase: 'peak_effect',
  targetCOMBDimension: 'motivation',
};

const mockHabits: HabitCard[] = [
  { id: 'h1', patientId: 'p-1', interventionId: 'i1', title: 'Morning water', description: 'Drink 500ml water upon waking', type: 'habit_stack', streak: 14, totalCompletions: 21, automaticityScore: 7, isActive: true, createdAt: '2026-03-01' },
  { id: 'h2', patientId: 'p-1', interventionId: 'i2', title: 'Pre-dinner walk', description: '10 min walk before dinner', type: 'implementation_intention', streak: 5, totalCompletions: 12, automaticityScore: 4, isActive: true, createdAt: '2026-03-10' },
  { id: 'h3', patientId: 'p-1', interventionId: 'i3', title: 'Veggie-first plate', description: 'Fill half plate with vegetables', type: 'environmental_restructure', streak: 8, totalCompletions: 18, automaticityScore: 6, isActive: true, createdAt: '2026-03-05' },
  { id: 'h4', patientId: 'p-1', interventionId: 'i4', title: 'Evening journal', description: 'Reflect on wins before bed', type: 'identity_reinforcement', streak: 3, totalCompletions: 9, automaticityScore: 3, isActive: true, createdAt: '2026-03-15' },
];

const behaviourScore: BehaviourScore = {
  overall: 72,
  habitsAutomatic: 45,
  consistencyRate: 78,
  engagementScore: 85,
  trend: 'improving',
};

// Weight data: last 30 days, declining from ~90 to ~87
const weightData: { date: string; weight: number }[] = Array.from({ length: 30 }, (_, i) => {
  const d = new Date(2026, 2, 5 + i);
  return {
    date: d.toLocaleDateString('en-AU', { day: 'numeric', month: 'short' }),
    weight: +(90 - i * 0.1 + (Math.random() - 0.5) * 0.4).toFixed(1),
  };
});

const typeBadgeColour: Record<string, string> = {
  implementation_intention: 'bg-blue-100 text-blue-700',
  habit_stack: 'bg-purple-100 text-purple-700',
  environmental_restructure: 'bg-green-100 text-green-700',
  identity_reinforcement: 'bg-amber-100 text-amber-700',
  graded_task: 'bg-pink-100 text-pink-700',
  education: 'bg-slate-100 text-slate-700',
  relapse_prevention: 'bg-red-100 text-red-700',
};

function typeLabel(t: string) {
  return t.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

export default function DashboardHome() {
  const [interventionStatus, setInterventionStatus] = useState<'pending' | 'completed' | 'skipped'>('pending');

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {/* Today's Card */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="bg-gradient-to-r from-[#0D9488] to-[#0F766E] px-6 py-4">
          <p className="text-sm font-medium text-white/80">Today&apos;s Focus</p>
          <h2 className="mt-0.5 text-lg font-bold text-white">{todaysIntervention.title}</h2>
        </div>
        <div className="p-6">
          <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${typeBadgeColour[todaysIntervention.type]}`}>
            {typeLabel(todaysIntervention.type)}
          </span>
          <p className="mt-3 text-sm leading-relaxed text-[#1E293B]">
            {todaysIntervention.actionPrompt}
          </p>
          {todaysIntervention.cue && (
            <div className="mt-4 rounded-lg bg-slate-50 p-3">
              <p className="text-xs font-medium text-slate-500">Your if-then plan</p>
              <p className="mt-1 text-sm text-[#1E293B]">
                <span className="font-semibold text-[#0D9488]">If</span> {todaysIntervention.cue},{' '}
                <span className="font-semibold text-[#0D9488]">then</span> {todaysIntervention.response}
              </p>
            </div>
          )}

          {interventionStatus === 'pending' ? (
            <div className="mt-5 flex gap-3">
              <button
                onClick={() => setInterventionStatus('completed')}
                className="flex items-center gap-2 rounded-lg bg-[#0D9488] px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[#0F766E]"
              >
                <CheckCircle2 className="h-4 w-4" /> Complete
              </button>
              <button
                onClick={() => setInterventionStatus('skipped')}
                className="flex items-center gap-2 rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50"
              >
                <SkipForward className="h-4 w-4" /> Skip
              </button>
            </div>
          ) : (
            <div className={`mt-5 inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium ${
              interventionStatus === 'completed' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-50 text-slate-500'
            }`}>
              {interventionStatus === 'completed' ? (
                <><CheckCircle2 className="h-4 w-4" /> Well done! Logged for today.</>
              ) : (
                <><SkipForward className="h-4 w-4" /> Skipped &mdash; no worries, tomorrow is a new day.</>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Medication Tracker */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0D9488]/10">
            <Syringe className="h-5 w-5 text-[#0D9488]" />
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-[#1E293B]">Medication Tracker</h3>
            <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-lg bg-slate-50 p-3">
                <p className="text-xs text-slate-500">Next injection</p>
                <p className="mt-0.5 text-sm font-semibold text-[#1E293B]">7 Apr 2026</p>
              </div>
              <div className="rounded-lg bg-slate-50 p-3">
                <p className="text-xs text-slate-500">Days since last dose</p>
                <p className="mt-0.5 text-sm font-semibold text-[#1E293B]">4 days</p>
              </div>
              <div className="rounded-lg bg-slate-50 p-3">
                <p className="text-xs text-slate-500">Phase</p>
                <p className="mt-0.5 text-sm font-semibold text-[#0D9488]">Peak Effect</p>
              </div>
            </div>
            <div className="mt-4 rounded-lg border border-teal-100 bg-teal-50/50 p-3">
              <p className="text-xs leading-relaxed text-teal-800">
                Your medication is doing the heavy lifting on appetite right now. Let&apos;s use this window to build habits that will carry you forward long after the medication tapers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats Row */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: 'Current Weight', value: '87.2 kg', icon: Scale, change: '' },
          { label: 'This Week', value: '-0.4 kg', icon: TrendingDown, change: 'text-emerald-600' },
          { label: 'Active Habits', value: '4', icon: Flame, change: '' },
          { label: 'Behaviour Score', value: `${behaviourScore.overall}/100`, icon: Brain, change: behaviourScore.trend === 'improving' ? 'text-emerald-600' : '' },
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <stat.icon className="h-4 w-4 text-slate-400" />
              {stat.change && (
                <span className={`text-xs font-medium ${stat.change}`}>
                  {stat.label === 'Behaviour Score' ? '↑ improving' : ''}
                </span>
              )}
            </div>
            <p className="mt-2 text-lg font-bold text-[#1E293B]">{stat.value}</p>
            <p className="text-xs text-slate-500">{stat.label}</p>
          </div>
        ))}
      </section>

      {/* Habit Streak Overview */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-[#1E293B]">Habit Streaks</h3>
          <a href="/dashboard/habits" className="flex items-center gap-1 text-xs font-medium text-[#0D9488] hover:underline">
            View all <ChevronRight className="h-3 w-3" />
          </a>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {mockHabits.map((habit) => (
            <div key={habit.id} className="rounded-xl border border-slate-100 bg-slate-50 p-3">
              <p className="text-sm font-medium text-[#1E293B]">{habit.title}</p>
              <div className="mt-2 flex items-center gap-2">
                <div className="flex items-center gap-1">
                  <Flame className="h-4 w-4 text-[#F59E0B]" />
                  <span className="text-sm font-bold text-[#1E293B]">{habit.streak}</span>
                </div>
                <span className="text-xs text-slate-400">days</span>
              </div>
              <div className="mt-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500">Automaticity</span>
                  <span className="font-medium text-[#1E293B]">{habit.automaticityScore}/10</span>
                </div>
                <div className="mt-1 h-1.5 rounded-full bg-slate-200">
                  <div
                    className="h-1.5 rounded-full bg-[#0D9488]"
                    style={{ width: `${habit.automaticityScore * 10}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Weight Trend Mini Chart */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-[#1E293B]">Weight Trend — Last 30 Days</h3>
          <a href="/dashboard/weight" className="flex items-center gap-1 text-xs font-medium text-[#0D9488] hover:underline">
            Full chart <ChevronRight className="h-3 w-3" />
          </a>
        </div>
        <div className="mt-4 h-48">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={weightData}>
              <XAxis dataKey="date" tick={{ fontSize: 10 }} interval={6} stroke="#94A3B8" />
              <YAxis domain={['dataMin - 0.5', 'dataMax + 0.5']} tick={{ fontSize: 10 }} stroke="#94A3B8" width={35} />
              <Tooltip
                contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #E2E8F0' }}
                formatter={(value) => [`${value} kg`, 'Weight']}
              />
              <Line
                type="monotone"
                dataKey="weight"
                stroke="#0D9488"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, fill: '#0D9488' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Upcoming */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-sm font-semibold text-[#1E293B]">Upcoming</h3>
        <div className="mt-4 space-y-3">
          {[
            { label: 'Next consult with Dr Patel', date: '10 Apr 2026, 2:30 PM', type: 'follow_up' },
            { label: 'Nurse check-in', date: '14 Apr 2026, 10:00 AM', type: 'nurse_check_in' },
          ].map((event) => (
            <div key={event.label} className="flex items-center gap-3 rounded-lg border border-slate-100 p-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0D9488]/10">
                <Calendar className="h-4 w-4 text-[#0D9488]" />
              </div>
              <div>
                <p className="text-sm font-medium text-[#1E293B]">{event.label}</p>
                <p className="text-xs text-slate-500">{event.date}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
