'use client';

import Link from 'next/link';
import { Activity, ChevronDown } from 'lucide-react';
import { useState } from 'react';

const navLinks = [
  { label: 'Dashboard', href: '/concierge' },
  { label: 'Schedule', href: '/booking' },
  { label: 'Chat', href: '/chat' },
  { label: 'Reports', href: '#' },
];

export default function ConciergeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0F172A]">
      {/* Top nav */}
      <header className="bg-[#1E293B] border-b border-slate-700/50">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-[#D4A574]" />
            <span className="font-semibold text-white text-sm tracking-wide">
              BCE <span className="text-[#D4A574]">Concierge</span>
            </span>
          </div>

          {/* Nav links */}
          <nav className="hidden sm:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm text-slate-300 hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Profile */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex items-center gap-2 sm:hidden text-slate-300"
            >
              <ChevronDown className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#D4A574] flex items-center justify-center text-[#1E293B] text-xs font-bold">
                JO
              </div>
              <span className="text-sm text-slate-300 hidden sm:inline">James O&apos;Brien</span>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="sm:hidden border-t border-slate-700/50 px-6 py-3 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block text-sm text-slate-300 hover:text-white py-1"
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </header>

      {/* Content */}
      <main>{children}</main>
    </div>
  );
}
