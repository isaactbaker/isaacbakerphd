'use client';

import { useState } from 'react';
import {
  Weight,
  TrendingDown,
  Target,
  Award,
  Plus,
  X,
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ReferenceLine,
  ReferenceDot,
} from 'recharts';
import type { WeightEntry } from '@/types';

// --- Mock Data: 30 entries over ~90 days, declining from 92 to 85 ---
const startWeight = 92;
const goalWeight = 80;
const mockEntries: (WeightEntry & { dateLabel: string })[] = Array.from({ length: 30 }, (_, i) => {
  const d = new Date(2026, 0, 5 + i * 3);
  const w = +(startWeight - i * 0.24 - (Math.random() - 0.4) * 0.3).toFixed(1);
  return {
    id: `w-${i}`,
    patientId: 'p-1',
    date: d.toISOString().slice(0, 10),
    dateLabel: d.toLocaleDateString('en-AU', { day: 'numeric', month: 'short' }),
    weight: Math.max(w, 84.8),
  };
});

const currentWeight = mockEntries[mockEntries.length - 1].weight;
const weightChange = +(currentWeight - startWeight).toFixed(1);
const weeklyRate = +(weightChange / 13).toFixed(2); // over ~13 weeks
const progressPct = Math.min(100, Math.round(((startWeight - currentWeight) / (startWeight - goalWeight)) * 100));

const milestones = [
  { kg: 87, label: '5 kg lost!' },
  { kg: 82.8, label: '10% body weight' },
];

export default function WeightPage() {
  const [showForm, setShowForm] = useState(false);
  const [formWeight, setFormWeight] = useState('');
  const [formNote, setFormNote] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // In production this would POST to the API
    setShowForm(false);
    setFormWeight('');
    setFormNote('');
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-[#1E293B]">Weight Tracking</h1>
          <p className="text-sm text-slate-500">Monitor your progress over time</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="inline-flex items-center gap-2 rounded-lg bg-[#0D9488] px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-[#0F766E]"
        >
          <Plus className="h-4 w-4" /> Log Weight
        </button>
      </div>

      {/* Log Weight Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4">
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold text-[#1E293B]">Log Weight</h3>
              <button type="button" onClick={() => setShowForm(false)}>
                <X className="h-5 w-5 text-slate-400" />
              </button>
            </div>
            <div className="mt-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700">Weight (kg)</label>
                <input
                  type="number"
                  step="0.1"
                  value={formWeight}
                  onChange={(e) => setFormWeight(e.target.value)}
                  placeholder="e.g. 86.5"
                  className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#0D9488] focus:outline-none focus:ring-1 focus:ring-[#0D9488]"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Note (optional)</label>
                <input
                  type="text"
                  value={formNote}
                  onChange={(e) => setFormNote(e.target.value)}
                  placeholder="How are you feeling?"
                  className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#0D9488] focus:outline-none focus:ring-1 focus:ring-[#0D9488]"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-[#0D9488] py-2.5 text-sm font-medium text-white hover:bg-[#0F766E]"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Stats cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: 'Starting', value: `${startWeight} kg`, icon: Weight, colour: 'text-slate-500' },
          { label: 'Current', value: `${currentWeight} kg`, icon: Weight, colour: 'text-[#0D9488]' },
          { label: 'Total Change', value: `${weightChange} kg`, icon: TrendingDown, colour: 'text-emerald-600' },
          { label: 'Weekly Rate', value: `${weeklyRate} kg/wk`, icon: TrendingDown, colour: 'text-emerald-600' },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <s.icon className={`h-4 w-4 ${s.colour}`} />
            <p className="mt-2 text-lg font-bold text-[#1E293B]">{s.value}</p>
            <p className="text-xs text-slate-500">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Goal progress */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <Target className="h-5 w-5 text-[#0D9488]" />
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-[#1E293B]">Goal: {goalWeight} kg</p>
              <span className="text-sm font-medium text-[#0D9488]">{progressPct}%</span>
            </div>
            <div className="mt-2 h-3 rounded-full bg-slate-100">
              <div
                className="h-3 rounded-full bg-gradient-to-r from-[#0D9488] to-[#14B8A6]"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <p className="mt-1.5 text-xs text-slate-500">
              {(currentWeight - goalWeight).toFixed(1)} kg to go
            </p>
          </div>
        </div>
      </div>

      {/* Weight chart */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-sm font-semibold text-[#1E293B]">Weight Trend — Last 90 Days</h3>
        <div className="mt-4 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={mockEntries}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="dateLabel" tick={{ fontSize: 10 }} interval={4} stroke="#94A3B8" />
              <YAxis domain={[83, 93]} tick={{ fontSize: 10 }} stroke="#94A3B8" width={35} />
              <Tooltip
                contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #E2E8F0' }}
                formatter={(value) => [`${value} kg`, 'Weight']}
              />
              <ReferenceLine y={goalWeight} stroke="#F59E0B" strokeDasharray="6 3" label={{ value: 'Goal', fill: '#F59E0B', fontSize: 11, position: 'right' }} />
              {milestones.map((m) => {
                const entry = mockEntries.find((e) => e.weight <= m.kg);
                return entry ? (
                  <ReferenceDot key={m.label} x={entry.dateLabel} y={entry.weight} r={5} fill="#F59E0B" stroke="#fff" strokeWidth={2}>
                  </ReferenceDot>
                ) : null;
              })}
              <Line
                type="monotone"
                dataKey="weight"
                stroke="#0D9488"
                strokeWidth={2.5}
                dot={{ r: 3, fill: '#0D9488', strokeWidth: 0 }}
                activeDot={{ r: 5, fill: '#0D9488' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        {/* Milestone legend */}
        <div className="mt-3 flex flex-wrap gap-4">
          {milestones.map((m) => (
            <div key={m.label} className="flex items-center gap-1.5 text-xs text-slate-500">
              <Award className="h-3.5 w-3.5 text-[#F59E0B]" />
              {m.label} ({m.kg} kg)
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
