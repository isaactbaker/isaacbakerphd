'use client';

import { useState } from 'react';
import {
  Flame,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Brain,
  TrendingUp,
} from 'lucide-react';
import type { HabitCard } from '@/types';

// --- Mock data ---

interface MockHabit extends HabitCard {
  ifThenPlan?: string;
  habitStackDesc?: string;
  completionHistory: boolean[]; // last 30 days, true = completed
}

const mockHabits: MockHabit[] = [
  {
    id: 'h1', patientId: 'p-1', interventionId: 'i1',
    title: 'Morning water', description: 'Drink 500ml water upon waking',
    type: 'habit_stack', streak: 14, totalCompletions: 24, automaticityScore: 7, isActive: true, createdAt: '2026-03-01',
    habitStackDesc: 'After I turn off my alarm, I will drink a glass of water before I do anything else.',
    completionHistory: Array.from({ length: 30 }, (_, i) => i < 24 ? (Math.random() > 0.15) : Math.random() > 0.5),
  },
  {
    id: 'h2', patientId: 'p-1', interventionId: 'i2',
    title: 'Pre-dinner walk', description: '10-minute walk before dinner',
    type: 'implementation_intention', streak: 5, totalCompletions: 12, automaticityScore: 4, isActive: true, createdAt: '2026-03-10',
    ifThenPlan: 'If I start thinking about dinner, then I will put on my shoes and walk for 10 minutes first.',
    completionHistory: Array.from({ length: 30 }, (_, i) => i >= 10 ? (Math.random() > 0.35) : false),
  },
  {
    id: 'h3', patientId: 'p-1', interventionId: 'i3',
    title: 'Veggie-first plate', description: 'Fill half the plate with vegetables at lunch and dinner',
    type: 'environmental_restructure', streak: 8, totalCompletions: 18, automaticityScore: 6, isActive: true, createdAt: '2026-03-05',
    habitStackDesc: 'Before plating my main, I fill half the plate with salad or steamed veggies.',
    completionHistory: Array.from({ length: 30 }, (_, i) => i < 25 ? (Math.random() > 0.25) : Math.random() > 0.4),
  },
  {
    id: 'h4', patientId: 'p-1', interventionId: 'i4',
    title: 'Evening journal', description: 'Write a brief reflection before bed',
    type: 'identity_reinforcement', streak: 3, totalCompletions: 9, automaticityScore: 3, isActive: true, createdAt: '2026-03-15',
    ifThenPlan: 'If I get into bed, then I will write one thing I did today that the healthier me would be proud of.',
    completionHistory: Array.from({ length: 30 }, (_, i) => i >= 15 ? (Math.random() > 0.4) : false),
  },
  {
    id: 'h5', patientId: 'p-1', interventionId: 'i5',
    title: 'Mindful first bite', description: 'Pause before eating — take 3 breaths and notice hunger level',
    type: 'graded_task', streak: 2, totalCompletions: 6, automaticityScore: 2, isActive: true, createdAt: '2026-03-20',
    habitStackDesc: 'Before my first bite at every meal, I take 3 slow breaths and rate my hunger 1-10.',
    completionHistory: Array.from({ length: 30 }, (_, i) => i >= 20 ? (Math.random() > 0.4) : false),
  },
];

const behaviourScore = 72;

const typeBadge: Record<string, { label: string; colour: string }> = {
  implementation_intention: { label: 'If-Then Plan', colour: 'bg-blue-100 text-blue-700' },
  habit_stack: { label: 'Habit Stack', colour: 'bg-purple-100 text-purple-700' },
  environmental_restructure: { label: 'Environment Change', colour: 'bg-green-100 text-green-700' },
  identity_reinforcement: { label: 'Identity', colour: 'bg-amber-100 text-amber-700' },
  graded_task: { label: 'Graded Task', colour: 'bg-pink-100 text-pink-700' },
};

function CompletionCalendar({ history }: { history: boolean[] }) {
  return (
    <div className="flex flex-wrap gap-[3px]">
      {history.map((done, i) => (
        <div
          key={i}
          className={`h-3 w-3 rounded-sm ${done ? 'bg-[#0D9488]' : 'bg-slate-100'}`}
          title={`Day ${i + 1}: ${done ? 'Completed' : 'Missed'}`}
        />
      ))}
    </div>
  );
}

function AutomaticityExplainer({ score }: { score: number }) {
  let label = 'Needs effort';
  if (score >= 8) label = 'Nearly automatic';
  else if (score >= 6) label = 'Becoming natural';
  else if (score >= 4) label = 'Building momentum';

  return (
    <div className="mt-2">
      <div className="flex items-center justify-between text-xs">
        <span className="text-slate-500">Automaticity</span>
        <span className="font-medium text-[#1E293B]">{score}/10 — {label}</span>
      </div>
      <div className="mt-1 h-2 rounded-full bg-slate-100">
        <div
          className="h-2 rounded-full bg-gradient-to-r from-[#0D9488] to-[#14B8A6]"
          style={{ width: `${score * 10}%` }}
        />
      </div>
      <p className="mt-1 text-[10px] text-slate-400">
        How automatic does this feel? 1=requires effort, 10=second nature
      </p>
    </div>
  );
}

export default function HabitsPage() {
  const [expanded, setExpanded] = useState<string | null>(null);
  const [completed, setCompleted] = useState<Set<string>>(new Set());

  function toggleComplete(id: string) {
    setCompleted((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-[#1E293B]">Your Habits</h1>
        <p className="text-sm text-slate-500">Building the behaviours that will carry you forward</p>
      </div>

      {/* Overall behaviour score */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#0D9488]/10">
            <Brain className="h-7 w-7 text-[#0D9488]" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-slate-500">Overall Behaviour Score</p>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-[#1E293B]">{behaviourScore}</span>
              <span className="text-sm text-slate-400">/100</span>
              <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700">
                <TrendingUp className="h-3 w-3" /> Improving
              </span>
            </div>
            <div className="mt-2 h-2 rounded-full bg-slate-100">
              <div className="h-2 rounded-full bg-gradient-to-r from-[#0D9488] to-[#14B8A6]" style={{ width: `${behaviourScore}%` }} />
            </div>
          </div>
        </div>
      </div>

      {/* Habit grid */}
      <div className="grid gap-4 sm:grid-cols-2">
        {mockHabits.map((habit) => {
          const isExpanded = expanded === habit.id;
          const isDone = completed.has(habit.id);
          const badge = typeBadge[habit.type] ?? { label: habit.type, colour: 'bg-slate-100 text-slate-700' };

          return (
            <div key={habit.id} className="rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="p-5">
                {/* Top row */}
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-base font-semibold text-[#1E293B]">{habit.title}</h3>
                    <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[10px] font-medium ${badge.colour}`}>
                      {badge.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 rounded-lg bg-amber-50 px-2 py-1">
                    <Flame className="h-4 w-4 text-[#F59E0B]" />
                    <span className="text-sm font-bold text-[#1E293B]">{habit.streak}</span>
                  </div>
                </div>

                <p className="mt-2 text-sm text-slate-500">{habit.description}</p>

                {/* Automaticity */}
                <AutomaticityExplainer score={habit.automaticityScore} />

                {/* Completion calendar */}
                <div className="mt-3">
                  <p className="mb-1 text-[10px] font-medium text-slate-400 uppercase">Last 30 days</p>
                  <CompletionCalendar history={habit.completionHistory} />
                </div>

                {/* Actions */}
                <div className="mt-4 flex items-center gap-2">
                  <button
                    onClick={() => toggleComplete(habit.id)}
                    className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      isDone
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-[#0D9488] text-white hover:bg-[#0F766E]'
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    {isDone ? 'Done today' : 'Complete'}
                  </button>
                  <button
                    onClick={() => setExpanded(isExpanded ? null : habit.id)}
                    className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-500 hover:bg-slate-50"
                  >
                    Detail {isExpanded ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                  </button>
                </div>
              </div>

              {/* Expandable detail */}
              {isExpanded && (
                <div className="border-t border-slate-100 bg-slate-50 px-5 py-4">
                  <p className="text-xs font-medium text-slate-500 uppercase">
                    {habit.ifThenPlan ? 'If-Then Plan' : 'Habit Stack'}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#1E293B]">
                    {habit.ifThenPlan ?? habit.habitStackDesc}
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
                    <div className="rounded-lg bg-white p-2">
                      <span className="text-slate-400">Total completions</span>
                      <p className="font-semibold text-[#1E293B]">{habit.totalCompletions}</p>
                    </div>
                    <div className="rounded-lg bg-white p-2">
                      <span className="text-slate-400">Active since</span>
                      <p className="font-semibold text-[#1E293B]">{new Date(habit.createdAt).toLocaleDateString('en-AU', { day: 'numeric', month: 'short' })}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
