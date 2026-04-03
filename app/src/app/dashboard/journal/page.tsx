'use client';

import { useState } from 'react';
import {
  Sparkles,
  Heart,
  AlertTriangle,
  Trophy,
  Search,
  Send,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import type { JournalEntry } from '@/types';

// --- Mock data ---

const todaysPrompt = {
  type: 'identity_reflection' as const,
  text: 'Describe a moment today where you made a choice that aligned with the person you\'re becoming.',
};

const promptTypes: Record<string, { label: string; icon: typeof Sparkles; colour: string }> = {
  identity_reflection: { label: 'Identity Reflection', icon: Sparkles, colour: 'bg-purple-50 text-purple-600' },
  gratitude: { label: 'Gratitude', icon: Heart, colour: 'bg-pink-50 text-pink-600' },
  trigger_awareness: { label: 'Trigger Awareness', icon: AlertTriangle, colour: 'bg-amber-50 text-amber-600' },
  win_celebration: { label: 'Win Celebration', icon: Trophy, colour: 'bg-emerald-50 text-emerald-600' },
};

const mockEntries: (JournalEntry & { promptType: string })[] = [
  {
    id: 'j1', patientId: 'p-1', date: '2026-04-02',
    prompt: 'What\'s one small win you can celebrate today?',
    response: 'I chose to take the stairs at work instead of the lift. It\'s only three floors but a month ago I wouldn\'t have even considered it. The me I\'m becoming takes the stairs.',
    sentiment: 'positive',
    identityThemes: ['active self', 'small wins'],
    promptType: 'win_celebration',
  },
  {
    id: 'j2', patientId: 'p-1', date: '2026-04-01',
    prompt: 'Notice a moment where you felt an urge to eat that wasn\'t hunger. What was the trigger?',
    response: 'After a stressful meeting at 3pm I walked straight to the snack cupboard. I caught myself, paused, and made a cup of tea instead. The trigger was the stress let-down after the meeting ended. I need to watch that 3pm window.',
    sentiment: 'neutral',
    identityThemes: ['trigger awareness', 'self-compassion'],
    promptType: 'trigger_awareness',
  },
  {
    id: 'j3', patientId: 'p-1', date: '2026-03-31',
    prompt: 'Write about three things you\'re grateful for about your body today.',
    response: 'Grateful my legs carried me on a 20-minute walk. Grateful I slept well — woke up feeling rested. Grateful I could cook dinner for the kids without feeling exhausted. My body is doing a lot for me even while it\'s changing.',
    sentiment: 'positive',
    identityThemes: ['body gratitude', 'capability'],
    promptType: 'gratitude',
  },
  {
    id: 'j4', patientId: 'p-1', date: '2026-03-30',
    prompt: 'Describe a moment today where you made a choice that aligned with the person you\'re becoming.',
    response: 'At the work lunch I asked for the grilled fish instead of the burger. No one said anything. The old me would have gone with the group default. Today I quietly chose what the healthier version of me would pick.',
    sentiment: 'positive',
    identityThemes: ['identity shift', 'social confidence'],
    promptType: 'identity_reflection',
  },
  {
    id: 'j5', patientId: 'p-1', date: '2026-03-28',
    prompt: 'What felt hard today? How did you respond?',
    response: 'Felt really flat after getting home from work. Didn\'t walk, didn\'t journal, just crashed on the couch. Trying not to beat myself up about it. One off day doesn\'t undo everything.',
    sentiment: 'negative',
    identityThemes: ['self-compassion', 'resilience'],
    promptType: 'trigger_awareness',
  },
];

const sentimentBadge: Record<string, { label: string; colour: string }> = {
  positive: { label: 'Positive', colour: 'bg-emerald-50 text-emerald-600' },
  neutral: { label: 'Neutral', colour: 'bg-slate-100 text-slate-500' },
  negative: { label: 'Tough day', colour: 'bg-amber-50 text-amber-600' },
  distressed: { label: 'Needs support', colour: 'bg-red-50 text-red-600' },
};

export default function JournalPage() {
  const [response, setResponse] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [expandedEntry, setExpandedEntry] = useState<string | null>(null);

  const PromptIcon = promptTypes[todaysPrompt.type].icon;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!response.trim()) return;
    setSubmitted(true);
  }

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      {/* Header — calm, minimal */}
      <div className="text-center">
        <h1 className="text-xl font-bold text-[#1E293B]">Journal</h1>
        <p className="mt-1 text-sm text-slate-400">A quiet space for reflection</p>
      </div>

      {/* Today's prompt */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2">
          <div className={`flex h-8 w-8 items-center justify-center rounded-full ${promptTypes[todaysPrompt.type].colour}`}>
            <PromptIcon className="h-4 w-4" />
          </div>
          <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-medium ${promptTypes[todaysPrompt.type].colour}`}>
            {promptTypes[todaysPrompt.type].label}
          </span>
        </div>

        <p className="mt-4 text-base font-medium leading-relaxed text-[#1E293B]">
          {todaysPrompt.text}
        </p>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="mt-5">
            <textarea
              value={response}
              onChange={(e) => setResponse(e.target.value)}
              rows={5}
              placeholder="Take your time..."
              className="w-full resize-none rounded-xl border border-slate-200 bg-[#FAFAF9] p-4 text-sm leading-relaxed text-[#1E293B] placeholder:text-slate-300 focus:border-[#0D9488] focus:outline-none focus:ring-1 focus:ring-[#0D9488]"
            />
            <div className="mt-3 flex justify-end">
              <button
                type="submit"
                disabled={!response.trim()}
                className="flex items-center gap-2 rounded-lg bg-[#0D9488] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0F766E] disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Send className="h-4 w-4" /> Save Entry
              </button>
            </div>
          </form>
        ) : (
          <div className="mt-5 rounded-xl bg-emerald-50 p-4">
            <p className="text-sm font-medium text-emerald-700">Saved. Nice work taking a moment to reflect today.</p>
            <p className="mt-2 text-sm leading-relaxed text-[#1E293B]">{response}</p>
          </div>
        )}
      </section>

      {/* Past entries */}
      <section>
        <h2 className="text-sm font-semibold text-[#1E293B]">Past Entries</h2>
        <div className="mt-4 space-y-3">
          {mockEntries.map((entry) => {
            const isOpen = expandedEntry === entry.id;
            const pType = promptTypes[entry.promptType];
            const sType = sentimentBadge[entry.sentiment ?? 'neutral'];
            const Icon = pType.icon;

            return (
              <div key={entry.id} className="rounded-xl border border-slate-200 bg-white shadow-sm">
                <button
                  onClick={() => setExpandedEntry(isOpen ? null : entry.id)}
                  className="flex w-full items-center gap-3 p-4 text-left"
                >
                  <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${pType.colour}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-[#1E293B]">{entry.prompt}</p>
                    <div className="mt-1 flex items-center gap-2">
                      <span className="text-xs text-slate-400">
                        {new Date(entry.date).toLocaleDateString('en-AU', { weekday: 'short', day: 'numeric', month: 'short' })}
                      </span>
                      <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${sType.colour}`}>
                        {sType.label}
                      </span>
                    </div>
                  </div>
                  {isOpen ? <ChevronUp className="h-4 w-4 text-slate-400" /> : <ChevronDown className="h-4 w-4 text-slate-400" />}
                </button>
                {isOpen && (
                  <div className="border-t border-slate-100 px-4 pb-4 pt-3">
                    <p className="text-sm leading-relaxed text-[#1E293B]">{entry.response}</p>
                    {entry.identityThemes && entry.identityThemes.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {entry.identityThemes.map((theme) => (
                          <span key={theme} className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] text-slate-500">
                            {theme}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
