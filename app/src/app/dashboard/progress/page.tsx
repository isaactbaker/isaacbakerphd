'use client';

import {
  Brain,
  TrendingUp,
  Activity,
  CheckCircle2,
  Zap,
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ComposedChart,
  Legend,
  ReferenceArea,
} from 'recharts';
import type { BehaviourScore } from '@/types';

// --- Mock data ---

const behaviourScore: BehaviourScore = {
  overall: 72,
  habitsAutomatic: 45,
  consistencyRate: 78,
  engagementScore: 85,
  trend: 'improving',
};

// Weight data with medication phase overlay (13 weeks)
const weightOverTime = Array.from({ length: 13 }, (_, i) => {
  const d = new Date(2026, 0, 5 + i * 7);
  return {
    week: `W${i + 1}`,
    date: d.toLocaleDateString('en-AU', { day: 'numeric', month: 'short' }),
    weight: +(92 - i * 0.55 - (Math.random() - 0.4) * 0.3).toFixed(1),
    phase: i < 2 ? 'Pre-med' : i < 6 ? 'Peak Effect' : i < 10 ? 'Consolidation' : 'Taper Planning',
  };
});

// Automaticity progression for key habits
const automaticityOverTime = [
  { week: 'W1', 'Morning water': 2, 'Pre-dinner walk': 1, 'Veggie-first plate': 2, 'Evening journal': 1, 'Mindful first bite': 0 },
  { week: 'W3', 'Morning water': 3, 'Pre-dinner walk': 2, 'Veggie-first plate': 3, 'Evening journal': 1, 'Mindful first bite': 1 },
  { week: 'W5', 'Morning water': 5, 'Pre-dinner walk': 3, 'Veggie-first plate': 4, 'Evening journal': 2, 'Mindful first bite': 1 },
  { week: 'W7', 'Morning water': 6, 'Pre-dinner walk': 3, 'Veggie-first plate': 5, 'Evening journal': 2, 'Mindful first bite': 2 },
  { week: 'W9', 'Morning water': 7, 'Pre-dinner walk': 4, 'Veggie-first plate': 5, 'Evening journal': 3, 'Mindful first bite': 2 },
  { week: 'W11', 'Morning water': 7, 'Pre-dinner walk': 4, 'Veggie-first plate': 6, 'Evening journal': 3, 'Mindful first bite': 2 },
  { week: 'W13', 'Morning water': 7, 'Pre-dinner walk': 4, 'Veggie-first plate': 6, 'Evening journal': 3, 'Mindful first bite': 2 },
];

const habitLines = [
  { key: 'Morning water', colour: '#0D9488' },
  { key: 'Pre-dinner walk', colour: '#3B82F6' },
  { key: 'Veggie-first plate', colour: '#8B5CF6' },
  { key: 'Evening journal', colour: '#F59E0B' },
  { key: 'Mindful first bite', colour: '#EC4899' },
];

// Habits at a glance
const habitsGlance = [
  { name: 'Morning water', score: 7, status: 'Approaching automatic' },
  { name: 'Veggie-first plate', score: 6, status: 'Becoming natural' },
  { name: 'Pre-dinner walk', score: 4, status: 'Building momentum' },
  { name: 'Evening journal', score: 3, status: 'Needs effort' },
  { name: 'Mindful first bite', score: 2, status: 'New habit' },
];

// Medication phase timeline
const phases: { phase: string; label: string; months: string; colour: string; active: boolean }[] = [
  { phase: 'pre_medication', label: 'Pre-medication', months: 'Dec 2025', colour: 'bg-slate-300', active: false },
  { phase: 'peak_effect', label: 'Peak Effect', months: 'Jan — Mar 2026', colour: 'bg-[#0D9488]', active: true },
  { phase: 'consolidation', label: 'Consolidation', months: 'Apr — Jun 2026', colour: 'bg-amber-400', active: false },
  { phase: 'taper_planning', label: 'Taper Planning', months: 'Jul — Dec 2026', colour: 'bg-purple-400', active: false },
  { phase: 'post_medication', label: 'Maintenance', months: '2027+', colour: 'bg-emerald-400', active: false },
];

// Monthly comparison
const monthlyComparison = [
  { month: 'January', weight: 91.2, habits: 2, score: 45, consistency: 52 },
  { month: 'February', weight: 89.1, habits: 3, score: 58, consistency: 65 },
  { month: 'March', weight: 87.2, habits: 5, score: 72, consistency: 78 },
];

function ScoreCard({ label, value, suffix, icon: Icon, trend }: { label: string; value: number; suffix: string; icon: typeof Brain; trend?: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <Icon className="h-4 w-4 text-slate-400" />
        {trend && (
          <span className="flex items-center gap-0.5 text-xs font-medium text-emerald-600">
            <TrendingUp className="h-3 w-3" /> {trend}
          </span>
        )}
      </div>
      <div className="mt-2 flex items-baseline gap-1">
        <span className="text-2xl font-bold text-[#1E293B]">{value}</span>
        <span className="text-sm text-slate-400">{suffix}</span>
      </div>
      <p className="text-xs text-slate-500">{label}</p>
    </div>
  );
}

export default function ProgressPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-[#1E293B]">Your Progress</h1>
        <p className="text-sm text-slate-500">The big picture of your behaviour change journey</p>
      </div>

      {/* Behaviour score breakdown */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <ScoreCard label="Behaviour Score" value={behaviourScore.overall} suffix="/100" icon={Brain} trend="improving" />
        <ScoreCard label="Habits Automatic" value={behaviourScore.habitsAutomatic} suffix="%" icon={Zap} />
        <ScoreCard label="Consistency Rate" value={behaviourScore.consistencyRate} suffix="%" icon={CheckCircle2} trend="+6%" />
        <ScoreCard label="Engagement" value={behaviourScore.engagementScore} suffix="%" icon={Activity} />
      </div>

      {/* Weight trend with medication phase */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-sm font-semibold text-[#1E293B]">Weight Trend with Medication Phases</h3>
        <div className="mt-4 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={weightOverTime}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="date" tick={{ fontSize: 10 }} stroke="#94A3B8" />
              <YAxis domain={[83, 93]} tick={{ fontSize: 10 }} stroke="#94A3B8" width={35} />
              <Tooltip
                contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #E2E8F0' }}
                formatter={(value, name) => {
                  if (name === 'weight') return [`${value} kg`, 'Weight'];
                  return [String(value), String(name)];
                }}
                labelFormatter={(label, payload) => {
                  const phase = payload?.[0]?.payload?.phase;
                  return `${label}${phase ? ` — ${phase}` : ''}`;
                }}
              />
              {/* Phase background bands */}
              <ReferenceArea x1={weightOverTime[0].date} x2={weightOverTime[1].date} fill="#94A3B8" fillOpacity={0.08} />
              <ReferenceArea x1={weightOverTime[2].date} x2={weightOverTime[5].date} fill="#0D9488" fillOpacity={0.06} />
              <ReferenceArea x1={weightOverTime[6].date} x2={weightOverTime[9].date} fill="#F59E0B" fillOpacity={0.06} />
              <ReferenceArea x1={weightOverTime[10].date} x2={weightOverTime[12].date} fill="#8B5CF6" fillOpacity={0.06} />
              <Line
                type="monotone"
                dataKey="weight"
                stroke="#0D9488"
                strokeWidth={2.5}
                dot={{ r: 3, fill: '#0D9488', strokeWidth: 0 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        {/* Phase legend */}
        <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-500">
          <span className="flex items-center gap-1"><span className="h-2.5 w-5 rounded-sm bg-slate-200" /> Pre-med</span>
          <span className="flex items-center gap-1"><span className="h-2.5 w-5 rounded-sm bg-[#0D9488]/20" /> Peak Effect</span>
          <span className="flex items-center gap-1"><span className="h-2.5 w-5 rounded-sm bg-amber-200" /> Consolidation</span>
          <span className="flex items-center gap-1"><span className="h-2.5 w-5 rounded-sm bg-purple-200" /> Taper Planning</span>
        </div>
      </section>

      {/* Habit automaticity over time */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-sm font-semibold text-[#1E293B]">Habit Automaticity Over Time</h3>
        <p className="mt-1 text-xs text-slate-400">Score 1-10: how automatic each habit feels (7+ = approaching effortless)</p>
        <div className="mt-4 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={automaticityOverTime}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="week" tick={{ fontSize: 10 }} stroke="#94A3B8" />
              <YAxis domain={[0, 10]} tick={{ fontSize: 10 }} stroke="#94A3B8" width={25} />
              <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8, border: '1px solid #E2E8F0' }} />
              <Legend iconSize={8} wrapperStyle={{ fontSize: 11 }} />
              {habitLines.map((h) => (
                <Line key={h.key} type="monotone" dataKey={h.key} stroke={h.colour} strokeWidth={2} dot={{ r: 2 }} />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Medication phase timeline */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-sm font-semibold text-[#1E293B]">Medication Phase Timeline</h3>
        <p className="mt-1 text-xs text-slate-400">Where you are in the journey</p>
        <div className="mt-5 space-y-3">
          {phases.map((p, i) => (
            <div key={p.phase} className="flex items-center gap-3">
              {/* Timeline dot + line */}
              <div className="flex flex-col items-center">
                <div className={`h-4 w-4 rounded-full border-2 ${p.active ? 'border-[#0D9488] bg-[#0D9488]' : 'border-slate-300 bg-white'}`}>
                  {p.active && <div className="h-full w-full animate-pulse rounded-full bg-[#0D9488]" />}
                </div>
                {i < phases.length - 1 && <div className="h-6 w-0.5 bg-slate-200" />}
              </div>
              <div className={`flex-1 rounded-lg p-3 ${p.active ? 'border border-[#0D9488]/20 bg-[#0D9488]/5' : 'bg-slate-50'}`}>
                <div className="flex items-center justify-between">
                  <p className={`text-sm font-medium ${p.active ? 'text-[#0D9488]' : 'text-slate-600'}`}>{p.label}</p>
                  <span className="text-xs text-slate-400">{p.months}</span>
                </div>
                {p.active && (
                  <p className="mt-1 text-xs text-slate-500">
                    You are here. Focus: building habits while appetite suppression is strongest.
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Habits at a glance */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-sm font-semibold text-[#1E293B]">Your Habits at a Glance</h3>
        <p className="mt-1 text-xs text-slate-400">Which habits are approaching automatic</p>
        <div className="mt-4 space-y-3">
          {habitsGlance.map((h) => (
            <div key={h.name} className="flex items-center gap-4">
              <div className="w-32 shrink-0">
                <p className="text-sm font-medium text-[#1E293B]">{h.name}</p>
              </div>
              <div className="flex-1">
                <div className="h-3 rounded-full bg-slate-100">
                  <div
                    className={`h-3 rounded-full ${h.score >= 7 ? 'bg-[#0D9488]' : h.score >= 5 ? 'bg-amber-400' : 'bg-slate-300'}`}
                    style={{ width: `${h.score * 10}%` }}
                  />
                </div>
              </div>
              <div className="w-20 shrink-0 text-right">
                <span className="text-xs font-medium text-[#1E293B]">{h.score}/10</span>
              </div>
              <div className="hidden w-40 shrink-0 sm:block">
                <span className="text-xs text-slate-400">{h.status}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Monthly comparison */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-sm font-semibold text-[#1E293B]">Monthly Comparison</h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {monthlyComparison.map((m) => (
            <div key={m.month} className="rounded-xl border border-slate-100 bg-slate-50 p-4">
              <p className="text-sm font-semibold text-[#1E293B]">{m.month}</p>
              <div className="mt-3 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Weight</span>
                  <span className="font-medium text-[#1E293B]">{m.weight} kg</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Active Habits</span>
                  <span className="font-medium text-[#1E293B]">{m.habits}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Behaviour Score</span>
                  <span className="font-medium text-[#1E293B]">{m.score}/100</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Consistency</span>
                  <span className="font-medium text-[#1E293B]">{m.consistency}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
