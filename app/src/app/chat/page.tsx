'use client';

import { useState, useRef, useEffect } from 'react';
import {
  ArrowUp,
  Bot,
  Phone,
  Shield,
  Sparkles,
  User,
} from 'lucide-react';

// ── Types ──────────────────────────────────────────────────

type Message = {
  id: string;
  role: 'patient' | 'ai_coach';
  content: string;
  timestamp: string;
};

// ── Mock conversation ──────────────────────────────────────

const initialMessages: Message[] = [
  {
    id: 'm1',
    role: 'patient',
    content:
      "I'm going to a work dinner tonight and I'm worried about overeating. The restaurant has huge portions and my boss always orders shared plates.",
    timestamp: '2026-04-03T17:30:00',
  },
  {
    id: 'm2',
    role: 'ai_coach',
    content:
      "That's great awareness, Sarah — noticing the risk before it happens is exactly the skill we've been building.\n\nLet's make an if-then plan for tonight:\n\n**If** shared plates arrive at the table, **then** I'll serve myself once onto my plate and place my napkin over it when I'm satisfied.\n\n**If** my boss pushes seconds, **then** I'll say \"Everything was delicious — I'm pacing myself tonight.\"\n\nRemember: you told me last week that you're becoming \"someone who eats mindfully at social events.\" Tonight is a chance to practise that identity, not test it. You've handled three work lunches this month already.\n\nWould you like to rehearse any of those responses before you go?",
    timestamp: '2026-04-03T17:31:00',
  },
  {
    id: 'm3',
    role: 'patient',
    content: 'I missed my injection this week. I just forgot on Wednesday and then felt too anxious to do it late.',
    timestamp: '2026-04-03T18:45:00',
  },
  {
    id: 'm4',
    role: 'ai_coach',
    content:
      "Thanks for telling me — that takes honesty and I appreciate it.\n\nLooking at your history, this is the first missed dose in 8 weeks, so this is a one-off rather than a pattern. That's actually reassuring.\n\nA couple of things:\n\n1. **It's safe to take it late** — Semaglutide can be taken within 2 days of the missed dose. If it's been longer, just take your next scheduled dose. No double-dosing.\n\n2. **Let's prevent it next time**: Would you like me to add a medication reminder to your Wednesday routine? We could stack it with your existing Wednesday habit — you mentioned you always do laundry on Wednesday evenings.\n\nI've flagged this with your care team so Nurse Watson can check in briefly at your next consult. This isn't an escalation — just making sure you're supported.\n\nHow are you feeling about it?",
    timestamp: '2026-04-03T18:46:00',
  },
  {
    id: 'm5',
    role: 'patient',
    content:
      "I've been really struggling with motivation lately. Some days I just don't see the point. The weight loss has slowed down and I feel like I'm doing all this work for nothing.",
    timestamp: '2026-04-03T19:30:00',
  },
  {
    id: 'm6',
    role: 'ai_coach',
    content:
      "I hear you, and I want to acknowledge that what you're feeling is completely normal — especially in the consolidation phase where the dramatic early losses slow down.\n\nBut let me reflect something back to you that I've noticed from your journey:\n\n**Three months ago**, you described yourself as \"someone who can't stick to anything.\" Last week, you wrote in your journal: \"I'm starting to feel like this could actually work.\"\n\nThat shift — from doubt to cautious belief — is the real transformation happening. The number on the scale is one metric, but here's what else has changed:\n\n- You've cooked at home 4 nights a week for 6 weeks straight\n- Your morning walks went from \"dreading it\" to \"I need it\"\n- You navigated three social eating situations with your plan\n\nYou're not the same person who started this programme. The behaviours are becoming automatic — and that's what keeps the weight off long-term, not the speed of loss.\n\n**Would you like to revisit your \"why\"?** Sometimes when motivation dips, reconnecting with the deeper reason helps. Last time we talked about wanting to be active with your kids. Is that still your anchor?",
    timestamp: '2026-04-03T19:32:00',
  },
];

const quickReplies = [
  "I need help with tonight",
  "Log a win",
  "I'm struggling",
  "Talk about my progress",
];

// ── Helpers ────────────────────────────────────────────────

function formatTime(ts: string) {
  return new Date(ts).toLocaleTimeString('en-AU', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

// ── Page Component ─────────────────────────────────────────

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;

    const patientMsg: Message = {
      id: `m${Date.now()}`,
      role: 'patient',
      content: text.trim(),
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, patientMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiMsg: Message = {
        id: `m${Date.now() + 1}`,
        role: 'ai_coach',
        content:
          "I'm here for you. Let me think about the best way to support you with this...\n\nBased on your profile and what we've been working on together, I'd suggest we start by acknowledging what you're feeling and then look at practical next steps. Would you like to explore this together?",
        timestamp: new Date().toISOString(),
      };
      setIsTyping(false);
      setMessages((prev) => [...prev, aiMsg]);
    }, 2000);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-[#FAFAF9]">
      {/* Header */}
      <header className="shrink-0 bg-white border-b border-slate-200 px-4 py-3">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-teal-600 flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-semibold text-slate-800 text-sm">AI Health Coach</h1>
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                Available 24/7
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-xs text-slate-500">
              <Shield className="w-3 h-3" />
              <span>Human clinician available</span>
            </div>
            <button className="p-2 rounded-full hover:bg-slate-100 text-slate-500 transition-colors">
              <Phone className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-2xl mx-auto px-4 py-6 space-y-4">
          {/* Intro card */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-teal-50 text-teal-700 rounded-full text-xs font-medium mb-2">
              <Sparkles className="w-3 h-3" />
              Personalised coaching powered by your COM-B profile
            </div>
            <p className="text-xs text-slate-400">
              Your conversations are confidential. In an emergency, contact 000.
            </p>
          </div>

          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 ${msg.role === 'patient' ? 'flex-row-reverse' : ''}`}
            >
              {/* Avatar */}
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                  msg.role === 'ai_coach'
                    ? 'bg-teal-600 text-white'
                    : 'bg-slate-200 text-slate-600'
                }`}
              >
                {msg.role === 'ai_coach' ? (
                  <Bot className="w-4 h-4" />
                ) : (
                  <User className="w-4 h-4" />
                )}
              </div>

              {/* Bubble */}
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                  msg.role === 'ai_coach'
                    ? 'bg-teal-50 border border-teal-100 text-slate-700'
                    : 'bg-white border border-slate-200 text-slate-700'
                }`}
              >
                <div className="text-sm leading-relaxed whitespace-pre-line">
                  {msg.content.split(/(\*\*[^*]+\*\*)/).map((part, i) => {
                    if (part.startsWith('**') && part.endsWith('**')) {
                      return (
                        <strong key={i} className="font-semibold">
                          {part.slice(2, -2)}
                        </strong>
                      );
                    }
                    return <span key={i}>{part}</span>;
                  })}
                </div>
                <div
                  className={`text-[10px] mt-2 ${
                    msg.role === 'ai_coach' ? 'text-teal-400' : 'text-slate-400'
                  }`}
                >
                  {formatTime(msg.timestamp)}
                </div>
              </div>
            </div>
          ))}

          {/* Typing indicator */}
          {isTyping && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-teal-600 flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div className="bg-teal-50 border border-teal-100 rounded-2xl px-4 py-3">
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-teal-400 rounded-full animate-bounce [animation-delay:0ms]" />
                  <div className="w-2 h-2 bg-teal-400 rounded-full animate-bounce [animation-delay:150ms]" />
                  <div className="w-2 h-2 bg-teal-400 rounded-full animate-bounce [animation-delay:300ms]" />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Quick Replies + Input */}
      <div className="shrink-0 border-t border-slate-200 bg-white">
        <div className="max-w-2xl mx-auto px-4 py-3 space-y-3">
          {/* Quick replies */}
          <div className="flex gap-2 overflow-x-auto pb-1">
            {quickReplies.map((qr) => (
              <button
                key={qr}
                onClick={() => sendMessage(qr)}
                className="shrink-0 px-3 py-1.5 text-xs font-medium text-teal-700 bg-teal-50 border border-teal-200 rounded-full hover:bg-teal-100 transition-colors"
              >
                {qr}
              </button>
            ))}
          </div>

          {/* Input */}
          <div className="flex items-end gap-2">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type a message..."
              rows={1}
              className="flex-1 resize-none rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-400 max-h-32"
            />
            <button
              onClick={() => sendMessage(input)}
              disabled={!input.trim()}
              className="w-10 h-10 rounded-xl bg-teal-600 text-white flex items-center justify-center hover:bg-teal-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors shrink-0"
            >
              <ArrowUp className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
