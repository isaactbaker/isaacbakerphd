'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Brain, Eye, Heart, Target, AlertCircle, Lightbulb, User, Calendar } from 'lucide-react';

// Mock profile results (would come from assessment scoring in production)
const profileResults = {
  scores: [
    { label: 'Physical Capability', score: 7, color: '#0D9488', detail: 'Good cooking skills, mild knee limitation' },
    { label: 'Psychological Capability', score: 5, color: '#0D9488', detail: 'Emotional eating under stress, poor portion awareness' },
    { label: 'Physical Opportunity', score: 6, color: '#3B82F6', detail: 'WFH pantry access, partner orders takeaway' },
    { label: 'Social Opportunity', score: 4, color: '#3B82F6', detail: 'Unsupportive partner, work food culture' },
    { label: 'Reflective Motivation', score: 8, color: '#F59E0B', detail: 'Strong rational desire, health scare motivator' },
    { label: 'Automatic Motivation', score: 4, color: '#F59E0B', detail: 'Identity tied to "big person", unconscious eating' },
  ],
  topBlockers: [
    { title: 'Social environment', description: 'Your partner and work colleagues create food environments that work against your goals. This is your biggest opportunity for change.' },
    { title: 'Automatic eating patterns', description: 'You eat without conscious decision — especially when stressed (3pm) and watching TV. These habit loops need specific intervention.' },
    { title: 'Identity narrative', description: 'You currently see yourself as "someone who\'s always been big." Shifting this identity is the most powerful lever for long-term change.' },
  ],
  habitLoops: [
    { cue: 'Stress at work (3pm)', routine: 'Walk to pantry for biscuits', reward: 'Temporary comfort' },
    { cue: 'Partner orders UberEats', routine: 'Join in ordering takeaway', reward: 'Social bonding' },
    { cue: 'Watching TV after dinner', routine: 'Automatic snacking', reward: 'Oral stimulation' },
  ],
  protocolPreview: [
    { phase: 'Weeks 1-4', focus: 'Install foundational habits', items: ['Morning weigh-in habit stack', 'Pantry restructure', '3pm stress swap (tea for biscuits)'] },
    { phase: 'Weeks 5-8', focus: 'Build implementation intentions', items: ['Evening takeaway defence plan', 'Work lunch pre-commitment', 'Meal prep routine (2 days/week)'] },
    { phase: 'Weeks 9-12', focus: 'Identity reinforcement', items: ['Daily identity journal', 'Graded task progression', 'Social support strategies'] },
  ],
};

function ScoreBar({ score, color }: { score: number; color: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 h-3 bg-stone-200 rounded-full overflow-hidden">
        <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${score * 10}%`, backgroundColor: color }} />
      </div>
      <span className="text-sm font-bold text-slate-700 w-8 text-right">{score}/10</span>
    </div>
  );
}

export default function OnboardingResults() {
  const [showProtocol, setShowProtocol] = useState(false);

  return (
    <div className="min-h-screen bg-stone-50">
      <header className="bg-white border-b border-stone-200">
        <div className="max-w-3xl mx-auto px-6 py-6">
          <p className="text-sm text-teal-600 font-medium mb-1">Assessment Complete</p>
          <h1 className="text-2xl font-bold text-slate-800">Your Behavioural Architecture Profile</h1>
          <p className="text-sm text-slate-500 mt-1">This isn&apos;t a score. It&apos;s a map of the specific patterns driving your weight — and exactly where to intervene.</p>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-8 space-y-8">
        {/* COM-B Radar / Scores */}
        <section className="bg-white rounded-2xl border border-stone-200 p-6">
          <div className="flex items-center gap-2 mb-6">
            <Brain className="w-5 h-5 text-teal-600" />
            <h2 className="text-lg font-bold text-slate-800">Your COM-B Profile</h2>
          </div>
          <div className="space-y-4">
            {profileResults.scores.map(s => (
              <div key={s.label}>
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm font-medium text-slate-700">{s.label}</p>
                </div>
                <ScoreBar score={s.score} color={s.color} />
                <p className="text-xs text-slate-500 mt-1">{s.detail}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 p-4 bg-stone-50 rounded-xl">
            <p className="text-sm text-slate-600">
              <strong className="text-slate-800">Key insight:</strong> Your reflective motivation is strong (8/10) — you know <em>why</em> you want to change.
              But your automatic motivation (4/10) and social opportunity (4/10) are working against you. Your previous attempts likely failed not because of willpower,
              but because your environment and unconscious patterns weren&apos;t addressed.
            </p>
          </div>
        </section>

        {/* Top Blockers */}
        <section className="bg-white rounded-2xl border border-stone-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Target className="w-5 h-5 text-red-500" />
            <h2 className="text-lg font-bold text-slate-800">Your Top Blockers</h2>
          </div>
          <div className="space-y-4">
            {profileResults.topBlockers.map((b, i) => (
              <div key={i} className="flex gap-3">
                <div className="w-7 h-7 rounded-full bg-red-100 text-red-600 flex items-center justify-center flex-shrink-0 text-sm font-bold">{i + 1}</div>
                <div>
                  <p className="font-semibold text-slate-800 text-sm">{b.title}</p>
                  <p className="text-sm text-slate-500 mt-0.5">{b.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Habit Loops Identified */}
        <section className="bg-white rounded-2xl border border-stone-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Eye className="w-5 h-5 text-amber-500" />
            <h2 className="text-lg font-bold text-slate-800">Habit Loops We&apos;ll Target</h2>
          </div>
          <div className="space-y-3">
            {profileResults.habitLoops.map((loop, i) => (
              <div key={i} className="p-3 bg-amber-50 rounded-xl border border-amber-100">
                <div className="flex items-center gap-2 text-xs text-amber-700 mb-1">
                  <span className="font-semibold">CUE</span>
                  <span>{loop.cue}</span>
                  <span className="text-amber-400">→</span>
                  <span className="font-semibold">ROUTINE</span>
                  <span>{loop.routine}</span>
                  <span className="text-amber-400">→</span>
                  <span className="font-semibold">REWARD</span>
                  <span>{loop.reward}</span>
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-500 mt-3">We won&apos;t try to eliminate these loops. We&apos;ll replace the routine while keeping the cue and reward.</p>
        </section>

        {/* Identity Narrative */}
        <section className="bg-white rounded-2xl border border-stone-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <User className="w-5 h-5 text-purple-500" />
            <h2 className="text-lg font-bold text-slate-800">Your Identity Narrative</h2>
          </div>
          <div className="p-4 bg-purple-50 rounded-xl border border-purple-100">
            <p className="text-sm text-purple-900 italic">
              &quot;I&apos;ve always been the bigger one in my family. Food is love in our house — big meals, seconds, dessert every night.
              I know I need to change, but it feels like fighting who I am.&quot;
            </p>
          </div>
          <p className="text-sm text-slate-600 mt-3">
            <strong>Your protocol will include identity reinforcement</strong> — progressively shifting from &quot;I&apos;m someone who struggles with weight&quot;
            to &quot;I&apos;m someone who makes deliberate food choices.&quot; This is the most powerful long-term change lever, and almost no other program addresses it.
          </p>
        </section>

        {/* Protocol Preview */}
        <section className="bg-white rounded-2xl border border-stone-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-teal-600" />
              <h2 className="text-lg font-bold text-slate-800">Your Personalised Protocol Preview</h2>
            </div>
            <button onClick={() => setShowProtocol(!showProtocol)} className="text-sm text-teal-600 font-medium hover:text-teal-700">
              {showProtocol ? 'Collapse' : 'Expand'}
            </button>
          </div>
          {showProtocol && (
            <div className="space-y-4">
              {profileResults.protocolPreview.map((phase, i) => (
                <div key={i} className="p-4 bg-stone-50 rounded-xl">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-bold text-teal-700 bg-teal-100 px-2 py-0.5 rounded">{phase.phase}</span>
                    <span className="text-sm font-medium text-slate-700">{phase.focus}</span>
                  </div>
                  <ul className="space-y-1">
                    {phase.items.map((item, j) => (
                      <li key={j} className="text-sm text-slate-600 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-teal-400 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
          {!showProtocol && (
            <p className="text-sm text-slate-500">Your 12-week behaviour change protocol has been designed based on your profile. Click expand to preview.</p>
          )}
        </section>

        {/* CTA */}
        <section className="bg-gradient-to-r from-teal-600 to-teal-700 rounded-2xl p-8 text-center">
          <h2 className="text-xl font-bold text-white mb-2">Ready to Start Your Journey?</h2>
          <p className="text-teal-100 text-sm mb-6">Book your initial consultation to discuss your profile with a GP and begin your personalised protocol.</p>
          <div className="flex gap-3 justify-center">
            <Link href="/booking" className="px-6 py-3 bg-white text-teal-700 rounded-lg font-semibold hover:bg-teal-50 flex items-center gap-2">
              <Calendar className="w-4 h-4" /> Book Your Consult
            </Link>
            <Link href="/dashboard" className="px-6 py-3 bg-teal-500 text-white rounded-lg font-semibold hover:bg-teal-400 flex items-center gap-2">
              Go to Dashboard <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
