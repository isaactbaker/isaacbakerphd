'use client';

import {
  Activity,
  ArrowRight,
  Battery,
  Calendar,
  Clock,
  Download,
  Heart,
  MessageSquare,
  Moon,
  TrendingDown,
  Zap,
} from 'lucide-react';
import {
  LineChart,
  Line,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  AreaChart,
  Area,
} from 'recharts';

// ── Mock data ──────────────────────────────────────────────

const weightData = [
  { date: 'Jan', kg: 118.2 },
  { date: 'Feb', kg: 116.5 },
  { date: 'Mar', kg: 114.8 },
  { date: 'Apr', kg: 113.2 },
  { date: 'May', kg: 112.5 },
  { date: 'Jun', kg: 111.8 },
  { date: 'Jul', kg: 111.0 },
];

const glucoseData = [
  { time: '6am', mmol: 5.2 },
  { time: '8am', mmol: 6.8 },
  { time: '10am', mmol: 5.9 },
  { time: '12pm', mmol: 7.1 },
  { time: '2pm', mmol: 6.2 },
  { time: '4pm', mmol: 5.5 },
  { time: '6pm', mmol: 6.9 },
  { time: '8pm', mmol: 6.1 },
  { time: '10pm', mmol: 5.4 },
];

const sleepData = [
  { day: 'Mon', score: 82 },
  { day: 'Tue', score: 76 },
  { day: 'Wed', score: 88 },
  { day: 'Thu', score: 71 },
  { day: 'Fri', score: 85 },
  { day: 'Sat', score: 91 },
  { day: 'Sun', score: 87 },
];

// ── Page Component ─────────────────────────────────────────

export default function ConciergeDashboard() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-8 space-y-8">
      {/* Executive Summary */}
      <div className="bg-[#1E293B] rounded-2xl border border-slate-700/50 p-6">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-1.5 h-1.5 rounded-full bg-[#D4A574]" />
          <h2 className="text-xs font-semibold uppercase tracking-widest text-[#D4A574]">
            Executive Summary
          </h2>
        </div>
        <p className="text-slate-300 leading-relaxed text-sm">
          James, your programme is tracking ahead of schedule. You&apos;ve lost{' '}
          <span className="text-white font-semibold">7.2 kg</span> over 7 months
          (6.1% total body weight), placing you in the{' '}
          <span className="text-white font-semibold">top quartile</span> for this
          stage. Behavioural automaticity is at 72% — your evening meal routines
          are now largely habitual. Key focus for April: maintaining lean mass
          during the consolidation phase and optimising sleep quality, which has
          shown recent variability.
        </p>
      </div>

      {/* Quick actions row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <button className="bg-[#D4A574] text-[#1E293B] rounded-xl p-4 flex items-center gap-3 hover:bg-[#C4956A] transition-colors group">
          <MessageSquare className="w-5 h-5" />
          <div className="text-left flex-1">
            <div className="font-semibold text-sm">Message Your Team</div>
            <div className="text-xs opacity-70">Avg response: 12 min</div>
          </div>
          <ArrowRight className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity" />
        </button>

        <button className="bg-[#1E293B] border border-slate-700/50 text-slate-300 rounded-xl p-4 flex items-center gap-3 hover:border-slate-600 transition-colors">
          <Calendar className="w-5 h-5 text-[#D4A574]" />
          <div className="text-left flex-1">
            <div className="font-medium text-sm text-white">Next Strategy Session</div>
            <div className="text-xs">Thu 6 Apr, 10:00 AEST</div>
          </div>
        </button>

        <button className="bg-[#1E293B] border border-slate-700/50 text-slate-300 rounded-xl p-4 flex items-center gap-3 hover:border-slate-600 transition-colors">
          <Activity className="w-5 h-5 text-[#D4A574]" />
          <div className="text-left flex-1">
            <div className="font-medium text-sm text-white">Pathology Due</div>
            <div className="text-xs">Bloods — 14 Apr at Dorevitch</div>
          </div>
        </button>
      </div>

      {/* Biometrics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weight trend */}
        <div className="bg-[#1E293B] rounded-2xl border border-slate-700/50 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-white">Weight Trend</h3>
            <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-medium">
              <TrendingDown className="w-3.5 h-3.5" />
              -7.2 kg total
            </div>
          </div>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weightData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#94A3B8' }} stroke="#334155" />
                <YAxis
                  domain={['dataMin - 1', 'dataMax + 1']}
                  tick={{ fontSize: 11, fill: '#94A3B8' }}
                  stroke="#334155"
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0F172A',
                    border: '1px solid #334155',
                    borderRadius: '8px',
                    color: '#E2E8F0',
                    fontSize: '12px',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="kg"
                  stroke="#D4A574"
                  strokeWidth={2}
                  dot={{ r: 3, fill: '#D4A574', stroke: '#D4A574' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-slate-700/50">
            <div>
              <div className="text-lg font-bold text-white">111.0</div>
              <div className="text-xs text-slate-400">Current (kg)</div>
            </div>
            <div>
              <div className="text-lg font-bold text-white">28.4%</div>
              <div className="text-xs text-slate-400">Body Fat</div>
            </div>
            <div>
              <div className="text-lg font-bold text-white">79.5</div>
              <div className="text-xs text-slate-400">Lean Mass (kg)</div>
            </div>
          </div>
        </div>

        {/* Recent bloods */}
        <div className="bg-[#1E293B] rounded-2xl border border-slate-700/50 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-white">Recent Bloods Summary</h3>
            <span className="text-xs text-slate-400">12 Mar 2026</span>
          </div>
          <div className="space-y-3">
            {[
              { label: 'HbA1c', value: '5.4%', status: 'normal', note: 'Down from 5.8%' },
              { label: 'Total Cholesterol', value: '4.8 mmol/L', status: 'normal', note: 'Improved' },
              { label: 'LDL', value: '2.9 mmol/L', status: 'borderline', note: 'Monitor' },
              { label: 'HDL', value: '1.4 mmol/L', status: 'normal', note: 'Good' },
              { label: 'Triglycerides', value: '1.2 mmol/L', status: 'normal', note: 'Down from 1.8' },
              { label: 'ALT', value: '28 U/L', status: 'normal', note: 'Within range' },
              { label: 'TSH', value: '2.1 mIU/L', status: 'normal', note: 'Stable' },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between py-2 border-b border-slate-700/30 last:border-0"
              >
                <span className="text-sm text-slate-300">{item.label}</span>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-white">{item.value}</span>
                  <span
                    className={`text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full ${
                      item.status === 'normal'
                        ? 'bg-emerald-900/40 text-emerald-400'
                        : 'bg-amber-900/40 text-amber-400'
                    }`}
                  >
                    {item.note}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Wearable Data */}
      <div>
        <h2 className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-4">
          Wearable Data
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Sleep */}
          <div className="bg-[#1E293B] rounded-2xl border border-slate-700/50 p-5">
            <div className="flex items-center gap-2 mb-3">
              <Moon className="w-4 h-4 text-indigo-400" />
              <h3 className="text-sm font-medium text-white">Sleep Score</h3>
            </div>
            <div className="flex items-end gap-2 mb-3">
              <span className="text-3xl font-bold text-white">85</span>
              <span className="text-xs text-slate-400 mb-1">/ 100 avg this week</span>
            </div>
            <div className="h-20">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={sleepData}>
                  <defs>
                    <linearGradient id="sleepGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#818CF8" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#818CF8" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <Area
                    type="monotone"
                    dataKey="score"
                    stroke="#818CF8"
                    strokeWidth={2}
                    fill="url(#sleepGrad)"
                  />
                  <XAxis dataKey="day" tick={{ fontSize: 9, fill: '#64748B' }} axisLine={false} tickLine={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="text-xs text-slate-400 mt-2">via Oura Ring</div>
          </div>

          {/* HRV */}
          <div className="bg-[#1E293B] rounded-2xl border border-slate-700/50 p-5">
            <div className="flex items-center gap-2 mb-3">
              <Heart className="w-4 h-4 text-rose-400" />
              <h3 className="text-sm font-medium text-white">HRV</h3>
            </div>
            <div className="flex items-end gap-2 mb-3">
              <span className="text-3xl font-bold text-white">48</span>
              <span className="text-xs text-slate-400 mb-1">ms avg</span>
            </div>
            <div className="space-y-2">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-400">Resting HR</span>
                  <span className="text-white font-medium">62 bpm</span>
                </div>
                <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full w-[62%] bg-rose-400 rounded-full" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-400">Recovery</span>
                  <span className="text-white font-medium">Good</span>
                </div>
                <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full w-[75%] bg-emerald-400 rounded-full" />
                </div>
              </div>
            </div>
            <div className="text-xs text-slate-400 mt-3">via Oura Ring</div>
          </div>

          {/* Activity / CGM */}
          <div className="bg-[#1E293B] rounded-2xl border border-slate-700/50 p-5">
            <div className="flex items-center gap-2 mb-3">
              <Zap className="w-4 h-4 text-amber-400" />
              <h3 className="text-sm font-medium text-white">Glucose Trend</h3>
            </div>
            <div className="flex items-end gap-2 mb-3">
              <span className="text-3xl font-bold text-white">5.9</span>
              <span className="text-xs text-slate-400 mb-1">mmol/L avg today</span>
            </div>
            <div className="h-20">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={glucoseData}>
                  <defs>
                    <linearGradient id="glucoseGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FBBF24" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#FBBF24" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <Area
                    type="monotone"
                    dataKey="mmol"
                    stroke="#FBBF24"
                    strokeWidth={2}
                    fill="url(#glucoseGrad)"
                  />
                  <XAxis dataKey="time" tick={{ fontSize: 9, fill: '#64748B' }} axisLine={false} tickLine={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="text-xs text-slate-400 mt-2">via CGM (FreeStyle Libre)</div>
          </div>
        </div>
      </div>

      {/* Monthly Briefing + Schedule */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Briefing */}
        <div className="bg-[#1E293B] rounded-2xl border border-slate-700/50 p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-[#D4A574]" />
              <h3 className="text-sm font-semibold text-white">Monthly Briefing</h3>
            </div>
            <span className="text-xs text-slate-400">March 2026</span>
          </div>

          <div className="bg-[#0F172A] rounded-xl p-4 mb-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-12 bg-slate-700 rounded flex items-center justify-center">
                <span className="text-xs font-bold text-slate-300">PDF</span>
              </div>
              <div>
                <div className="text-sm font-medium text-white">
                  Executive Health Report — March 2026
                </div>
                <div className="text-xs text-slate-400">
                  14 pages | Generated 1 Apr 2026
                </div>
              </div>
            </div>
            <div className="text-xs text-slate-400 leading-relaxed mb-3">
              Includes: weight &amp; body composition trends, biomarker analysis, behavioural
              automaticity scores, sleep &amp; recovery data, clinical recommendations,
              and 90-day forecast.
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-[#D4A574] text-[#1E293B] rounded-lg text-sm font-semibold hover:bg-[#C4956A] transition-colors">
              <Download className="w-4 h-4" />
              Download Report
            </button>
          </div>

          <div className="text-xs text-slate-400">
            Your next briefing will be generated on 1 May 2026
          </div>
        </div>

        {/* Schedule */}
        <div className="bg-[#1E293B] rounded-2xl border border-slate-700/50 p-5">
          <h3 className="text-sm font-semibold text-white mb-4">Upcoming Schedule</h3>
          <div className="space-y-3">
            {[
              {
                date: 'Thu 6 Apr',
                time: '10:00',
                label: 'Strategy Session',
                with: 'Dr. Emily Watson',
                type: 'Video',
              },
              {
                date: 'Mon 14 Apr',
                time: '08:30',
                label: 'Pathology — Full Bloods',
                with: 'Dorevitch Pathology, Collins St',
                type: 'In-person',
              },
              {
                date: 'Thu 20 Apr',
                time: '10:00',
                label: 'Follow-up Consult',
                with: 'Dr. Emily Watson',
                type: 'Video',
              },
              {
                date: 'Mon 28 Apr',
                time: '14:00',
                label: 'DEXA Scan',
                with: 'MeasureUp, South Melbourne',
                type: 'In-person',
              },
            ].map((appt, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-3 rounded-lg bg-[#0F172A] border border-slate-700/30"
              >
                <div className="text-center shrink-0 w-12">
                  <div className="text-xs text-slate-400">{appt.date.split(' ')[0]}</div>
                  <div className="text-lg font-bold text-white">
                    {appt.date.split(' ')[1]}
                  </div>
                  <div className="text-xs text-slate-400">{appt.date.split(' ')[2]}</div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-white">{appt.label}</div>
                  <div className="text-xs text-slate-400">{appt.with}</div>
                  <div className="flex items-center gap-1.5 mt-1">
                    <Clock className="w-3 h-3 text-slate-500" />
                    <span className="text-xs text-slate-400">
                      {appt.time} AEST | {appt.type}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer spacer */}
      <div className="h-8" />
    </div>
  );
}
