"use client";

import Link from "next/link";
import {
  UserRound,
  Stethoscope,
  Brain,
  TrendingUp,
  CheckCircle2,
  ArrowRight,
  Star,
  Shield,
  Activity,
  Target,
  Sparkles,
  Building2,
  ChevronRight,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Landing Page — The Behaviour Change Engine                        */
/* ------------------------------------------------------------------ */

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* ─── Navbar ─────────────────────────────────────────────── */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-secondary-200">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-primary-600 flex items-center justify-center">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-semibold tracking-tight text-secondary-800">
              The Behaviour Change Engine
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-secondary-500">
            <a href="#how-it-works" className="hover:text-primary-600 transition-colors">
              How It Works
            </a>
            <a href="#science" className="hover:text-primary-600 transition-colors">
              The Science
            </a>
            <a href="#pricing" className="hover:text-primary-600 transition-colors">
              Plans
            </a>
            <Link
              href="/eligibility"
              className="rounded-full bg-primary-600 text-white px-5 py-2.5 hover:bg-primary-700 transition-colors"
            >
              Check Eligibility
            </Link>
          </div>
          {/* Mobile CTA */}
          <Link
            href="/eligibility"
            className="md:hidden rounded-full bg-primary-600 text-white text-sm px-4 py-2 hover:bg-primary-700 transition-colors"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* ─── Hero ───────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-secondary-800 via-secondary-900 to-secondary-900">
        {/* Decorative blobs */}
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-primary-600/20 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[28rem] h-[28rem] rounded-full bg-accent-500/10 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6 py-28 md:py-40 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm text-primary-300 mb-8">
            <Sparkles className="w-4 h-4" />
            Evidence-based. Physician-led. Behaviour-first.
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight max-w-4xl mx-auto">
            Don&rsquo;t just lose the weight.{" "}
            <span className="text-primary-400">Change the behaviour.</span>
          </h1>

          <p className="mt-6 text-lg md:text-xl text-secondary-300 max-w-2xl mx-auto leading-relaxed">
            GLP-1 medication opens a window of opportunity. Our COM-B behaviour
            change protocol makes sure you never need to climb back through it.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/eligibility"
              className="group inline-flex items-center gap-2 rounded-full bg-primary-600 text-white px-8 py-4 text-lg font-semibold hover:bg-primary-500 transition-all shadow-lg shadow-primary-600/25"
            >
              Check Your Eligibility
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="#science"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 text-white px-8 py-4 text-lg font-medium hover:bg-white/10 transition-colors"
            >
              Learn the Science
            </a>
          </div>

          {/* Trust badges */}
          <div className="mt-16 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-secondary-400">
            <span className="flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-primary-400" /> Physician-supervised
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-primary-400" /> NICE / AMA guideline-aligned
            </span>
            <span className="flex items-center gap-1.5">
              <Brain className="w-4 h-4 text-primary-400" /> COM-B behaviour science
            </span>
          </div>
        </div>
      </section>

      {/* ─── How It Works ───────────────────────────────────────── */}
      <section id="how-it-works" className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-primary-600 font-semibold text-sm uppercase tracking-wider mb-3">
              How It Works
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-800">
              Four steps to lasting change
            </h2>
            <p className="mt-4 text-secondary-500 text-lg">
              Medication alone has an 80% regain rate. Our protocol is designed to
              beat those odds.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                icon: UserRound,
                step: "01",
                title: "Profile",
                desc: "Complete your eligibility check and deep behavioural assessment using the COM-B model.",
              },
              {
                icon: Stethoscope,
                step: "02",
                title: "Consult",
                desc: "Meet your physician for medical evaluation, medication prescription, and goal setting.",
              },
              {
                icon: Brain,
                step: "03",
                title: "Protocol",
                desc: "Receive your personalised behaviour change protocol — habit stacks, implementation intentions, environment design.",
              },
              {
                icon: TrendingUp,
                step: "04",
                title: "Transform",
                desc: "Build automatic behaviours during the medication window so results last after you taper.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="relative group rounded-2xl border border-secondary-100 bg-white p-8 hover:shadow-lg hover:border-primary-200 transition-all duration-300"
              >
                <div className="absolute -top-3 -left-3 text-5xl font-black text-primary-100 select-none">
                  {item.step}
                </div>
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center mb-5">
                    <item.icon className="w-6 h-6 text-primary-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-secondary-800 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-secondary-500 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── The Science ────────────────────────────────────────── */}
      <section id="science" className="py-24 md:py-32 bg-[#FAFAF9]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left — text */}
            <div>
              <p className="text-primary-600 font-semibold text-sm uppercase tracking-wider mb-3">
                The Science
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-secondary-800 leading-tight">
                We don&rsquo;t just prescribe medication —{" "}
                <span className="text-primary-600">we reprogram behaviour.</span>
              </h2>
              <p className="mt-6 text-secondary-500 text-lg leading-relaxed">
                The COM-B model, developed at University College London, is the
                most comprehensive framework for understanding behaviour change.
                It identifies three conditions that must be present for any
                behaviour to occur:
              </p>
              <ul className="mt-8 space-y-5">
                {[
                  {
                    letter: "C",
                    title: "Capability",
                    desc: "Do you have the knowledge and skills? We build them systematically.",
                  },
                  {
                    letter: "O",
                    title: "Opportunity",
                    desc: "Does your environment support the behaviour? We redesign it with you.",
                  },
                  {
                    letter: "M",
                    title: "Motivation",
                    desc: "Do you want it enough — and automatically? We align both reflective and automatic drivers.",
                  },
                ].map((item) => (
                  <li key={item.letter} className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary-600 text-white flex items-center justify-center font-bold text-lg">
                      {item.letter}
                    </div>
                    <div>
                      <p className="font-semibold text-secondary-800">
                        {item.title}
                      </p>
                      <p className="text-secondary-500">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right — visual card */}
            <div className="relative">
              <div className="rounded-3xl bg-white border border-secondary-100 shadow-xl p-10">
                <h3 className="text-lg font-semibold text-secondary-800 mb-6">
                  Why medication alone isn&rsquo;t enough
                </h3>
                <div className="space-y-6">
                  {[
                    { label: "Weight regain within 2 years (medication only)", pct: 80, color: "bg-error" },
                    { label: "Weight regain with behaviour change protocol", pct: 25, color: "bg-primary-600" },
                  ].map((bar) => (
                    <div key={bar.label}>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-secondary-600">{bar.label}</span>
                        <span className="font-semibold text-secondary-800">{bar.pct}%</span>
                      </div>
                      <div className="h-3 rounded-full bg-secondary-100 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${bar.color} transition-all duration-1000`}
                          style={{ width: `${bar.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-8 p-5 rounded-2xl bg-primary-50 border border-primary-100">
                  <p className="text-sm text-primary-800 leading-relaxed">
                    <strong>The medication window:</strong> GLP-1 agonists reduce
                    appetite and food noise for 12-18 months. That window is your
                    opportunity to build habits that persist after the medication
                    effect wanes. We make sure you use it.
                  </p>
                </div>
              </div>
              {/* Decorative */}
              <div className="absolute -z-10 -bottom-6 -right-6 w-full h-full rounded-3xl bg-primary-100/50" />
            </div>
          </div>
        </div>
      </section>

      {/* ─── Pricing ────────────────────────────────────────────── */}
      <section id="pricing" className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-primary-600 font-semibold text-sm uppercase tracking-wider mb-3">
              Plans
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-800">
              Choose the level of support you need
            </h2>
            <p className="mt-4 text-secondary-500 text-lg">
              Every plan includes physician oversight, GLP-1 medication, and a
              personalised behaviour change protocol.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Standard */}
            <div className="rounded-2xl border border-secondary-100 bg-white p-8 flex flex-col">
              <div className="mb-6">
                <Target className="w-8 h-8 text-primary-600 mb-3" />
                <h3 className="text-xl font-bold text-secondary-800">Standard</h3>
                <p className="text-secondary-500 text-sm mt-1">
                  For self-motivated individuals ready to change
                </p>
              </div>
              <div className="mb-6">
                <span className="text-4xl font-bold text-secondary-800">$350</span>
                <span className="text-secondary-400"> - $450/mo</span>
              </div>
              <ul className="space-y-3 mb-8 flex-1">
                {[
                  "Monthly physician consult",
                  "GLP-1 medication included",
                  "COM-B behavioural profiling",
                  "AI coaching via app",
                  "Habit tracking dashboard",
                  "Fortnightly nurse check-in",
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-secondary-600">
                    <CheckCircle2 className="w-4 h-4 text-primary-500 flex-shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/eligibility"
                className="block text-center rounded-xl border-2 border-primary-600 text-primary-600 font-semibold py-3 hover:bg-primary-50 transition-colors"
              >
                Get Started
              </Link>
            </div>

            {/* Concierge — featured */}
            <div className="relative rounded-2xl border-2 border-primary-600 bg-white p-8 flex flex-col shadow-xl shadow-primary-600/10">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary-600 text-white text-xs font-semibold uppercase tracking-wider px-4 py-1.5 rounded-full">
                Most Popular
              </div>
              <div className="mb-6">
                <Sparkles className="w-8 h-8 text-accent-500 mb-3" />
                <h3 className="text-xl font-bold text-secondary-800">Concierge</h3>
                <p className="text-secondary-500 text-sm mt-1">
                  White-glove care for executives and high-performers
                </p>
              </div>
              <div className="mb-6">
                <span className="text-4xl font-bold text-secondary-800">$1,500</span>
                <span className="text-secondary-400"> - $3,000/mo</span>
              </div>
              <ul className="space-y-3 mb-8 flex-1">
                {[
                  "Everything in Standard, plus:",
                  "Weekly physician strategy sessions",
                  "DEXA body composition scans",
                  "Executive health briefings",
                  "Priority scheduling",
                  "Dedicated behaviour change coach",
                  "Quarterly biomarker panels",
                  "Family / partner support sessions",
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-secondary-600">
                    <CheckCircle2 className="w-4 h-4 text-primary-500 flex-shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/eligibility"
                className="block text-center rounded-xl bg-primary-600 text-white font-semibold py-3 hover:bg-primary-700 transition-colors"
              >
                Get Started
              </Link>
            </div>

            {/* Corporate */}
            <div className="rounded-2xl border border-secondary-100 bg-white p-8 flex flex-col">
              <div className="mb-6">
                <Building2 className="w-8 h-8 text-secondary-600 mb-3" />
                <h3 className="text-xl font-bold text-secondary-800">Corporate</h3>
                <p className="text-secondary-500 text-sm mt-1">
                  Reduce healthcare costs. Boost productivity.
                </p>
              </div>
              <div className="mb-6">
                <span className="text-4xl font-bold text-secondary-800">Custom</span>
                <span className="text-secondary-400"> pricing</span>
              </div>
              <ul className="space-y-3 mb-8 flex-1">
                {[
                  "Dedicated account manager",
                  "Aggregate outcomes dashboard",
                  "On-site or virtual delivery",
                  "HIPAA-compliant data handling",
                  "ROI reporting and analytics",
                  "Flexible enrolment tiers",
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-secondary-600">
                    <CheckCircle2 className="w-4 h-4 text-primary-500 flex-shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="mailto:corporate@behaviourengine.com"
                className="block text-center rounded-xl border-2 border-secondary-300 text-secondary-600 font-semibold py-3 hover:bg-secondary-50 transition-colors"
              >
                Contact Sales
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Social Proof ───────────────────────────────────────── */}
      <section className="py-24 md:py-32 bg-[#FAFAF9]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-primary-600 font-semibold text-sm uppercase tracking-wider mb-3">
              Real Results
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-800">
              What our members say
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah T.",
                role: "Standard member, 8 months",
                quote:
                  "I've lost weight before. This is the first time I've changed the habits that made me gain it back. The COM-B profile was a revelation.",
                stars: 5,
              },
              {
                name: "James K.",
                role: "Concierge member, 6 months",
                quote:
                  "As a CEO I needed something that fit my schedule and actually worked. The executive briefings keep me accountable in a way nothing else has.",
                stars: 5,
              },
              {
                name: "Dr. Priya M.",
                role: "Corporate HR Director",
                quote:
                  "We enrolled 40 employees. Engagement at 6 months is 78% — unheard of for a wellness programme. The behaviour-first approach makes the difference.",
                stars: 5,
              },
            ].map((t) => (
              <div
                key={t.name}
                className="rounded-2xl border border-secondary-100 bg-white p-8"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-accent-400 text-accent-400"
                    />
                  ))}
                </div>
                <p className="text-secondary-600 leading-relaxed mb-6">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div>
                  <p className="font-semibold text-secondary-800">{t.name}</p>
                  <p className="text-sm text-secondary-400">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Final CTA ──────────────────────────────────────────── */}
      <section className="py-24 md:py-32 bg-secondary-900 relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-primary-600/20 blur-3xl" />
        <div className="relative max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">
            Ready to change your behaviour —{" "}
            <span className="text-primary-400">not just your weight?</span>
          </h2>
          <p className="mt-6 text-secondary-300 text-lg max-w-xl mx-auto">
            Take the 2-minute eligibility quiz to find out if The Behaviour
            Change Engine is right for you.
          </p>
          <Link
            href="/eligibility"
            className="group inline-flex items-center gap-2 mt-10 rounded-full bg-primary-600 text-white px-8 py-4 text-lg font-semibold hover:bg-primary-500 transition-all shadow-lg shadow-primary-600/25"
          >
            Check Your Eligibility
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* ─── Footer ─────────────────────────────────────────────── */}
      <footer className="bg-secondary-900 border-t border-secondary-700 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center">
                  <Activity className="w-4 h-4 text-white" />
                </div>
                <span className="text-white font-semibold">
                  The Behaviour Change Engine
                </span>
              </div>
              <p className="text-secondary-400 text-sm leading-relaxed">
                Evidence-based weight management combining GLP-1 medication with
                the COM-B behaviour change model.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Programme</h4>
              <ul className="space-y-2 text-sm text-secondary-400">
                <li><a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a></li>
                <li><a href="#science" className="hover:text-white transition-colors">The Science</a></li>
                <li><a href="#pricing" className="hover:text-white transition-colors">Plans</a></li>
                <li><Link href="/eligibility" className="hover:text-white transition-colors">Eligibility Quiz</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Clinical</h4>
              <ul className="space-y-2 text-sm text-secondary-400">
                <li><a href="#" className="hover:text-white transition-colors">Our Physicians</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Research</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Safety Information</a></li>
                <li><a href="#" className="hover:text-white transition-colors">FAQs</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-secondary-400">
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
                <li><a href="mailto:corporate@behaviourengine.com" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-secondary-700 text-center text-sm text-secondary-500">
            &copy; {new Date().getFullYear()} The Behaviour Change Engine. All
            rights reserved. This is a medical programme — all patients are
            assessed by a licensed physician.
          </div>
        </div>
      </footer>
    </div>
  );
}
