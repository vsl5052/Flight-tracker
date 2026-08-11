'use client';

import React, { useState, useEffect } from 'react';
import { Plane, Clock, Globe, ShieldCheck } from 'lucide-react';

export default function Navbar() {
  const [utcTime, setUtcTime] = useState<string>('');
  const [localTime, setLocalTime] = useState<string>('');
  const [userTimeZone, setUserTimeZone] = useState<string>('');

  useEffect(() => {
    const updateClocks = () => {
      const now = new Date();
      setUtcTime(
        now.toLocaleTimeString('en-US', {
          timeZone: 'UTC',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }) + ' UTC'
      );
      setLocalTime(
        now.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        })
      );
      try {
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
        setUserTimeZone(tz);
      } catch {
        setUserTimeZone('Local');
      }
    };

    updateClocks();
    const interval = setInterval(updateClocks, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full glass-panel border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-sky-500/20">
            <Plane className="w-5 h-5 text-white transform -rotate-45" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-lg font-bold text-white tracking-wide">SkyTrack Pro</h1>
              <span className="px-2 py-0.5 text-[10px] font-semibold bg-sky-500/10 text-sky-400 border border-sky-500/30 rounded-full flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-sky-400" /> Mock API Active
              </span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">Real-time Flight Lookup & Timezone Intelligence</p>
          </div>
        </div>

        {/* Live Clock / Timezone Badge */}
        <div className="flex items-center space-x-4">
          <div className="hidden md:flex items-center space-x-3 text-xs bg-slate-900/90 border border-slate-800 rounded-lg px-3 py-1.5 text-slate-300">
            <div className="flex items-center space-x-1.5 text-sky-400 font-mono">
              <Clock className="w-3.5 h-3.5 text-sky-400 animate-pulse" />
              <span>{utcTime || '00:00:00 UTC'}</span>
            </div>
            <span className="text-slate-600">|</span>
            <div className="flex items-center space-x-1.5 font-mono text-slate-300">
              <Globe className="w-3.5 h-3.5 text-indigo-400" />
              <span>{localTime} ({userTimeZone})</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
