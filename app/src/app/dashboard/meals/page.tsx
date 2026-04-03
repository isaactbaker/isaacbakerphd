'use client';

import { useState } from 'react';
import {
  Coffee,
  Sun,
  Sunset,
  Cookie,
  Camera,
  Check,
} from 'lucide-react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  Tooltip,
} from 'recharts';
import type { MealType, MealEntry } from '@/types';

// --- Types & helpers ---

type MealSlot = 'breakfast' | 'lunch' | 'dinner' | 'snack';

const mealSlots: { slot: MealSlot; label: string; icon: typeof Coffee }[] = [
  { slot: 'breakfast', label: 'Breakfast', icon: Coffee },
  { slot: 'lunch', label: 'Lunch', icon: Sun },
  { slot: 'dinner', label: 'Dinner', icon: Sunset },
  { slot: 'snack', label: 'Snack', icon: Cookie },
];

const mealTypes: { type: MealType; label: string; colour: string }[] = [
  { type: 'home_cooked', label: 'Home-cooked', colour: 'border-emerald-400 bg-emerald-50 text-emerald-700' },
  { type: 'takeaway', label: 'Takeaway', colour: 'border-amber-400 bg-amber-50 text-amber-700' },
  { type: 'restaurant', label: 'Restaurant', colour: 'border-blue-400 bg-blue-50 text-blue-700' },
  { type: 'meal_prep', label: 'Meal prep', colour: 'border-purple-400 bg-purple-50 text-purple-700' },
  { type: 'skipped', label: 'Skipped', colour: 'border-slate-300 bg-slate-50 text-slate-500' },
];

// --- Mock weekly data ---

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const mockWeekEntries: Record<string, Record<MealSlot, MealType | null>> = {
  Mon: { breakfast: 'home_cooked', lunch: 'meal_prep', dinner: 'home_cooked', snack: null },
  Tue: { breakfast: 'home_cooked', lunch: 'takeaway', dinner: 'home_cooked', snack: 'home_cooked' },
  Wed: { breakfast: 'skipped', lunch: 'home_cooked', dinner: 'restaurant', snack: null },
  Thu: { breakfast: 'home_cooked', lunch: 'meal_prep', dinner: 'home_cooked', snack: null },
  Fri: { breakfast: 'home_cooked', lunch: 'takeaway', dinner: 'takeaway', snack: null },
  Sat: { breakfast: null, lunch: null, dinner: null, snack: null },
  Sun: { breakfast: null, lunch: null, dinner: null, snack: null },
};

// Compute summary for the week
function computeSummary() {
  const counts: Record<MealType, number> = {
    home_cooked: 0,
    takeaway: 0,
    restaurant: 0,
    meal_prep: 0,
    skipped: 0,
  };
  Object.values(mockWeekEntries).forEach((slots) => {
    Object.values(slots).forEach((t) => {
      if (t) counts[t]++;
    });
  });
  return counts;
}

const summary = computeSummary();
const pieData = mealTypes
  .map((m) => ({ name: m.label, value: summary[m.type] }))
  .filter((d) => d.value > 0);
const PIE_COLOURS = ['#10B981', '#F59E0B', '#3B82F6', '#8B5CF6', '#94A3B8'];

export default function MealsPage() {
  const [todayMeals, setTodayMeals] = useState<Record<MealSlot, MealType | null>>({
    breakfast: null,
    lunch: null,
    dinner: null,
    snack: null,
  });

  function classify(slot: MealSlot, type: MealType) {
    setTodayMeals((prev) => ({ ...prev, [slot]: type }));
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-[#1E293B]">Meal Tracking</h1>
        <p className="text-sm text-slate-500">
          No calorie counting here. Just classify each meal — takes 5 seconds.
        </p>
      </div>

      {/* Today's meal cards */}
      <section className="space-y-4">
        <h2 className="text-sm font-semibold text-[#1E293B]">Today — {new Date().toLocaleDateString('en-AU', { weekday: 'long', day: 'numeric', month: 'long' })}</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {mealSlots.map(({ slot, label, icon: Icon }) => {
            const selected = todayMeals[slot];
            return (
              <div key={slot} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0D9488]/10">
                    <Icon className="h-5 w-5 text-[#0D9488]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[#1E293B]">{label}</h3>
                    {selected ? (
                      <p className="text-xs text-emerald-600 font-medium">Logged</p>
                    ) : (
                      <p className="text-xs text-slate-400">Tap to classify</p>
                    )}
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {mealTypes.map((m) => (
                    <button
                      key={m.type}
                      onClick={() => classify(slot, m.type)}
                      className={`inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                        selected === m.type
                          ? m.colour + ' ring-2 ring-offset-1 ring-current'
                          : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {selected === m.type && <Check className="h-3 w-3" />}
                      {m.label}
                    </button>
                  ))}
                </div>

                {/* Photo placeholder */}
                <button className="mt-3 flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-600">
                  <Camera className="h-3.5 w-3.5" /> Add photo (optional)
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Weekly summary */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-sm font-semibold text-[#1E293B]">This Week&apos;s Overview</h2>

        <div className="mt-4 grid gap-6 lg:grid-cols-2">
          {/* Pie chart */}
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={3}
                  dataKey="value"
                  label={({ name, value }) => `${name} (${value})`}
                >
                  {pieData.map((_, i) => (
                    <Cell key={i} fill={PIE_COLOURS[i % PIE_COLOURS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend iconSize={10} wrapperStyle={{ fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Day-by-day grid */}
          <div>
            <div className="grid grid-cols-8 gap-1 text-[10px] font-medium text-slate-400">
              <div />
              {days.map((d) => (
                <div key={d} className="text-center">{d}</div>
              ))}
            </div>
            {mealSlots.map(({ slot, label }) => (
              <div key={slot} className="mt-1 grid grid-cols-8 items-center gap-1">
                <span className="text-[10px] text-slate-500 truncate">{label}</span>
                {days.map((day) => {
                  const val = mockWeekEntries[day]?.[slot];
                  const colourMap: Record<string, string> = {
                    home_cooked: 'bg-emerald-400',
                    takeaway: 'bg-amber-400',
                    restaurant: 'bg-blue-400',
                    meal_prep: 'bg-purple-400',
                    skipped: 'bg-slate-300',
                  };
                  return (
                    <div
                      key={day}
                      className={`mx-auto h-5 w-5 rounded ${val ? colourMap[val] : 'border border-dashed border-slate-200 bg-white'}`}
                      title={val ? `${label} ${day}: ${val.replace('_', ' ')}` : `${label} ${day}: not logged`}
                    />
                  );
                })}
              </div>
            ))}
            <div className="mt-3 flex flex-wrap gap-3">
              {mealTypes.map((m, i) => (
                <div key={m.type} className="flex items-center gap-1 text-[10px] text-slate-500">
                  <div className={`h-2.5 w-2.5 rounded-sm`} style={{ backgroundColor: PIE_COLOURS[i] }} />
                  {m.label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
