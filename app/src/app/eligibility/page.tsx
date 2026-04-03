"use client";

import { useState, useMemo, useCallback } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Activity,
  Ruler,
  Weight,
  Heart,
  Target,
  Sparkles,
} from "lucide-react";
import type { PatientTier } from "@/types";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

interface FormData {
  // Step 1 — basics
  age: string;
  gender: string;
  heightFeet: string;
  heightInches: string;
  weight: string; // lbs
  // Step 2 — medical
  hasType2Diabetes: boolean;
  hasHeartCondition: boolean;
  hasEatingDisorder: boolean;
  isPregnant: boolean;
  hasThyroidCancer: boolean;
  hasPancreatitis: boolean;
  // Step 3 — history
  previousDiets: string[];
  previousMedications: string[];
  previousSurgery: boolean;
  yearsStruggling: string;
  // Step 4 — motivation
  primaryGoal: string;
  motivationLevel: string;
  readinessToChange: string;
  biggestBarrier: string;
}

const INITIAL: FormData = {
  age: "",
  gender: "",
  heightFeet: "",
  heightInches: "",
  weight: "",
  hasType2Diabetes: false,
  hasHeartCondition: false,
  hasEatingDisorder: false,
  isPregnant: false,
  hasThyroidCancer: false,
  hasPancreatitis: false,
  previousDiets: [],
  previousMedications: [],
  previousSurgery: false,
  yearsStruggling: "",
  primaryGoal: "",
  motivationLevel: "",
  readinessToChange: "",
  biggestBarrier: "",
};

const STEP_LABELS = [
  "About You",
  "Medical History",
  "Weight History",
  "Goals",
  "Results",
];

const DIET_OPTIONS = [
  "Calorie counting",
  "Keto / Low-carb",
  "Intermittent fasting",
  "Weight Watchers / Slimming World",
  "Mediterranean diet",
  "Meal replacement shakes",
  "Other structured programme",
  "None",
];

const MEDICATION_OPTIONS = [
  "Orlistat (Xenical / Alli)",
  "Phentermine",
  "Contrave / Naltrexone-bupropion",
  "Previous GLP-1 (Saxenda, Wegovy, etc.)",
  "None",
];

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

function calcBMI(heightFeet: string, heightInches: string, weightLbs: string): number | null {
  const ft = parseFloat(heightFeet);
  const inc = parseFloat(heightInches || "0");
  const w = parseFloat(weightLbs);
  if (isNaN(ft) || isNaN(w) || ft <= 0 || w <= 0) return null;
  const totalInches = ft * 12 + inc;
  // BMI = (weight in lbs * 703) / (height in inches)^2
  return (w * 703) / (totalInches * totalInches);
}

function bmiCategory(bmi: number): string {
  if (bmi < 18.5) return "Underweight";
  if (bmi < 25) return "Normal weight";
  if (bmi < 30) return "Overweight";
  if (bmi < 35) return "Obesity class I";
  if (bmi < 40) return "Obesity class II";
  return "Obesity class III";
}

function bmiColor(bmi: number): string {
  if (bmi < 18.5) return "text-info";
  if (bmi < 25) return "text-success";
  if (bmi < 30) return "text-accent-500";
  return "text-error";
}

function recommendTier(bmi: number, data: FormData): PatientTier {
  if (data.motivationLevel === "executive" || data.readinessToChange === "need_premium") {
    return "concierge";
  }
  if (bmi >= 40 || data.previousSurgery) return "concierge";
  return "standard";
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function EligibilityPage() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<FormData>(INITIAL);
  const [direction, setDirection] = useState<"forward" | "back">("forward");

  const bmi = useMemo(
    () => calcBMI(data.heightFeet, data.heightInches, data.weight),
    [data.heightFeet, data.heightInches, data.weight]
  );

  const set = useCallback(
    <K extends keyof FormData>(key: K, val: FormData[K]) =>
      setData((prev) => ({ ...prev, [key]: val })),
    []
  );

  const toggleArray = useCallback(
    (key: "previousDiets" | "previousMedications", val: string) => {
      setData((prev) => {
        const arr = prev[key] as string[];
        return {
          ...prev,
          [key]: arr.includes(val) ? arr.filter((v) => v !== val) : [...arr, val],
        };
      });
    },
    []
  );

  const next = () => {
    setDirection("forward");
    setStep((s) => Math.min(s + 1, 4));
  };
  const back = () => {
    setDirection("back");
    setStep((s) => Math.max(s - 1, 0));
  };

  /* Validation per step */
  const canProceed = useMemo(() => {
    switch (step) {
      case 0:
        return data.age !== "" && data.gender !== "" && data.heightFeet !== "" && data.weight !== "";
      case 1:
        return true; // all booleans default to false, always valid
      case 2:
        return data.yearsStruggling !== "";
      case 3:
        return data.primaryGoal !== "" && data.motivationLevel !== "" && data.readinessToChange !== "";
      default:
        return false;
    }
  }, [step, data]);

  /* Eligibility result */
  const result = useMemo(() => {
    if (step !== 4) return null;
    const reasons: string[] = [];
    let eligible = true;
    const age = parseInt(data.age);

    if (bmi !== null && bmi < 27) {
      eligible = false;
      reasons.push("BMI below 27 — GLP-1 medications are indicated for BMI 27+ with comorbidities or BMI 30+.");
    }
    if (age < 18) {
      eligible = false;
      reasons.push("Must be 18 or older.");
    }
    if (age > 75) {
      reasons.push("Age over 75 requires additional physician review.");
    }
    if (data.isPregnant) {
      eligible = false;
      reasons.push("GLP-1 medications are contraindicated during pregnancy.");
    }
    if (data.hasThyroidCancer) {
      eligible = false;
      reasons.push("Personal or family history of medullary thyroid carcinoma is a contraindication.");
    }
    if (data.hasPancreatitis) {
      eligible = false;
      reasons.push("History of pancreatitis requires specialist review before GLP-1 use.");
    }
    if (data.hasEatingDisorder) {
      reasons.push("Eating disorder history noted — specialist psychological support will be included.");
    }
    if (eligible && reasons.length === 0) {
      reasons.push("You meet the clinical criteria for our programme.");
    }

    const tier = bmi !== null ? recommendTier(bmi, data) : "standard";

    return { eligible, bmi, reasons, recommendedTier: tier };
  }, [step, bmi, data]);

  /* ── Shared input styles ────────────────────────────────────── */
  const inputCls =
    "w-full rounded-xl border border-secondary-200 bg-white px-4 py-3 text-secondary-800 placeholder:text-secondary-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all";
  const labelCls = "block text-sm font-medium text-secondary-700 mb-1.5";
  const checkboxCls =
    "rounded border-secondary-300 text-primary-600 focus:ring-primary-500 w-5 h-5 cursor-pointer accent-[#0D9488]";

  /* ── Render steps ───────────────────────────────────────────── */

  function renderStep() {
    switch (step) {
      /* ── Step 0: About you ── */
      case 0:
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center">
                <Ruler className="w-5 h-5 text-primary-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-secondary-800">About You</h2>
                <p className="text-sm text-secondary-500">Basic information to assess eligibility</p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className={labelCls}>Age</label>
                <input
                  type="number"
                  min={1}
                  max={120}
                  className={inputCls}
                  placeholder="e.g. 42"
                  value={data.age}
                  onChange={(e) => set("age", e.target.value)}
                />
              </div>
              <div>
                <label className={labelCls}>Gender</label>
                <select
                  className={inputCls}
                  value={data.gender}
                  onChange={(e) => set("gender", e.target.value)}
                >
                  <option value="">Select...</option>
                  <option value="female">Female</option>
                  <option value="male">Male</option>
                  <option value="nonbinary">Non-binary</option>
                  <option value="prefer_not">Prefer not to say</option>
                </select>
              </div>
            </div>

            <div>
              <label className={labelCls}>Height</label>
              <div className="grid grid-cols-2 gap-3">
                <div className="relative">
                  <input
                    type="number"
                    min={3}
                    max={8}
                    className={inputCls}
                    placeholder="Feet"
                    value={data.heightFeet}
                    onChange={(e) => set("heightFeet", e.target.value)}
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-secondary-400 text-sm">ft</span>
                </div>
                <div className="relative">
                  <input
                    type="number"
                    min={0}
                    max={11}
                    className={inputCls}
                    placeholder="Inches"
                    value={data.heightInches}
                    onChange={(e) => set("heightInches", e.target.value)}
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-secondary-400 text-sm">in</span>
                </div>
              </div>
            </div>

            <div>
              <label className={labelCls}>Weight</label>
              <div className="relative">
                <input
                  type="number"
                  min={50}
                  max={800}
                  className={inputCls}
                  placeholder="e.g. 210"
                  value={data.weight}
                  onChange={(e) => set("weight", e.target.value)}
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-secondary-400 text-sm">lbs</span>
              </div>
            </div>

            {/* Live BMI */}
            {bmi !== null && (
              <div className="rounded-xl bg-secondary-50 border border-secondary-100 p-4 flex items-center gap-4">
                <Weight className="w-6 h-6 text-secondary-400" />
                <div>
                  <p className="text-sm text-secondary-500">Your BMI</p>
                  <p className={`text-2xl font-bold ${bmiColor(bmi)}`}>
                    {bmi.toFixed(1)}{" "}
                    <span className="text-sm font-medium text-secondary-500">
                      — {bmiCategory(bmi)}
                    </span>
                  </p>
                </div>
              </div>
            )}
          </div>
        );

      /* ── Step 1: Medical history ── */
      case 1:
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center">
                <Heart className="w-5 h-5 text-primary-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-secondary-800">Medical History</h2>
                <p className="text-sm text-secondary-500">Help us ensure your safety</p>
              </div>
            </div>

            <p className="text-sm text-secondary-500 bg-secondary-50 rounded-xl p-4 border border-secondary-100">
              Please answer honestly. This information is used for clinical screening
              only and will be reviewed by a licensed physician.
            </p>

            <div className="space-y-4">
              {(
                [
                  ["hasType2Diabetes", "Have you been diagnosed with Type 2 diabetes?"],
                  ["hasHeartCondition", "Do you have any heart or cardiovascular conditions?"],
                  ["hasEatingDisorder", "Have you ever been diagnosed with an eating disorder (anorexia, bulimia, BED)?"],
                  ["isPregnant", "Are you currently pregnant or planning to become pregnant in the next 6 months?"],
                  ["hasThyroidCancer", "Do you or a family member have a history of medullary thyroid carcinoma (MTC)?"],
                  ["hasPancreatitis", "Have you ever had pancreatitis?"],
                ] as const
              ).map(([key, label]) => (
                <label
                  key={key}
                  className="flex items-start gap-3 p-4 rounded-xl border border-secondary-100 bg-white hover:border-primary-200 cursor-pointer transition-colors"
                >
                  <input
                    type="checkbox"
                    className={checkboxCls}
                    checked={data[key] as boolean}
                    onChange={() => set(key, !data[key] as never)}
                  />
                  <span className="text-secondary-700">{label}</span>
                </label>
              ))}
            </div>
          </div>
        );

      /* ── Step 2: Weight history ── */
      case 2:
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center">
                <Activity className="w-5 h-5 text-primary-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-secondary-800">Weight History</h2>
                <p className="text-sm text-secondary-500">Understanding your journey so far</p>
              </div>
            </div>

            <div>
              <label className={labelCls}>
                How long have you been trying to manage your weight?
              </label>
              <select
                className={inputCls}
                value={data.yearsStruggling}
                onChange={(e) => set("yearsStruggling", e.target.value)}
              >
                <option value="">Select...</option>
                <option value="<1">Less than 1 year</option>
                <option value="1-3">1 to 3 years</option>
                <option value="3-5">3 to 5 years</option>
                <option value="5-10">5 to 10 years</option>
                <option value="10+">More than 10 years</option>
              </select>
            </div>

            <div>
              <label className={labelCls}>
                Which approaches have you tried? <span className="text-secondary-400">(Select all that apply)</span>
              </label>
              <div className="grid sm:grid-cols-2 gap-3">
                {DIET_OPTIONS.map((opt) => (
                  <label
                    key={opt}
                    className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${
                      data.previousDiets.includes(opt)
                        ? "border-primary-400 bg-primary-50"
                        : "border-secondary-100 bg-white hover:border-primary-200"
                    }`}
                  >
                    <input
                      type="checkbox"
                      className={checkboxCls}
                      checked={data.previousDiets.includes(opt)}
                      onChange={() => toggleArray("previousDiets", opt)}
                    />
                    <span className="text-sm text-secondary-700">{opt}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className={labelCls}>
                Have you tried any weight loss medications?{" "}
                <span className="text-secondary-400">(Select all that apply)</span>
              </label>
              <div className="grid sm:grid-cols-2 gap-3">
                {MEDICATION_OPTIONS.map((opt) => (
                  <label
                    key={opt}
                    className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${
                      data.previousMedications.includes(opt)
                        ? "border-primary-400 bg-primary-50"
                        : "border-secondary-100 bg-white hover:border-primary-200"
                    }`}
                  >
                    <input
                      type="checkbox"
                      className={checkboxCls}
                      checked={data.previousMedications.includes(opt)}
                      onChange={() => toggleArray("previousMedications", opt)}
                    />
                    <span className="text-sm text-secondary-700">{opt}</span>
                  </label>
                ))}
              </div>
            </div>

            <label className="flex items-start gap-3 p-4 rounded-xl border border-secondary-100 bg-white hover:border-primary-200 cursor-pointer transition-colors">
              <input
                type="checkbox"
                className={checkboxCls}
                checked={data.previousSurgery}
                onChange={() => set("previousSurgery", !data.previousSurgery)}
              />
              <span className="text-secondary-700">
                Have you had bariatric or weight-loss surgery?
              </span>
            </label>
          </div>
        );

      /* ── Step 3: Goals ── */
      case 3:
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center">
                <Target className="w-5 h-5 text-primary-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-secondary-800">Your Goals</h2>
                <p className="text-sm text-secondary-500">What does success look like for you?</p>
              </div>
            </div>

            <div>
              <label className={labelCls}>What is your primary goal?</label>
              <select
                className={inputCls}
                value={data.primaryGoal}
                onChange={(e) => set("primaryGoal", e.target.value)}
              >
                <option value="">Select...</option>
                <option value="health">Improve overall health and reduce disease risk</option>
                <option value="energy">Have more energy and feel better day-to-day</option>
                <option value="confidence">Feel more confident in my body</option>
                <option value="longevity">Live longer for my family</option>
                <option value="performance">Improve physical or professional performance</option>
                <option value="specific_weight">Reach a specific weight goal</option>
              </select>
            </div>

            <div>
              <label className={labelCls}>How would you describe your motivation level?</label>
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  ["high", "Highly motivated — I'm ready to put in the work"],
                  ["moderate", "Moderate — I need structure and accountability"],
                  ["low", "Low right now — but I want to change that"],
                  ["executive", "I want premium, hands-off support (Concierge)"],
                ].map(([val, label]) => (
                  <label
                    key={val}
                    className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-colors ${
                      data.motivationLevel === val
                        ? "border-primary-400 bg-primary-50"
                        : "border-secondary-100 bg-white hover:border-primary-200"
                    }`}
                  >
                    <input
                      type="radio"
                      name="motivation"
                      className="accent-[#0D9488] w-4 h-4"
                      checked={data.motivationLevel === val}
                      onChange={() => set("motivationLevel", val)}
                    />
                    <span className="text-sm text-secondary-700">{label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className={labelCls}>How ready are you to make changes right now?</label>
              <select
                className={inputCls}
                value={data.readinessToChange}
                onChange={(e) => set("readinessToChange", e.target.value)}
              >
                <option value="">Select...</option>
                <option value="ready_now">Ready to start immediately</option>
                <option value="soon">Ready within the next month</option>
                <option value="exploring">Just exploring my options</option>
                <option value="need_premium">Ready — and I want the highest level of care</option>
              </select>
            </div>

            <div>
              <label className={labelCls}>
                What is your biggest barrier to weight management?{" "}
                <span className="text-secondary-400">(optional)</span>
              </label>
              <select
                className={inputCls}
                value={data.biggestBarrier}
                onChange={(e) => set("biggestBarrier", e.target.value)}
              >
                <option value="">Select...</option>
                <option value="cravings">Food cravings and appetite</option>
                <option value="time">Lack of time</option>
                <option value="knowledge">Not knowing what to do</option>
                <option value="motivation">Motivation and willpower</option>
                <option value="emotional">Emotional or stress eating</option>
                <option value="environment">My environment (work, social, home)</option>
                <option value="medical">Medical conditions or medications</option>
              </select>
            </div>
          </div>
        );

      /* ── Step 4: Results ── */
      case 4:
        if (!result) return null;
        return (
          <div className="space-y-8">
            {/* Result banner */}
            <div
              className={`rounded-2xl p-8 text-center ${
                result.eligible
                  ? "bg-gradient-to-br from-primary-50 to-primary-100 border border-primary-200"
                  : "bg-gradient-to-br from-amber-50 to-amber-100 border border-amber-200"
              }`}
            >
              {result.eligible ? (
                <>
                  <CheckCircle2 className="w-14 h-14 text-primary-600 mx-auto mb-4" />
                  <h2 className="text-2xl font-bold text-secondary-800 mb-2">
                    You&rsquo;re eligible!
                  </h2>
                  <p className="text-secondary-600">
                    Based on your responses, you qualify for The Behaviour Change Engine programme.
                  </p>
                </>
              ) : (
                <>
                  <AlertTriangle className="w-14 h-14 text-accent-600 mx-auto mb-4" />
                  <h2 className="text-2xl font-bold text-secondary-800 mb-2">
                    Not eligible at this time
                  </h2>
                  <p className="text-secondary-600">
                    Based on your responses, you may not be a candidate for GLP-1 medication right now.
                  </p>
                </>
              )}
            </div>

            {/* BMI card */}
            {bmi !== null && (
              <div className="rounded-xl bg-white border border-secondary-100 p-6">
                <h3 className="font-semibold text-secondary-800 mb-4">Your BMI</h3>
                <div className="flex items-end gap-3">
                  <span className={`text-5xl font-bold ${bmiColor(bmi)}`}>
                    {bmi.toFixed(1)}
                  </span>
                  <span className="text-secondary-500 mb-1">{bmiCategory(bmi)}</span>
                </div>
                {/* Visual bar */}
                <div className="mt-4 relative h-3 rounded-full overflow-hidden bg-gradient-to-r from-blue-300 via-green-400 via-[40%] via-amber-400 via-[60%] to-red-500">
                  <div
                    className="absolute top-0 w-1.5 h-full bg-white rounded-full shadow-md border border-secondary-300"
                    style={{
                      left: `${Math.min(Math.max(((bmi - 15) / 30) * 100, 2), 98)}%`,
                    }}
                  />
                </div>
                <div className="flex justify-between text-xs text-secondary-400 mt-1">
                  <span>15</span>
                  <span>25</span>
                  <span>30</span>
                  <span>35</span>
                  <span>45</span>
                </div>
              </div>
            )}

            {/* Reasons */}
            <div className="rounded-xl bg-white border border-secondary-100 p-6">
              <h3 className="font-semibold text-secondary-800 mb-4">Clinical Notes</h3>
              <ul className="space-y-3">
                {result.reasons.map((r, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-secondary-600">
                    {result.eligible ? (
                      <CheckCircle2 className="w-4 h-4 text-primary-500 flex-shrink-0 mt-0.5" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 text-accent-500 flex-shrink-0 mt-0.5" />
                    )}
                    {r}
                  </li>
                ))}
              </ul>
            </div>

            {/* Recommended tier */}
            {result.eligible && (
              <div className="rounded-xl bg-white border border-secondary-100 p-6">
                <h3 className="font-semibold text-secondary-800 mb-2">Recommended Plan</h3>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <p className="font-bold text-secondary-800 capitalize text-lg">
                      {result.recommendedTier === "concierge" ? "Concierge" : "Standard"}
                    </p>
                    <p className="text-sm text-secondary-500">
                      {result.recommendedTier === "concierge"
                        ? "$1,500 - $3,000/mo — white-glove physician-led care"
                        : "$350 - $450/mo — full programme with AI coaching"}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              {result.eligible ? (
                <>
                  <Link
                    href="/onboarding/comb-assessment"
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-primary-600 text-white font-semibold py-4 px-6 hover:bg-primary-700 transition-colors"
                  >
                    Begin COM-B Profiling
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                  <Link
                    href="/book-consult"
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border-2 border-primary-600 text-primary-600 font-semibold py-4 px-6 hover:bg-primary-50 transition-colors"
                  >
                    Book a Consult First
                  </Link>
                </>
              ) : (
                <>
                  <button
                    onClick={() => {
                      setStep(0);
                      setData(INITIAL);
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border-2 border-secondary-300 text-secondary-600 font-semibold py-4 px-6 hover:bg-secondary-50 transition-colors"
                  >
                    <ArrowLeft className="w-5 h-5" />
                    Retake Quiz
                  </button>
                  <a
                    href="mailto:clinical@behaviourengine.com"
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-secondary-800 text-white font-semibold py-4 px-6 hover:bg-secondary-700 transition-colors"
                  >
                    Speak to Our Clinical Team
                  </a>
                </>
              )}
            </div>
          </div>
        );

      default:
        return null;
    }
  }

  /* ---------------------------------------------------------------- */
  /*  Main render                                                      */
  /* ---------------------------------------------------------------- */

  return (
    <div className="min-h-screen bg-[#FAFAF9] flex flex-col">
      {/* ─── Navbar (minimal) ──────────────────────────────────── */}
      <nav className="bg-white border-b border-secondary-200">
        <div className="max-w-3xl mx-auto flex items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center">
              <Activity className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm font-semibold text-secondary-800">
              The Behaviour Change Engine
            </span>
          </Link>
          <Link
            href="/"
            className="text-sm text-secondary-500 hover:text-primary-600 transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </nav>

      {/* ─── Progress bar ──────────────────────────────────────── */}
      <div className="bg-white border-b border-secondary-100">
        <div className="max-w-3xl mx-auto px-6 py-5">
          {/* Step labels */}
          <div className="hidden sm:flex items-center justify-between mb-3">
            {STEP_LABELS.map((label, i) => (
              <span
                key={label}
                className={`text-xs font-medium transition-colors ${
                  i <= step ? "text-primary-600" : "text-secondary-300"
                }`}
              >
                {label}
              </span>
            ))}
          </div>
          <div className="sm:hidden text-xs font-medium text-primary-600 mb-2">
            Step {step + 1} of {STEP_LABELS.length}: {STEP_LABELS[step]}
          </div>
          {/* Bar */}
          <div className="h-2 rounded-full bg-secondary-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-primary-600 transition-all duration-500 ease-out"
              style={{ width: `${((step + 1) / STEP_LABELS.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* ─── Step content ──────────────────────────────────────── */}
      <main className="flex-1 flex items-start justify-center py-10 px-4">
        <div className="w-full max-w-2xl">
          <div
            key={step}
            className="animate-[fadeSlide_0.35s_ease-out]"
          >
            {renderStep()}
          </div>

          {/* Navigation buttons */}
          {step < 4 && (
            <div className="mt-10 flex items-center justify-between">
              {step > 0 ? (
                <button
                  onClick={back}
                  className="inline-flex items-center gap-2 text-secondary-500 hover:text-secondary-800 transition-colors font-medium"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </button>
              ) : (
                <div />
              )}
              <button
                onClick={next}
                disabled={!canProceed}
                className="inline-flex items-center gap-2 rounded-xl bg-primary-600 text-white font-semibold px-8 py-3 hover:bg-primary-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
              >
                {step === 3 ? "See Results" : "Continue"}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </main>

      {/* Inline keyframe for fade+slide */}
      <style>{`
        @keyframes fadeSlide {
          from {
            opacity: 0;
            transform: translateX(${direction === "forward" ? "20px" : "-20px"});
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  );
}
