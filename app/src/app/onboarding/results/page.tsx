'use client';

import { useEffect, useState, useMemo } from 'react';
import Link from 'next/link';
import type { COMBDimension, COMBSubDimension } from '@/types';

// ---------------------------------------------------------------------------
// Types & constants
// ---------------------------------------------------------------------------

interface DimensionResult {
  key: COMBSubDimension;
  dimension: COMBDimension;
  label: string;
  score: number; // 1-10
  blockers: string[];
  strengths: string[];
}

interface AnalysisResult {
  dimensions: DimensionResult[];
  habitLoops: { cue: string; routine: string; reward: string }[];
  environmentalTriggers: string[];
  identityNarrative: string;
  protocolFocus: string[];
}

const SUB_DIM_LABELS: Record<COMBSubDimension, string> = {
  physical_capability: 'Physical Capability',
  psychological_capability: 'Psychological Capability',
  physical_opportunity: 'Physical Opportunity',
  social_opportunity: 'Social Opportunity',
  reflective_motivation: 'Reflective Motivation',
  automatic_motivation: 'Automatic Motivation',
};

const SUB_DIM_ICONS: Record<COMBSubDimension, string> = {
  physical_capability: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z',
  psychological_capability: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z',
  physical_opportunity: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6',
  social_opportunity: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z',
  reflective_motivation: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
  automatic_motivation: 'M13 10V3L4 14h7v7l9-11h-7z',
};

// ---------------------------------------------------------------------------
// Analysis engine -- deterministic, no AI needed
// ---------------------------------------------------------------------------

function analyse(raw: Record<string, string | number | string[]>): AnalysisResult {
  // Helper: get numeric value, defaulting to 5
  const num = (id: string): number => {
    const v = raw[id];
    if (typeof v === 'number') return v;
    if (typeof v === 'string') { const n = Number(v); return isNaN(n) ? 5 : n; }
    return 5;
  };
  const str = (id: string): string => {
    const v = raw[id];
    if (typeof v === 'string') return v;
    if (Array.isArray(v)) return v.join(', ');
    return String(v ?? '');
  };

  // --- Scores ---
  const physCap: DimensionResult = {
    key: 'physical_capability',
    dimension: 'capability',
    label: 'Physical Capability',
    score: Math.round((num('pc_cooking') + num('pc_fitness')) / 2),
    blockers: [],
    strengths: [],
  };
  if (num('pc_cooking') <= 4) physCap.blockers.push('Low confidence in cooking healthy meals');
  if (num('pc_cooking') >= 7) physCap.strengths.push('Strong cooking skills to build on');
  if (num('pc_fitness') <= 3) physCap.blockers.push('Current fitness level is a barrier to exercise');
  if (num('pc_fitness') >= 7) physCap.strengths.push('Good baseline fitness');
  const limitations = raw['pc_limitations'];
  if (limitations && limitations !== 'No significant limitations') {
    physCap.blockers.push(`Physical limitation: ${Array.isArray(limitations) ? limitations.join(', ') : limitations}`);
    physCap.score = Math.max(1, physCap.score - 1);
  }

  const psychCap: DimensionResult = {
    key: 'psychological_capability',
    dimension: 'capability',
    label: 'Psychological Capability',
    score: Math.round(
      (num('pyc_portions') + (11 - num('pyc_comfort_eating')) + num('pyc_hunger_vs_emotion') + num('pyc_glp1_knowledge')) / 4,
    ),
    blockers: [],
    strengths: [],
  };
  if (num('pyc_portions') <= 4) psychCap.blockers.push('Limited understanding of portion sizes');
  if (num('pyc_comfort_eating') >= 7) psychCap.blockers.push('Comfort eating is a significant pattern');
  if (num('pyc_hunger_vs_emotion') <= 4) psychCap.blockers.push('Difficulty distinguishing hunger from emotional eating');
  if (num('pyc_hunger_vs_emotion') >= 7) psychCap.strengths.push('Good awareness of hunger vs emotional cues');
  if (num('pyc_glp1_knowledge') <= 3) psychCap.blockers.push('Limited knowledge about GLP-1 medications');

  const physOpp: DimensionResult = {
    key: 'physical_opportunity',
    dimension: 'opportunity',
    label: 'Physical Opportunity',
    score: Math.round((num('po_food_access') + Math.max(1, 11 - num('po_takeaway'))) / 2),
    blockers: [],
    strengths: [],
  };
  if (num('po_food_access') <= 4) physOpp.blockers.push('Limited access to fresh food and groceries');
  if (num('po_food_access') >= 7) physOpp.strengths.push('Good access to healthy food options');
  if (num('po_takeaway') >= 5) physOpp.blockers.push('High reliance on takeaway food');
  const living = str('po_living');
  if (living.includes('children')) physOpp.blockers.push('Family meal dynamics may add complexity');
  const work = str('po_work');
  if (work.includes('office')) physOpp.blockers.push('Office environment may limit meal control');

  const socOpp: DimensionResult = {
    key: 'social_opportunity',
    dimension: 'opportunity',
    label: 'Social Opportunity',
    score: Math.round((num('so_support') + (11 - num('so_social_eating'))) / 2),
    blockers: [],
    strengths: [],
  };
  if (num('so_support') <= 4) socOpp.blockers.push('Low social support for health goals');
  if (num('so_support') >= 7) socOpp.strengths.push('Strong social support network');
  if (num('so_social_eating') >= 7) socOpp.blockers.push('Social situations frequently trigger overeating');
  const partner = str('so_partner');
  if (partner.includes('Yes')) socOpp.strengths.push('Has a potential accountability partner');
  if (partner.includes('solo')) socOpp.blockers.push('No immediate support partner identified');

  const refMot: DimensionResult = {
    key: 'reflective_motivation',
    dimension: 'motivation',
    label: 'Reflective Motivation',
    score: Math.round((num('rm_importance') + num('rm_confidence')) / 2),
    blockers: [],
    strengths: [],
  };
  if (num('rm_importance') >= 7) refMot.strengths.push('High motivation and readiness to change');
  if (num('rm_confidence') <= 4) refMot.blockers.push('Low self-efficacy around long-term change');
  if (num('rm_confidence') >= 7) refMot.strengths.push('Strong belief in ability to change');
  if (num('rm_past_attempts') >= 5) refMot.blockers.push('Multiple past attempts may have eroded confidence');
  const reason = str('rm_reason');

  const autoMot: DimensionResult = {
    key: 'automatic_motivation',
    dimension: 'motivation',
    label: 'Automatic Motivation',
    score: Math.round(((11 - num('am_unconscious_eating')) + num('am_healthy_identity')) / 2),
    blockers: [],
    strengths: [],
  };
  if (num('am_unconscious_eating') >= 7) autoMot.blockers.push('Frequent unconscious eating patterns');
  if (num('am_healthy_identity') <= 4) autoMot.blockers.push('Does not currently identify as a healthy person');
  if (num('am_healthy_identity') >= 7) autoMot.strengths.push('Already identifies with a healthy lifestyle');
  const identityType = str('am_identity_type');
  if (identityType.includes('yo-yo')) autoMot.blockers.push('History of weight cycling may reinforce a "dieter" identity');
  if (identityType.includes('always been')) autoMot.blockers.push('Long-held identity tied to being overweight');

  const dimensions = [physCap, psychCap, physOpp, socOpp, refMot, autoMot];

  // --- Habit loops ---
  const habitLoops: { cue: string; routine: string; reward: string }[] = [];
  if (num('pyc_comfort_eating') >= 6) {
    habitLoops.push({ cue: 'Stress or emotional discomfort', routine: 'Reaching for comfort food', reward: 'Temporary emotional relief' });
  }
  if (num('so_social_eating') >= 6) {
    habitLoops.push({ cue: 'Social gatherings or peer pressure', routine: 'Overeating in social settings', reward: 'Social belonging and enjoyment' });
  }
  if (num('am_unconscious_eating') >= 6) {
    habitLoops.push({ cue: 'Boredom or environmental cue', routine: 'Eating without conscious decision', reward: 'Momentary stimulation or comfort' });
  }
  if (num('po_takeaway') >= 5) {
    habitLoops.push({ cue: 'End of workday fatigue', routine: 'Ordering takeaway instead of cooking', reward: 'Convenience and instant gratification' });
  }

  // --- Environmental triggers ---
  const environmentalTriggers: string[] = [];
  if (work.includes('office')) environmentalTriggers.push('Office food culture (shared snacks, cafeteria)');
  if (work.includes('home')) environmentalTriggers.push('Proximity to kitchen when working from home');
  if (living.includes('children')) environmentalTriggers.push('Children\'s food in the household');
  if (num('po_takeaway') >= 4) environmentalTriggers.push('Easy access to takeaway/delivery apps');
  if (num('po_food_access') <= 5) environmentalTriggers.push('Limited healthy food options nearby');

  // --- Identity narrative ---
  const identityPrompt = str('am_identity_prompt');
  let identityNarrative = '';
  if (identityType.includes('always been')) {
    identityNarrative = 'Your weight has been part of your story for a long time. This program is about rewriting that story -- not erasing it, but adding a new chapter.';
  } else if (identityType.includes('used to be fit')) {
    identityNarrative = 'You know what it feels like to be fit. That knowledge is still inside you -- we are going to reconnect with it and build from there.';
  } else if (identityType.includes('crept up')) {
    identityNarrative = 'Gradual change is the hardest to notice but the easiest to reverse. Small, consistent shifts will work in your favour this time.';
  } else if (identityType.includes('yo-yo')) {
    identityNarrative = 'You have proven you can lose weight -- the challenge has been keeping it off. This program focuses on the permanent behaviour changes that make maintenance automatic.';
  }
  if (identityPrompt) {
    identityNarrative += ` You described yourself as someone who "${identityPrompt}" -- we will build on that.`;
  }

  // --- Protocol focus ---
  const protocolFocus: string[] = [];
  const sorted = [...dimensions].sort((a, b) => a.score - b.score);
  sorted.slice(0, 3).forEach((d) => {
    switch (d.key) {
      case 'physical_capability':
        protocolFocus.push('Cooking skills development and adapted exercise plans');
        break;
      case 'psychological_capability':
        protocolFocus.push('Emotional eating strategies and nutrition education');
        break;
      case 'physical_opportunity':
        protocolFocus.push('Environmental restructuring and meal planning systems');
        break;
      case 'social_opportunity':
        protocolFocus.push('Building social support and navigating social eating');
        break;
      case 'reflective_motivation':
        protocolFocus.push('Confidence-building through graded tasks and goal setting');
        break;
      case 'automatic_motivation':
        protocolFocus.push('Identity work and breaking unconscious eating patterns');
        break;
    }
  });
  if (reason) protocolFocus.push(`Anchored to your personal "why": ${reason}`);

  return { dimensions, habitLoops, environmentalTriggers, identityNarrative, protocolFocus };
}

// ---------------------------------------------------------------------------
// Radar chart (pure SVG)
// ---------------------------------------------------------------------------

function RadarChart({ dimensions }: { dimensions: DimensionResult[] }) {
  const cx = 150;
  const cy = 150;
  const r = 110;
  const levels = 5;
  const n = dimensions.length;

  const angleStep = (2 * Math.PI) / n;
  const startAngle = -Math.PI / 2;

  const point = (index: number, value: number) => {
    const angle = startAngle + index * angleStep;
    const dist = (value / 10) * r;
    return { x: cx + dist * Math.cos(angle), y: cy + dist * Math.sin(angle) };
  };

  const gridPolygons = Array.from({ length: levels }, (_, level) => {
    const val = ((level + 1) / levels) * 10;
    return dimensions.map((_, i) => point(i, val)).map((p) => `${p.x},${p.y}`).join(' ');
  });

  const dataPoints = dimensions.map((d, i) => point(i, d.score));
  const dataPolygon = dataPoints.map((p) => `${p.x},${p.y}`).join(' ');

  const dimColour = (dim: COMBDimension) => {
    switch (dim) {
      case 'capability': return '#0D9488';
      case 'opportunity': return '#F59E0B';
      case 'motivation': return '#1E293B';
    }
  };

  return (
    <div className="flex justify-center">
      <svg viewBox="0 0 300 300" className="w-full max-w-[360px]">
        {/* Grid */}
        {gridPolygons.map((poly, i) => (
          <polygon key={i} points={poly} fill="none" stroke="#E2E8F0" strokeWidth={1} />
        ))}
        {/* Axes */}
        {dimensions.map((_, i) => {
          const p = point(i, 10);
          return <line key={i} x1={cx} y1={cy} x2={p.x} y2={p.y} stroke="#E2E8F0" strokeWidth={1} />;
        })}
        {/* Data fill */}
        <polygon points={dataPolygon} fill="#0D9488" fillOpacity={0.15} stroke="#0D9488" strokeWidth={2} />
        {/* Data points */}
        {dataPoints.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={5} fill={dimColour(dimensions[i].dimension)} stroke="white" strokeWidth={2} />
        ))}
        {/* Labels */}
        {dimensions.map((d, i) => {
          const labelDist = r + 28;
          const angle = startAngle + i * angleStep;
          const lx = cx + labelDist * Math.cos(angle);
          const ly = cy + labelDist * Math.sin(angle);
          const anchor = Math.abs(Math.cos(angle)) < 0.1 ? 'middle' : Math.cos(angle) > 0 ? 'start' : 'end';
          return (
            <text
              key={i}
              x={lx}
              y={ly}
              textAnchor={anchor}
              dominantBaseline="central"
              className="text-[10px] font-medium"
              fill="#64748B"
            >
              {d.label.split(' ').map((word, wi) => (
                <tspan key={wi} x={lx} dy={wi === 0 ? 0 : 12}>
                  {word}
                </tspan>
              ))}
            </text>
          );
        })}
        {/* Score labels */}
        {dataPoints.map((p, i) => (
          <text key={`score-${i}`} x={p.x} y={p.y - 12} textAnchor="middle" className="text-[11px] font-bold" fill="#0D9488">
            {dimensions[i].score}
          </text>
        ))}
      </svg>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Score bar
// ---------------------------------------------------------------------------

function ScoreBar({ label, score, colour }: { label: string; score: number; colour: string }) {
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-[#1E293B]">{label}</span>
        <span className="text-sm font-bold" style={{ color: colour }}>{score}/10</span>
      </div>
      <div className="h-2.5 rounded-full bg-[#E2E8F0] overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700 ease-out"
          style={{ width: `${score * 10}%`, backgroundColor: colour }}
        />
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main page
// ---------------------------------------------------------------------------

export default function ResultsPage() {
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const rawStr = sessionStorage.getItem('comb_raw');
    if (rawStr) {
      try {
        const raw = JSON.parse(rawStr) as Record<string, string | number | string[]>;
        setAnalysis(analyse(raw));
      } catch {
        // ignore parse errors
      }
    }
    setLoaded(true);
  }, []);

  if (!loaded) {
    return (
      <main className="min-h-screen bg-[#FAFAF9] flex items-center justify-center">
        <div className="animate-pulse text-[#64748B]">Loading your profile...</div>
      </main>
    );
  }

  if (!analysis) {
    return (
      <main className="min-h-screen bg-[#FAFAF9] flex flex-col items-center justify-center gap-4 p-8">
        <p className="text-[#64748B]">No assessment data found. Please complete the assessment first.</p>
        <Link
          href="/onboarding"
          className="px-6 py-3 bg-[#0D9488] text-white rounded-xl font-semibold hover:bg-[#0F766E] transition-colors"
        >
          Start Assessment
        </Link>
      </main>
    );
  }

  const { dimensions, habitLoops, environmentalTriggers, identityNarrative, protocolFocus } = analysis;
  const allBlockers = dimensions.flatMap((d) => d.blockers.map((b) => ({ dimension: d.label, blocker: b })));
  const topBlockers = allBlockers.slice(0, 5);

  const dimColour = (dim: COMBDimension) => {
    switch (dim) {
      case 'capability': return '#0D9488';
      case 'opportunity': return '#D97706';
      case 'motivation': return '#1E293B';
    }
  };

  return (
    <main className="min-h-screen bg-[#FAFAF9]">
      {/* Header */}
      <div className="bg-[#1E293B] text-white">
        <div className="max-w-3xl mx-auto px-4 py-10 text-center">
          <p className="text-sm font-medium text-[#5EEAD4] mb-2 tracking-wide uppercase">Assessment Complete</p>
          <h1 className="text-3xl font-bold mb-3">Your Behavioural Architecture Profile</h1>
          <p className="text-[#94A3B8] max-w-xl mx-auto leading-relaxed">
            This is a map of your behaviour -- not a report card. Every person has a unique combination of
            strengths and barriers. Understanding yours is the first step toward lasting change.
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-10 space-y-10">
        {/* Radar chart */}
        <section className="bg-white rounded-2xl border border-[#E2E8F0] p-6 md:p-8 shadow-sm">
          <h2 className="text-lg font-bold text-[#1E293B] mb-1">COM-B Profile Overview</h2>
          <p className="text-sm text-[#64748B] mb-6">
            Your scores across the six behavioural dimensions. Lower scores indicate areas where targeted support will have the greatest impact.
          </p>
          <RadarChart dimensions={dimensions} />
          <div className="mt-8 space-y-3">
            {dimensions.map((d) => (
              <ScoreBar key={d.key} label={d.label} score={d.score} colour={dimColour(d.dimension)} />
            ))}
          </div>
          <div className="flex items-center gap-6 mt-6 pt-4 border-t border-[#E2E8F0]">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#0D9488]" />
              <span className="text-xs text-[#64748B]">Capability</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#D97706]" />
              <span className="text-xs text-[#64748B]">Opportunity</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#1E293B]" />
              <span className="text-xs text-[#64748B]">Motivation</span>
            </div>
          </div>
        </section>

        {/* Top blockers */}
        {topBlockers.length > 0 && (
          <section className="bg-white rounded-2xl border border-[#E2E8F0] p-6 md:p-8 shadow-sm">
            <h2 className="text-lg font-bold text-[#1E293B] mb-1">Identified Behavioural Blockers</h2>
            <p className="text-sm text-[#64748B] mb-6">
              These are the specific barriers your assessment highlighted. Your protocol will address each one.
            </p>
            <div className="space-y-4">
              {topBlockers.map((b, i) => (
                <div key={i} className="flex gap-4 items-start p-4 rounded-xl bg-[#FAFAF9] border border-[#E2E8F0]">
                  <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-[#FEF3C7] text-[#D97706] flex items-center justify-center font-bold text-sm">
                    {i + 1}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#1E293B]">{b.blocker}</p>
                    <p className="text-xs text-[#94A3B8] mt-0.5">{b.dimension}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Habit loops */}
        {habitLoops.length > 0 && (
          <section className="bg-white rounded-2xl border border-[#E2E8F0] p-6 md:p-8 shadow-sm">
            <h2 className="text-lg font-bold text-[#1E293B] mb-1">Habit Loops to Address</h2>
            <p className="text-sm text-[#64748B] mb-6">
              These are automatic behaviour patterns we have identified. Breaking a habit loop requires understanding all three parts: the cue, the routine, and the reward.
            </p>
            <div className="space-y-6">
              {habitLoops.map((loop, i) => (
                <div key={i} className="relative">
                  <div className="grid grid-cols-3 gap-3">
                    <div className="bg-[#FEF3C7] rounded-xl p-4 text-center">
                      <p className="text-[10px] font-semibold text-[#92400E] uppercase tracking-wider mb-1">Cue</p>
                      <p className="text-xs font-medium text-[#78350F]">{loop.cue}</p>
                    </div>
                    <div className="bg-[#F0FDFA] rounded-xl p-4 text-center">
                      <p className="text-[10px] font-semibold text-[#115E59] uppercase tracking-wider mb-1">Routine</p>
                      <p className="text-xs font-medium text-[#134E4A]">{loop.routine}</p>
                    </div>
                    <div className="bg-[#F8FAFC] rounded-xl p-4 text-center">
                      <p className="text-[10px] font-semibold text-[#334155] uppercase tracking-wider mb-1">Reward</p>
                      <p className="text-xs font-medium text-[#1E293B]">{loop.reward}</p>
                    </div>
                  </div>
                  {/* Arrows between boxes */}
                  <div className="absolute inset-0 flex items-center justify-between pointer-events-none px-[calc(33%-8px)]">
                    <svg className="w-4 h-4 text-[#CBD5E1]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                    <svg className="w-4 h-4 text-[#CBD5E1]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Environmental triggers */}
        {environmentalTriggers.length > 0 && (
          <section className="bg-white rounded-2xl border border-[#E2E8F0] p-6 md:p-8 shadow-sm">
            <h2 className="text-lg font-bold text-[#1E293B] mb-1">Environmental Triggers</h2>
            <p className="text-sm text-[#64748B] mb-6">
              Your environment plays a bigger role than willpower. These are the contextual factors we will help you manage.
            </p>
            <div className="flex flex-wrap gap-3">
              {environmentalTriggers.map((trigger, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFFBEB] border border-[#FDE68A] text-sm text-[#92400E]"
                >
                  <svg className="w-4 h-4 text-[#F59E0B] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                  {trigger}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Identity narrative */}
        {identityNarrative && (
          <section className="bg-[#1E293B] rounded-2xl p-6 md:p-8 text-white shadow-sm">
            <h2 className="text-lg font-bold mb-1">Your Identity Narrative</h2>
            <p className="text-sm text-[#94A3B8] mb-4">
              How you see yourself shapes every decision you make. Here is what your responses tell us.
            </p>
            <blockquote className="border-l-4 border-[#0D9488] pl-5 py-2">
              <p className="text-[#CBD5E1] leading-relaxed italic">{identityNarrative}</p>
            </blockquote>
          </section>
        )}

        {/* Protocol preview */}
        {protocolFocus.length > 0 && (
          <section className="bg-white rounded-2xl border border-[#E2E8F0] p-6 md:p-8 shadow-sm">
            <h2 className="text-lg font-bold text-[#1E293B] mb-1">Your Personalised Protocol</h2>
            <p className="text-sm text-[#64748B] mb-6">
              Based on your profile, your behaviour change program will focus on these areas:
            </p>
            <div className="space-y-3">
              {protocolFocus.map((focus, i) => (
                <div key={i} className="flex items-start gap-3 p-4 rounded-xl border border-[#CCFBF1] bg-[#F0FDFA]">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#0D9488] text-white flex items-center justify-center">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="text-sm text-[#115E59] font-medium">{focus}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="text-center py-6">
          <p className="text-[#64748B] mb-4">
            Ready to turn this map into a plan? Your clinician will review your profile and build a protocol with you.
          </p>
          <Link
            href="/booking"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#0D9488] text-white rounded-xl font-semibold text-lg hover:bg-[#0F766E] transition-colors shadow-lg"
          >
            Book Your Consult
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
          <p className="text-xs text-[#94A3B8] mt-3">Your profile will be shared with your clinical team</p>
        </section>
      </div>
    </main>
  );
}
