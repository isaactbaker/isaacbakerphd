'use client';

import { useState, useMemo } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  Calendar,
  ChevronDown,
  ChevronUp,
  Clock,
  MessageSquare,
  Minus,
  Phone,
  Search,
  Shield,
  TrendingDown,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';
import {
  LineChart,
  Line,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';

// ── Mock data ──────────────────────────────────────────────

type MockPatient = {
  id: string;
  firstName: string;
  lastName: string;
  tier: 'standard' | 'concierge';
  medicationPhase: string;
  riskScore: number;
  behaviourScore: number;
  weightTrend: 'down' | 'up' | 'stable';
  lastEngagement: string;
  nextConsult: string;
  medication: string;
  dose: string;
  combSummary: { capability: number; opportunity: number; motivation: number };
  protocol: string;
  weightHistory: { week: string; kg: number }[];
  habitCompletions: { name: string; streak: number; done: boolean }[];
  journalEntries: { date: string; snippet: string; sentiment: string }[];
  chatSnippet: string;
};

const patients: MockPatient[] = [
  {
    id: 'p1',
    firstName: 'Sarah',
    lastName: 'Chen',
    tier: 'standard',
    medicationPhase: 'Peak Effect',
    riskScore: 45,
    behaviourScore: 62,
    weightTrend: 'stable',
    lastEngagement: '2026-04-01',
    nextConsult: '2026-04-07',
    medication: 'Semaglutide',
    dose: '1.0 mg',
    combSummary: { capability: 7, opportunity: 5, motivation: 6 },
    protocol: 'Implementation intentions + environmental restructure',
    weightHistory: [
      { week: 'W1', kg: 94 },
      { week: 'W2', kg: 93.2 },
      { week: 'W3', kg: 93.0 },
      { week: 'W4', kg: 93.1 },
      { week: 'W5', kg: 93.0 },
      { week: 'W6', kg: 92.9 },
    ],
    habitCompletions: [
      { name: 'Morning walk', streak: 12, done: true },
      { name: 'Meal prep Sunday', streak: 3, done: true },
      { name: 'Evening mindfulness', streak: 0, done: false },
    ],
    journalEntries: [
      { date: '2026-04-01', snippet: 'Feeling frustrated with the plateau...', sentiment: 'negative' },
      { date: '2026-03-28', snippet: 'Had a good week overall, clothes fitting better', sentiment: 'positive' },
    ],
    chatSnippet: 'Discussed strategies for work dinner situations',
  },
  {
    id: 'p2',
    firstName: 'Tom',
    lastName: 'Williams',
    tier: 'standard',
    medicationPhase: 'Consolidation',
    riskScore: 72,
    behaviourScore: 41,
    weightTrend: 'up',
    lastEngagement: '2026-03-30',
    nextConsult: '2026-04-05',
    medication: 'Tirzepatide',
    dose: '5 mg',
    combSummary: { capability: 5, opportunity: 4, motivation: 3 },
    protocol: 'Habit stacking + relapse prevention',
    weightHistory: [
      { week: 'W1', kg: 108 },
      { week: 'W2', kg: 107 },
      { week: 'W3', kg: 107.5 },
      { week: 'W4', kg: 108.2 },
      { week: 'W5', kg: 109.0 },
      { week: 'W6', kg: 109.5 },
    ],
    habitCompletions: [
      { name: 'Take medication', streak: 0, done: false },
      { name: 'Track meals', streak: 1, done: true },
      { name: 'Gym session', streak: 0, done: false },
    ],
    journalEntries: [
      { date: '2026-03-30', snippet: 'Work has been insane, no time for anything...', sentiment: 'negative' },
    ],
    chatSnippet: 'Flagged missed doses; discussed barriers to adherence',
  },
  {
    id: 'p3',
    firstName: 'Lisa',
    lastName: 'Park',
    tier: 'standard',
    medicationPhase: 'Peak Effect',
    riskScore: 38,
    behaviourScore: 55,
    weightTrend: 'down',
    lastEngagement: '2026-03-29',
    nextConsult: '2026-04-10',
    medication: 'Semaglutide',
    dose: '0.5 mg',
    combSummary: { capability: 6, opportunity: 6, motivation: 5 },
    protocol: 'Graded task + identity reinforcement',
    weightHistory: [
      { week: 'W1', kg: 82 },
      { week: 'W2', kg: 81.5 },
      { week: 'W3', kg: 81.0 },
      { week: 'W4', kg: 80.2 },
      { week: 'W5', kg: 79.8 },
      { week: 'W6', kg: 79.5 },
    ],
    habitCompletions: [
      { name: 'Pack lunch', streak: 5, done: true },
      { name: 'Evening walk', streak: 2, done: false },
    ],
    journalEntries: [
      { date: '2026-03-29', snippet: 'Starting to feel like this could actually work', sentiment: 'positive' },
    ],
    chatSnippet: 'Last interaction 5 days ago; engagement declining',
  },
  {
    id: 'p4',
    firstName: 'David',
    lastName: 'Kumar',
    tier: 'concierge',
    medicationPhase: 'Taper Planning',
    riskScore: 65,
    behaviourScore: 48,
    weightTrend: 'stable',
    lastEngagement: '2026-04-02',
    nextConsult: '2026-04-04',
    medication: 'Semaglutide',
    dose: '2.4 mg',
    combSummary: { capability: 8, opportunity: 6, motivation: 4 },
    protocol: 'Identity reinforcement + relapse prevention',
    weightHistory: [
      { week: 'W1', kg: 102 },
      { week: 'W2', kg: 101.5 },
      { week: 'W3', kg: 101.2 },
      { week: 'W4', kg: 101.0 },
      { week: 'W5', kg: 101.3 },
      { week: 'W6', kg: 101.1 },
    ],
    habitCompletions: [
      { name: 'Journaling', streak: 8, done: true },
      { name: 'Strength training', streak: 3, done: true },
      { name: 'Meal tracking', streak: 1, done: false },
    ],
    journalEntries: [
      { date: '2026-04-02', snippet: "I don't know who I am without the food comfort...", sentiment: 'distressed' },
      { date: '2026-04-01', snippet: 'Anxiety about taper is really getting to me', sentiment: 'negative' },
    ],
    chatSnippet: 'AI flagged emotional distress signals in journal',
  },
  {
    id: 'p5',
    firstName: 'Emma',
    lastName: 'Mitchell',
    tier: 'standard',
    medicationPhase: 'Peak Effect',
    riskScore: 18,
    behaviourScore: 84,
    weightTrend: 'down',
    lastEngagement: '2026-04-03',
    nextConsult: '2026-04-12',
    medication: 'Tirzepatide',
    dose: '5 mg',
    combSummary: { capability: 8, opportunity: 8, motivation: 9 },
    protocol: 'Habit stacking (maintenance phase)',
    weightHistory: [
      { week: 'W1', kg: 88 },
      { week: 'W2', kg: 87.0 },
      { week: 'W3', kg: 86.2 },
      { week: 'W4', kg: 85.5 },
      { week: 'W5', kg: 84.8 },
      { week: 'W6', kg: 84.0 },
    ],
    habitCompletions: [
      { name: 'Morning walk', streak: 28, done: true },
      { name: 'Meal prep', streak: 12, done: true },
      { name: 'Mindfulness', streak: 21, done: true },
    ],
    journalEntries: [
      { date: '2026-04-03', snippet: 'Feeling strong and in control. Down another kilo!', sentiment: 'positive' },
    ],
    chatSnippet: 'Celebrated 4-week streak milestone',
  },
  {
    id: 'p6',
    firstName: 'James',
    lastName: 'O\'Brien',
    tier: 'concierge',
    medicationPhase: 'Consolidation',
    riskScore: 25,
    behaviourScore: 71,
    weightTrend: 'down',
    lastEngagement: '2026-04-03',
    nextConsult: '2026-04-06',
    medication: 'Semaglutide',
    dose: '1.7 mg',
    combSummary: { capability: 7, opportunity: 7, motivation: 7 },
    protocol: 'Environmental restructure + identity reinforcement',
    weightHistory: [
      { week: 'W1', kg: 115 },
      { week: 'W2', kg: 114.0 },
      { week: 'W3', kg: 113.2 },
      { week: 'W4', kg: 112.5 },
      { week: 'W5', kg: 111.8 },
      { week: 'W6', kg: 111.0 },
    ],
    habitCompletions: [
      { name: 'Home-cooked dinner', streak: 9, done: true },
      { name: 'Lunchtime walk', streak: 6, done: true },
      { name: 'Track meals', streak: 4, done: false },
    ],
    journalEntries: [
      { date: '2026-04-03', snippet: 'Wife noticed the difference. Kids said I have more energy.', sentiment: 'positive' },
    ],
    chatSnippet: 'Discussed social dining strategies for corporate events',
  },
  {
    id: 'p7',
    firstName: 'Priya',
    lastName: 'Sharma',
    tier: 'standard',
    medicationPhase: 'Pre-Medication',
    riskScore: 52,
    behaviourScore: 35,
    weightTrend: 'up',
    lastEngagement: '2026-04-02',
    nextConsult: '2026-04-04',
    medication: 'Pending',
    dose: '—',
    combSummary: { capability: 4, opportunity: 5, motivation: 6 },
    protocol: 'Education + graded task (onboarding)',
    weightHistory: [
      { week: 'W1', kg: 96 },
      { week: 'W2', kg: 96.5 },
      { week: 'W3', kg: 97.0 },
      { week: 'W4', kg: 96.8 },
      { week: 'W5', kg: 97.2 },
      { week: 'W6', kg: 97.5 },
    ],
    habitCompletions: [
      { name: 'Food diary', streak: 2, done: true },
      { name: 'Walk 20 min', streak: 0, done: false },
    ],
    journalEntries: [
      { date: '2026-04-02', snippet: 'Nervous about starting medication but ready to try', sentiment: 'neutral' },
    ],
    chatSnippet: 'Completed onboarding COM-B assessment',
  },
  {
    id: 'p8',
    firstName: 'Mark',
    lastName: 'Thompson',
    tier: 'standard',
    medicationPhase: 'Post-Medication',
    riskScore: 33,
    behaviourScore: 76,
    weightTrend: 'stable',
    lastEngagement: '2026-04-03',
    nextConsult: '2026-04-14',
    medication: 'Completed',
    dose: '—',
    combSummary: { capability: 8, opportunity: 7, motivation: 8 },
    protocol: 'Relapse prevention + identity reinforcement (maintenance)',
    weightHistory: [
      { week: 'W1', kg: 89 },
      { week: 'W2', kg: 89.2 },
      { week: 'W3', kg: 88.8 },
      { week: 'W4', kg: 89.0 },
      { week: 'W5', kg: 88.7 },
      { week: 'W6', kg: 88.9 },
    ],
    habitCompletions: [
      { name: 'Strength training', streak: 15, done: true },
      { name: 'Meal prep', streak: 10, done: true },
      { name: 'Weekly weigh-in', streak: 22, done: true },
    ],
    journalEntries: [
      { date: '2026-04-03', snippet: 'Maintaining well. Feeling confident about the long term.', sentiment: 'positive' },
    ],
    chatSnippet: 'Reviewed 6-month maintenance plan',
  },
];

const alerts = [
  {
    id: 'a1',
    patientId: 'p1',
    patientName: 'Sarah Chen',
    type: 'weight_plateau',
    message: 'Weight plateau for 3 weeks',
    severity: 'medium' as const,
    createdAt: '2026-04-02T09:15:00',
  },
  {
    id: 'a2',
    patientId: 'p2',
    patientName: 'Tom Williams',
    type: 'missed_medication',
    message: 'Missed 2 medication doses',
    severity: 'high' as const,
    createdAt: '2026-04-02T14:30:00',
  },
  {
    id: 'a3',
    patientId: 'p3',
    patientName: 'Lisa Park',
    type: 'declining_engagement',
    message: 'Declining app engagement, last login 5 days ago',
    severity: 'medium' as const,
    createdAt: '2026-04-01T11:00:00',
  },
  {
    id: 'a4',
    patientId: 'p4',
    patientName: 'David Kumar',
    type: 'emotional_distress',
    message: 'Emotional distress signals in journal',
    severity: 'high' as const,
    createdAt: '2026-04-02T16:45:00',
  },
];

// ── Helpers ────────────────────────────────────────────────

function riskColor(score: number) {
  if (score < 30) return 'bg-emerald-100 text-emerald-700';
  if (score <= 60) return 'bg-amber-100 text-amber-700';
  return 'bg-red-100 text-red-700';
}

function riskDot(score: number) {
  if (score < 30) return 'bg-emerald-500';
  if (score <= 60) return 'bg-amber-500';
  return 'bg-red-500';
}

function severityBadge(s: 'low' | 'medium' | 'high') {
  if (s === 'high') return 'bg-red-100 text-red-700 border-red-200';
  if (s === 'medium') return 'bg-amber-100 text-amber-700 border-amber-200';
  return 'bg-slate-100 text-slate-600 border-slate-200';
}

function formatDate(d: string) {
  return new Date(d).toLocaleDateString('en-AU', {
    day: 'numeric',
    month: 'short',
  });
}

function sentimentColor(s: string) {
  if (s === 'positive') return 'text-emerald-600';
  if (s === 'negative') return 'text-amber-600';
  if (s === 'distressed') return 'text-red-600';
  return 'text-slate-500';
}

// ── Sparkline ──────────────────────────────────────────────

function Sparkline({ data }: { data: { week: string; kg: number }[] }) {
  return (
    <div className="w-20 h-8">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <Line
            type="monotone"
            dataKey="kg"
            stroke="#0D9488"
            strokeWidth={1.5}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

// ── Weight Chart ───────────────────────────────────────────

function WeightChart({ data }: { data: { week: string; kg: number }[] }) {
  return (
    <div className="h-48">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
          <XAxis dataKey="week" tick={{ fontSize: 11 }} stroke="#94A3B8" />
          <YAxis
            domain={['dataMin - 1', 'dataMax + 1']}
            tick={{ fontSize: 11 }}
            stroke="#94A3B8"
          />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="kg"
            stroke="#0D9488"
            strokeWidth={2}
            dot={{ r: 3, fill: '#0D9488' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

// ── COM-B Mini Bar ─────────────────────────────────────────

function COMBBar({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center gap-2 text-xs">
      <span className="w-20 text-slate-500">{label}</span>
      <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-teal-500 rounded-full"
          style={{ width: `${value * 10}%` }}
        />
      </div>
      <span className="w-4 text-right text-slate-600 font-medium">{value}</span>
    </div>
  );
}

// ── Page Component ─────────────────────────────────────────

type SortKey = 'riskScore' | 'behaviourScore' | 'lastName';
type SortDir = 'asc' | 'desc';

export default function ClinicalDashboard() {
  const [selectedPatient, setSelectedPatient] = useState<MockPatient | null>(null);
  const [sortKey, setSortKey] = useState<SortKey>('riskScore');
  const [sortDir, setSortDir] = useState<SortDir>('desc');
  const [searchQuery, setSearchQuery] = useState('');
  const [resolvedAlerts, setResolvedAlerts] = useState<string[]>([]);

  const activeAlerts = alerts.filter((a) => !resolvedAlerts.includes(a.id));

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDir(key === 'riskScore' ? 'desc' : 'asc');
    }
  };

  const sortedPatients = useMemo(() => {
    let list = [...patients];
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.firstName.toLowerCase().includes(q) ||
          p.lastName.toLowerCase().includes(q)
      );
    }
    list.sort((a, b) => {
      const aVal = a[sortKey];
      const bVal = b[sortKey];
      if (typeof aVal === 'string' && typeof bVal === 'string') {
        return sortDir === 'asc'
          ? aVal.localeCompare(bVal)
          : bVal.localeCompare(aVal);
      }
      return sortDir === 'asc'
        ? (aVal as number) - (bVal as number)
        : (bVal as number) - (aVal as number);
    });
    return list;
  }, [sortKey, sortDir, searchQuery]);

  const SortIcon = ({ col }: { col: SortKey }) => {
    if (sortKey !== col) return <ChevronDown className="w-3 h-3 text-slate-300" />;
    return sortDir === 'asc' ? (
      <ChevronUp className="w-3 h-3 text-teal-400" />
    ) : (
      <ChevronDown className="w-3 h-3 text-teal-400" />
    );
  };

  // Stats
  const totalActive = patients.length;
  const avgBehaviour = Math.round(
    patients.reduce((s, p) => s + p.behaviourScore, 0) / patients.length
  );
  const highRisk = patients.filter((p) => p.riskScore > 60).length;
  const consultsThisWeek = patients.filter((p) => {
    const d = new Date(p.nextConsult);
    const now = new Date('2026-04-03');
    const diff = (d.getTime() - now.getTime()) / 86400000;
    return diff >= 0 && diff <= 7;
  }).length;

  return (
    <div className="p-6 space-y-6">
      {/* Quick Stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          {
            label: 'Active Patients',
            value: totalActive,
            icon: Users,
            color: 'text-teal-600 bg-teal-50',
          },
          {
            label: 'Avg Behaviour Score',
            value: avgBehaviour,
            icon: TrendingUp,
            color: 'text-blue-600 bg-blue-50',
          },
          {
            label: 'High Risk',
            value: highRisk,
            icon: AlertTriangle,
            color: 'text-red-600 bg-red-50',
          },
          {
            label: 'Consults This Week',
            value: consultsThisWeek,
            icon: Calendar,
            color: 'text-amber-600 bg-amber-50',
          },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <div
              key={s.label}
              className="bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-4"
            >
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${s.color}`}>
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-800">{s.value}</div>
                <div className="text-xs text-slate-500">{s.label}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Alerts Panel */}
      {activeAlerts.length > 0 && (
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h2 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            Active Alerts ({activeAlerts.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {activeAlerts.map((alert) => (
              <div
                key={alert.id}
                className="flex items-start gap-3 p-3 rounded-lg border border-slate-100 bg-slate-50/50"
              >
                <div
                  className={`mt-0.5 w-2 h-2 rounded-full shrink-0 ${
                    alert.severity === 'high' ? 'bg-red-500' : 'bg-amber-500'
                  }`}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm text-slate-800">
                      {alert.patientName}
                    </span>
                    <span
                      className={`text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded border ${severityBadge(
                        alert.severity
                      )}`}
                    >
                      {alert.severity}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">{alert.message}</p>
                  <div className="text-[10px] text-slate-400 mt-1">
                    {new Date(alert.createdAt).toLocaleString('en-AU', {
                      day: 'numeric',
                      month: 'short',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </div>
                </div>
                <div className="flex gap-1 shrink-0">
                  <button
                    onClick={() => setResolvedAlerts([...resolvedAlerts, alert.id])}
                    className="text-[10px] px-2 py-1 rounded bg-emerald-50 text-emerald-700 hover:bg-emerald-100 font-medium"
                  >
                    Resolve
                  </button>
                  <button className="text-[10px] px-2 py-1 rounded bg-blue-50 text-blue-700 hover:bg-blue-100 font-medium">
                    Contact
                  </button>
                  <button className="text-[10px] px-2 py-1 rounded bg-red-50 text-red-700 hover:bg-red-100 font-medium">
                    Escalate
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Patient Table */}
      <div className="bg-white rounded-xl border border-slate-200">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-slate-700">Patient Overview</h2>
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search patients..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-3 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-400 w-56"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-left">
                <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Patient
                </th>
                <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Tier
                </th>
                <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Phase
                </th>
                <th
                  className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider cursor-pointer select-none"
                  onClick={() => toggleSort('riskScore')}
                >
                  <span className="flex items-center gap-1">
                    Risk <SortIcon col="riskScore" />
                  </span>
                </th>
                <th
                  className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider cursor-pointer select-none"
                  onClick={() => toggleSort('behaviourScore')}
                >
                  <span className="flex items-center gap-1">
                    Behaviour <SortIcon col="behaviourScore" />
                  </span>
                </th>
                <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Weight
                </th>
                <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Last Engaged
                </th>
                <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Next Consult
                </th>
              </tr>
            </thead>
            <tbody>
              {sortedPatients.map((p) => (
                <tr
                  key={p.id}
                  className="border-b border-slate-50 hover:bg-slate-50/80 cursor-pointer transition-colors"
                  onClick={() => setSelectedPatient(p)}
                >
                  <td className="px-4 py-3">
                    <div className="font-medium text-slate-800">
                      {p.firstName} {p.lastName}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full ${
                        p.tier === 'concierge'
                          ? 'bg-amber-100 text-amber-700'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {p.tier}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-500">{p.medicationPhase}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${riskDot(p.riskScore)}`} />
                      <span
                        className={`text-xs font-semibold px-2 py-0.5 rounded ${riskColor(
                          p.riskScore
                        )}`}
                      >
                        {p.riskScore}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-xs font-semibold text-slate-700">
                      {p.behaviourScore}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Sparkline data={p.weightHistory} />
                      {p.weightTrend === 'down' && (
                        <ArrowDown className="w-3 h-3 text-emerald-500" />
                      )}
                      {p.weightTrend === 'up' && (
                        <ArrowUp className="w-3 h-3 text-red-500" />
                      )}
                      {p.weightTrend === 'stable' && (
                        <Minus className="w-3 h-3 text-slate-400" />
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-500">
                    {formatDate(p.lastEngagement)}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-500">
                    {formatDate(p.nextConsult)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Patient Detail Modal */}
      {selectedPatient && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[85vh] overflow-y-auto m-4">
            {/* Header */}
            <div className="sticky top-0 bg-white border-b border-slate-200 p-5 flex items-center justify-between rounded-t-2xl z-10">
              <div>
                <h2 className="text-lg font-bold text-slate-800">
                  {selectedPatient.firstName} {selectedPatient.lastName}
                </h2>
                <div className="flex items-center gap-2 mt-1">
                  <span
                    className={`text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full ${
                      selectedPatient.tier === 'concierge'
                        ? 'bg-amber-100 text-amber-700'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {selectedPatient.tier}
                  </span>
                  <span className="text-xs text-slate-500">
                    {selectedPatient.medication} {selectedPatient.dose}
                  </span>
                  <span className="text-xs text-slate-400">|</span>
                  <span className="text-xs text-slate-500">
                    {selectedPatient.medicationPhase}
                  </span>
                </div>
              </div>
              <button
                onClick={() => setSelectedPatient(null)}
                className="p-1 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>

            <div className="p-5 space-y-5">
              {/* Risk + Behaviour scores */}
              <div className="flex gap-4">
                <div
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg ${riskColor(
                    selectedPatient.riskScore
                  )}`}
                >
                  <Shield className="w-4 h-4" />
                  <span className="text-sm font-semibold">
                    Risk: {selectedPatient.riskScore}
                  </span>
                </div>
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-blue-50 text-blue-700">
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-sm font-semibold">
                    Behaviour: {selectedPatient.behaviourScore}
                  </span>
                </div>
              </div>

              {/* COM-B Profile */}
              <div>
                <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                  COM-B Profile
                </h3>
                <div className="space-y-1.5">
                  <COMBBar label="Capability" value={selectedPatient.combSummary.capability} />
                  <COMBBar label="Opportunity" value={selectedPatient.combSummary.opportunity} />
                  <COMBBar label="Motivation" value={selectedPatient.combSummary.motivation} />
                </div>
              </div>

              {/* Protocol */}
              <div>
                <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                  Current Intervention Protocol
                </h3>
                <p className="text-sm text-slate-700">{selectedPatient.protocol}</p>
              </div>

              {/* Weight Chart */}
              <div>
                <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                  Weight Trend
                </h3>
                <WeightChart data={selectedPatient.weightHistory} />
              </div>

              {/* Habits */}
              <div>
                <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                  Recent Habit Completions
                </h3>
                <div className="space-y-2">
                  {selectedPatient.habitCompletions.map((h) => (
                    <div
                      key={h.name}
                      className="flex items-center justify-between p-2 rounded-lg border border-slate-100"
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                            h.done
                              ? 'bg-emerald-100 text-emerald-600'
                              : 'bg-slate-100 text-slate-400'
                          }`}
                        >
                          {h.done ? '✓' : '—'}
                        </div>
                        <span className="text-sm text-slate-700">{h.name}</span>
                      </div>
                      <span className="text-xs text-slate-500">
                        {h.streak > 0 ? `${h.streak}-day streak` : 'No streak'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Journal */}
              <div>
                <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                  Recent Journal Entries
                </h3>
                <div className="space-y-2">
                  {selectedPatient.journalEntries.map((j, i) => (
                    <div key={i} className="p-3 rounded-lg border border-slate-100">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-slate-400">{formatDate(j.date)}</span>
                        <span
                          className={`text-[10px] font-semibold uppercase ${sentimentColor(
                            j.sentiment
                          )}`}
                        >
                          {j.sentiment}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 italic">&ldquo;{j.snippet}&rdquo;</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Chat */}
              <div>
                <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                  Last Chat Summary
                </h3>
                <p className="text-sm text-slate-600">{selectedPatient.chatSnippet}</p>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-2">
                <button className="flex items-center gap-2 px-4 py-2.5 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors text-sm font-medium">
                  <Phone className="w-4 h-4" />
                  Schedule Call
                </button>
                <button className="flex items-center gap-2 px-4 py-2.5 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors text-sm font-medium">
                  <MessageSquare className="w-4 h-4" />
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
