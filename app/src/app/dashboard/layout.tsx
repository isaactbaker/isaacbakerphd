'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  Flame,
  Weight,
  UtensilsCrossed,
  BookOpen,
  MessageCircle,
  TrendingUp,
  Settings,
  Bell,
  Menu,
  X,
  ChevronRight,
} from 'lucide-react';

const navItems = [
  { label: 'Home', href: '/dashboard', icon: Home },
  { label: 'Habits', href: '/dashboard/habits', icon: Flame },
  { label: 'Weight', href: '/dashboard/weight', icon: Weight },
  { label: 'Meals', href: '/dashboard/meals', icon: UtensilsCrossed },
  { label: 'Journal', href: '/dashboard/journal', icon: BookOpen },
  { label: 'Chat', href: '/dashboard/chat', icon: MessageCircle },
  { label: 'Progress', href: '/dashboard/progress', icon: TrendingUp },
  { label: 'Settings', href: '/dashboard/settings', icon: Settings },
];

function MedicationPhaseBadge({ phase }: { phase: string }) {
  const config: Record<string, { label: string; colour: string }> = {
    peak_effect: { label: 'Peak Effect', colour: 'bg-teal-100 text-teal-800' },
    consolidation: { label: 'Consolidation', colour: 'bg-amber-100 text-amber-800' },
    taper_planning: { label: 'Taper Planning', colour: 'bg-purple-100 text-purple-800' },
    pre_medication: { label: 'Pre-Medication', colour: 'bg-slate-100 text-slate-700' },
    post_medication: { label: 'Maintenance', colour: 'bg-emerald-100 text-emerald-800' },
  };
  const { label, colour } = config[phase] ?? { label: phase, colour: 'bg-slate-100 text-slate-700' };

  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${colour}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {label}
    </span>
  );
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#FAFAF9]">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200 bg-white
          transition-transform duration-200 ease-in-out
          lg:static lg:translate-x-0
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        {/* Logo */}
        <div className="flex h-16 items-center justify-between border-b border-slate-100 px-5">
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0D9488]">
              <TrendingUp className="h-4 w-4 text-white" />
            </div>
            <span className="text-sm font-semibold text-[#1E293B]">Behaviour Change</span>
          </Link>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden">
            <X className="h-5 w-5 text-slate-400" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 space-y-1 px-3 py-4">
          {navItems.map((item) => {
            const isActive =
              item.href === '/dashboard'
                ? pathname === '/dashboard'
                : pathname.startsWith(item.href);
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`
                  group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors
                  ${
                    isActive
                      ? 'bg-[#0D9488]/10 text-[#0D9488]'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-[#1E293B]'
                  }
                `}
              >
                <Icon className={`h-5 w-5 ${isActive ? 'text-[#0D9488]' : 'text-slate-400 group-hover:text-slate-600'}`} />
                {item.label}
                {isActive && <ChevronRight className="ml-auto h-4 w-4 text-[#0D9488]/50" />}
              </Link>
            );
          })}
        </nav>

        {/* Sidebar footer */}
        <div className="border-t border-slate-100 p-4">
          <div className="rounded-lg bg-[#0D9488]/5 p-3">
            <p className="text-xs font-medium text-[#0D9488]">Need support?</p>
            <p className="mt-0.5 text-xs text-slate-500">Your care team is a message away.</p>
            <Link
              href="/dashboard/chat"
              className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[#0D9488] hover:underline"
            >
              Open Chat <ChevronRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top bar */}
        <header className="flex h-16 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4 lg:px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 text-slate-400 hover:bg-slate-50 hover:text-slate-600 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h2 className="text-sm font-semibold text-[#1E293B]">Welcome back, Sarah</h2>
              <p className="text-xs text-slate-500">Let&apos;s make today count</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <MedicationPhaseBadge phase="peak_effect" />
            <button className="relative rounded-lg p-2 text-slate-400 hover:bg-slate-50 hover:text-slate-600">
              <Bell className="h-5 w-5" />
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#F59E0B]" />
            </button>
            <div className="hidden h-8 w-8 items-center justify-center rounded-full bg-[#0D9488] text-sm font-medium text-white sm:flex">
              SM
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
