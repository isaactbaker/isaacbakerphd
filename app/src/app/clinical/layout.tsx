'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Users,
  AlertTriangle,
  Calendar,
  BarChart3,
  Bell,
  Menu,
  X,
  Activity,
} from 'lucide-react';

const navItems = [
  { label: 'Patients', href: '/clinical', icon: Users },
  { label: 'Alerts', href: '/clinical#alerts', icon: AlertTriangle },
  { label: 'Schedule', href: '/clinical#schedule', icon: Calendar },
  { label: 'Reports', href: '/clinical#reports', icon: BarChart3 },
];

export default function ClinicalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeNav, setActiveNav] = useState('Patients');

  return (
    <div className="flex h-screen overflow-hidden bg-slate-100">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? 'w-60' : 'w-0 -ml-60'
        } transition-all duration-200 flex flex-col bg-[#0F172A] text-white`}
      >
        <div className="flex items-center gap-2 px-5 py-4 border-b border-slate-700">
          <Activity className="w-5 h-5 text-teal-400" />
          <span className="font-semibold text-sm tracking-wide">BCE Clinical</span>
        </div>

        <nav className="flex-1 py-4 space-y-1 px-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeNav === item.label;
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setActiveNav(item.label)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-teal-600/20 text-teal-300'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-700">
          <div className="text-xs text-slate-400">Logged in as</div>
          <div className="text-sm font-medium text-slate-200">Dr. Emily Watson</div>
          <div className="text-xs text-slate-400">Clinical Lead</div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="h-14 bg-[#1E293B] border-b border-slate-700 flex items-center justify-between px-4 shrink-0">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="text-slate-300 hover:text-white p-1"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <h1 className="text-white font-semibold text-lg">Clinical Dashboard</h1>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative text-slate-300 hover:text-white">
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                4
              </span>
            </button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-teal-600 flex items-center justify-center text-white text-sm font-semibold">
                EW
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
