'use client';

import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import type { COMBDimension, COMBSubDimension, COMBQuestion, COMBResponse } from '@/types';

// ---------------------------------------------------------------------------
// Question definitions
// ---------------------------------------------------------------------------

interface ExtendedQuestion extends COMBQuestion {
  numberConfig?: { min: number; max: number; step: number; unit?: string };
}

const SECTIONS: {
  key: COMBSubDimension;
  dimension: COMBDimension;
  title: string;
  description: string;
  questions: ExtendedQuestion[];
}[] = [
  {
    key: 'physical_capability',
    dimension: 'capability',
    title: 'Physical Capability',
    description:
      'We start with the physical side: your body, your skills, your current fitness. No judgement -- just mapping where you are today.',
    questions: [
      {
        id: 'pc_cooking',
        dimension: 'capability',
        subDimension: 'physical_capability',
        question: 'How confident are you in preparing a healthy meal from scratch?',
        type: 'scale',
        helpText: '1 = I can barely boil water, 10 = I could run a healthy-cooking class',
      },
      {
        id: 'pc_limitations',
        dimension: 'capability',
        subDimension: 'physical_capability',
        question: 'Do you have any physical limitations that affect exercise?',
        type: 'multiple_choice',
        options: [
          'No significant limitations',
          'Joint pain or arthritis',
          'Back problems',
          'Respiratory issues (e.g. asthma)',
          'Injury recovery',
          'Chronic fatigue',
          'Other physical limitation',
        ],
        helpText: 'Select all that apply',
      },
      {
        id: 'pc_fitness',
        dimension: 'capability',
        subDimension: 'physical_capability',
        question: 'How would you rate your current fitness level?',
        type: 'scale',
        helpText: '1 = Very unfit, 10 = Very active and fit',
      },
    ],
  },
  {
    key: 'psychological_capability',
    dimension: 'capability',
    title: 'Psychological Capability',
    description:
      'Now let\'s look at knowledge and self-awareness -- the mental tools you use (or could use) to make better choices.',
    questions: [
      {
        id: 'pyc_portions',
        dimension: 'capability',
        subDimension: 'psychological_capability',
        question: 'How well do you understand portion sizes?',
        type: 'scale',
        helpText: '1 = I have no idea, 10 = I could estimate accurately without measuring',
      },
      {
        id: 'pyc_comfort_eating',
        dimension: 'capability',
        subDimension: 'psychological_capability',
        question: 'When stressed, how likely are you to eat for comfort?',
        type: 'scale',
        helpText: '1 = Very unlikely, 10 = It\'s my go-to response',
      },
      {
        id: 'pyc_hunger_vs_emotion',
        dimension: 'capability',
        subDimension: 'psychological_capability',
        question: 'Can you identify when you\'re eating from hunger vs emotion?',
        type: 'scale',
        helpText: '1 = I can\'t tell at all, 10 = I always know the difference',
      },
      {
        id: 'pyc_glp1_knowledge',
        dimension: 'capability',
        subDimension: 'psychological_capability',
        question: 'How much do you know about how GLP-1 medications work?',
        type: 'scale',
        helpText: '1 = Never heard of them, 10 = I understand the mechanism well',
      },
    ],
  },
  {
    key: 'physical_opportunity',
    dimension: 'opportunity',
    title: 'Physical Opportunity',
    description:
      'Your environment shapes behaviour more than willpower ever could. Let\'s understand your world.',
    questions: [
      {
        id: 'po_living',
        dimension: 'opportunity',
        subDimension: 'physical_opportunity',
        question: 'Who do you live with?',
        type: 'multiple_choice',
        options: ['Alone', 'With a partner', 'Family with children', 'Share house / flatmates'],
      },
      {
        id: 'po_work',
        dimension: 'opportunity',
        subDimension: 'physical_opportunity',
        question: 'Where do you primarily work?',
        type: 'multiple_choice',
        options: ['From home', 'In an office', 'Hybrid (home + office)', 'Physical / outdoor work', 'Currently not working'],
      },
      {
        id: 'po_food_access',
        dimension: 'opportunity',
        subDimension: 'physical_opportunity',
        question: 'How would you describe your access to fresh food and groceries?',
        type: 'scale',
        helpText: '1 = Very difficult to access, 10 = Excellent access nearby',
      },
      {
        id: 'po_takeaway',
        dimension: 'opportunity',
        subDimension: 'physical_opportunity',
        question: 'How often do you eat takeaway or delivered food per week?',
        type: 'scale',
        helpText: '0 = Never, 10 = Almost every meal',
        numberConfig: { min: 0, max: 14, step: 1, unit: 'times' },
      },
    ],
  },
  {
    key: 'social_opportunity',
    dimension: 'opportunity',
    title: 'Social Opportunity',
    description:
      'The people around us can be our greatest asset or our biggest challenge. Let\'s see how your social world fits in.',
    questions: [
      {
        id: 'so_support',
        dimension: 'opportunity',
        subDimension: 'social_opportunity',
        question: 'How supportive are the people around you of your health goals?',
        type: 'scale',
        helpText: '1 = Actively unhelpful, 10 = Incredibly supportive',
      },
      {
        id: 'so_social_eating',
        dimension: 'opportunity',
        subDimension: 'social_opportunity',
        question: 'How often do social situations lead you to overeat?',
        type: 'scale',
        helpText: '1 = Never, 10 = Almost always',
      },
      {
        id: 'so_partner',
        dimension: 'opportunity',
        subDimension: 'social_opportunity',
        question: 'Do you have anyone who would do this program with you or support you?',
        type: 'multiple_choice',
        options: ['Yes, definitely', 'Maybe -- I\'d need to ask', 'No, I\'m doing this solo'],
      },
    ],
  },
  {
    key: 'reflective_motivation',
    dimension: 'motivation',
    title: 'Reflective Motivation',
    description:
      'These are the conscious decisions and beliefs that drive your intentions. What do you want, and how ready are you?',
    questions: [
      {
        id: 'rm_importance',
        dimension: 'motivation',
        subDimension: 'reflective_motivation',
        question: 'How important is losing weight to you right now?',
        type: 'scale',
        helpText: '1 = Not very, 10 = It\'s my top priority',
      },
      {
        id: 'rm_confidence',
        dimension: 'motivation',
        subDimension: 'reflective_motivation',
        question: 'How confident are you that you can change your eating habits long-term?',
        type: 'scale',
        helpText: '1 = Not at all, 10 = Completely confident',
      },
      {
        id: 'rm_past_attempts',
        dimension: 'motivation',
        subDimension: 'reflective_motivation',
        question: 'How many times have you attempted to lose weight in the past?',
        type: 'scale',
        helpText: 'Your best estimate -- there\'s no wrong answer',
        numberConfig: { min: 0, max: 20, step: 1, unit: 'times' },
      },
      {
        id: 'rm_reason',
        dimension: 'motivation',
        subDimension: 'reflective_motivation',
        question: 'What\'s your primary reason for wanting to change?',
        type: 'free_text',
        helpText: 'In your own words -- this helps us understand what matters most to you',
      },
    ],
  },
  {
    key: 'automatic_motivation',
    dimension: 'motivation',
    title: 'Automatic Motivation',
    description:
      'These are the patterns that run on autopilot -- your identity, emotional habits, and the things you do without thinking.',
    questions: [
      {
        id: 'am_identity_type',
        dimension: 'motivation',
        subDimension: 'automatic_motivation',
        question: 'Which statement best describes your weight history?',
        type: 'multiple_choice',
        options: [
          'I\'ve always been bigger than I\'d like',
          'I used to be fit but gradually let things go',
          'My weight crept up slowly over the years',
          'I\'ve yo-yoed my whole life -- up and down repeatedly',
        ],
      },
      {
        id: 'am_unconscious_eating',
        dimension: 'motivation',
        subDimension: 'automatic_motivation',
        question: 'How often do you eat without consciously deciding to?',
        type: 'scale',
        helpText: '1 = Almost never, 10 = Very frequently',
      },
      {
        id: 'am_healthy_identity',
        dimension: 'motivation',
        subDimension: 'automatic_motivation',
        question: 'Do you see yourself as someone who lives a healthy lifestyle?',
        type: 'scale',
        helpText: '1 = Not at all, 10 = Absolutely',
      },
      {
        id: 'am_identity_prompt',
        dimension: 'motivation',
        subDimension: 'automatic_motivation',
        question: 'Complete this sentence: "I am someone who..."',
        type: 'free_text',
        helpText: 'Write whatever comes naturally -- there\'s no right answer',
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

function ProgressBar({ current, total }: { current: number; total: number }) {
  const pct = ((current + 1) / total) * 100;
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-[#64748B]">
          Section {current + 1} of {total}
        </span>
        <span className="text-sm font-medium text-[#0D9488]">{Math.round(pct)}%</span>
      </div>
      <div className="h-2 rounded-full bg-[#E2E8F0] overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#0D9488] to-[#14B8A6] transition-all duration-500 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

function ScaleInput({
  value,
  onChange,
  min = 1,
  max = 10,
  helpText,
}: {
  value: number | null;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  helpText?: string;
}) {
  const count = max - min + 1;
  return (
    <div className="space-y-3">
      {helpText && <p className="text-sm text-[#64748B] italic">{helpText}</p>}
      <div className="flex flex-wrap gap-2">
        {Array.from({ length: count }, (_, i) => {
          const n = min + i;
          const selected = value === n;
          return (
            <button
              key={n}
              type="button"
              onClick={() => onChange(n)}
              className={`
                w-11 h-11 rounded-lg text-sm font-semibold transition-all duration-150
                ${
                  selected
                    ? 'bg-[#0D9488] text-white shadow-md scale-110'
                    : 'bg-white text-[#1E293B] border border-[#E2E8F0] hover:border-[#0D9488] hover:text-[#0D9488]'
                }
              `}
            >
              {n}
            </button>
          );
        })}
      </div>
      {count > 5 && (
        <div className="flex justify-between text-xs text-[#94A3B8] px-1">
          <span>Low</span>
          <span>High</span>
        </div>
      )}
    </div>
  );
}

function NumberInput({
  value,
  onChange,
  config,
  helpText,
}: {
  value: number | null;
  onChange: (v: number) => void;
  config: { min: number; max: number; step: number; unit?: string };
  helpText?: string;
}) {
  return (
    <div className="space-y-3">
      {helpText && <p className="text-sm text-[#64748B] italic">{helpText}</p>}
      <div className="flex items-center gap-4">
        <input
          type="range"
          min={config.min}
          max={config.max}
          step={config.step}
          value={value ?? config.min}
          onChange={(e) => onChange(Number(e.target.value))}
          className="flex-1 h-2 rounded-full appearance-none bg-[#E2E8F0] accent-[#0D9488] cursor-pointer"
        />
        <span className="min-w-[4rem] text-center text-lg font-semibold text-[#0D9488]">
          {value ?? config.min} {config.unit ?? ''}
        </span>
      </div>
    </div>
  );
}

function MultipleChoice({
  options,
  value,
  onChange,
  multi,
}: {
  options: string[];
  value: string | string[] | null;
  onChange: (v: string | string[]) => void;
  multi?: boolean;
}) {
  const selected = Array.isArray(value) ? value : value ? [value] : [];

  const toggle = (opt: string) => {
    if (multi) {
      const next = selected.includes(opt) ? selected.filter((s) => s !== opt) : [...selected, opt];
      onChange(next);
    } else {
      onChange(opt);
    }
  };

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {options.map((opt) => {
        const isSelected = selected.includes(opt);
        return (
          <button
            key={opt}
            type="button"
            onClick={() => toggle(opt)}
            className={`
              text-left p-4 rounded-xl border-2 transition-all duration-150
              ${
                isSelected
                  ? 'border-[#0D9488] bg-[#F0FDFA] text-[#0D9488]'
                  : 'border-[#E2E8F0] bg-white text-[#1E293B] hover:border-[#94A3B8]'
              }
            `}
          >
            <div className="flex items-center gap-3">
              <div
                className={`
                  w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0
                  ${isSelected ? 'border-[#0D9488] bg-[#0D9488]' : 'border-[#CBD5E1]'}
                `}
              >
                {isSelected && (
                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
              <span className="text-sm font-medium">{opt}</span>
            </div>
          </button>
        );
      })}
    </div>
  );
}

function FreeText({
  value,
  onChange,
  helpText,
}: {
  value: string;
  onChange: (v: string) => void;
  helpText?: string;
}) {
  return (
    <div className="space-y-3">
      {helpText && <p className="text-sm text-[#64748B] italic">{helpText}</p>}
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={4}
        maxLength={500}
        placeholder="Type your answer here..."
        className="w-full rounded-xl border-2 border-[#E2E8F0] bg-white p-4 text-[#1E293B] placeholder-[#94A3B8] focus:border-[#0D9488] focus:outline-none transition-colors resize-none"
      />
      <p className="text-xs text-[#94A3B8] text-right">{value.length}/500</p>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Dimension badge colours
// ---------------------------------------------------------------------------

function dimensionBadge(dim: COMBDimension) {
  switch (dim) {
    case 'capability':
      return { bg: 'bg-[#F0FDFA]', text: 'text-[#0D9488]', border: 'border-[#0D9488]' };
    case 'opportunity':
      return { bg: 'bg-[#FFFBEB]', text: 'text-[#D97706]', border: 'border-[#F59E0B]' };
    case 'motivation':
      return { bg: 'bg-[#F8FAFC]', text: 'text-[#1E293B]', border: 'border-[#1E293B]' };
  }
}

// ---------------------------------------------------------------------------
// Main page
// ---------------------------------------------------------------------------

export default function OnboardingPage() {
  const router = useRouter();
  const [sectionIndex, setSectionIndex] = useState(0);
  const [responses, setResponses] = useState<Record<string, string | number | string[]>>({});
  const [direction, setDirection] = useState<'forward' | 'back'>('forward');

  const section = SECTIONS[sectionIndex];
  const badge = dimensionBadge(section.dimension);

  const setResponse = useCallback(
    (questionId: string, value: string | number | string[]) => {
      setResponses((prev) => ({ ...prev, [questionId]: value }));
    },
    [],
  );

  const sectionAnswered = section.questions.every((q) => {
    const v = responses[q.id];
    if (v === undefined || v === null) return false;
    if (typeof v === 'string' && v.trim() === '') return false;
    if (Array.isArray(v) && v.length === 0) return false;
    return true;
  });

  const goNext = () => {
    if (sectionIndex < SECTIONS.length - 1) {
      setDirection('forward');
      setSectionIndex((i) => i + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const goBack = () => {
    if (sectionIndex > 0) {
      setDirection('back');
      setSectionIndex((i) => i - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const finish = () => {
    // Store responses in sessionStorage so the results page can access them
    const combResponses: COMBResponse[] = Object.entries(responses).map(([questionId, value]) => ({
      questionId,
      value: Array.isArray(value) ? value.join(', ') : value,
    }));
    sessionStorage.setItem('comb_responses', JSON.stringify(combResponses));
    sessionStorage.setItem('comb_raw', JSON.stringify(responses));
    router.push('/onboarding/results');
  };

  const isLast = sectionIndex === SECTIONS.length - 1;

  return (
    <main className="min-h-screen bg-[#FAFAF9]">
      {/* Header */}
      <div className="bg-white border-b border-[#E2E8F0]">
        <div className="max-w-2xl mx-auto px-4 py-6">
          <p className="text-sm font-medium text-[#64748B] mb-1">Behavioural Assessment</p>
          <h1 className="text-xl font-bold text-[#1E293B]">Building Your Behavioural Map</h1>
          <p className="text-sm text-[#94A3B8] mt-1">
            We are mapping your behaviour, not judging you. Every answer helps us build a plan that actually fits your life.
          </p>
          <div className="mt-4">
            <ProgressBar current={sectionIndex} total={SECTIONS.length} />
          </div>
        </div>
      </div>

      {/* Section content */}
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div
          key={section.key}
          className={`transition-all duration-300 ${
            direction === 'forward' ? 'animate-[fadeSlideIn_0.3s_ease-out]' : 'animate-[fadeSlideIn_0.3s_ease-out]'
          }`}
        >
          {/* Section header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-3">
              <span
                className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${badge.bg} ${badge.text} ${badge.border}`}
              >
                {section.dimension.charAt(0).toUpperCase() + section.dimension.slice(1)}
              </span>
            </div>
            <h2 className="text-2xl font-bold text-[#1E293B] mb-2">{section.title}</h2>
            <p className="text-[#64748B] leading-relaxed">{section.description}</p>
          </div>

          {/* Questions */}
          <div className="space-y-10">
            {section.questions.map((q, qi) => (
              <div key={q.id} className="bg-white rounded-2xl border border-[#E2E8F0] p-6 shadow-sm">
                <p className="text-base font-semibold text-[#1E293B] mb-4">
                  <span className="text-[#0D9488] mr-2">{qi + 1}.</span>
                  {q.question}
                </p>

                {q.type === 'scale' && !q.numberConfig && (
                  <ScaleInput
                    value={(responses[q.id] as number) ?? null}
                    onChange={(v) => setResponse(q.id, v)}
                    helpText={q.helpText}
                  />
                )}

                {q.type === 'scale' && q.numberConfig && (
                  <NumberInput
                    value={(responses[q.id] as number) ?? null}
                    onChange={(v) => setResponse(q.id, v)}
                    config={q.numberConfig}
                    helpText={q.helpText}
                  />
                )}

                {q.type === 'multiple_choice' && q.options && (
                  <MultipleChoice
                    options={q.options}
                    value={(responses[q.id] as string | string[]) ?? null}
                    onChange={(v) => setResponse(q.id, v)}
                    multi={q.id === 'pc_limitations'}
                  />
                )}

                {q.type === 'free_text' && (
                  <FreeText
                    value={(responses[q.id] as string) ?? ''}
                    onChange={(v) => setResponse(q.id, v)}
                    helpText={q.helpText}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-10 pb-12">
          <button
            type="button"
            onClick={goBack}
            disabled={sectionIndex === 0}
            className={`
              flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all
              ${
                sectionIndex === 0
                  ? 'text-[#CBD5E1] cursor-not-allowed'
                  : 'text-[#64748B] hover:text-[#1E293B] hover:bg-white hover:shadow-sm'
              }
            `}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Back
          </button>

          {isLast ? (
            <button
              type="button"
              onClick={finish}
              disabled={!sectionAnswered}
              className={`
                flex items-center gap-2 px-8 py-3 rounded-xl text-sm font-semibold transition-all
                ${
                  sectionAnswered
                    ? 'bg-[#1E293B] text-white hover:bg-[#0F172A] shadow-md'
                    : 'bg-[#E2E8F0] text-[#94A3B8] cursor-not-allowed'
                }
              `}
            >
              View Your Profile
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          ) : (
            <button
              type="button"
              onClick={goNext}
              disabled={!sectionAnswered}
              className={`
                flex items-center gap-2 px-8 py-3 rounded-xl text-sm font-semibold transition-all
                ${
                  sectionAnswered
                    ? 'bg-[#0D9488] text-white hover:bg-[#0F766E] shadow-md'
                    : 'bg-[#E2E8F0] text-[#94A3B8] cursor-not-allowed'
                }
              `}
            >
              Continue
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}
        </div>
      </div>

      <style>{`
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </main>
  );
}
