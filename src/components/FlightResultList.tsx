'use client';

import React from 'react';
import { SearchX, RefreshCw, Sparkles } from 'lucide-react';
import { Flight } from '@/types/flight';
import FlightCard from './FlightCard';

interface FlightResultListProps {
  flights: Flight[];
  isLoading: boolean;
  searchQuery: string;
  onResetSearch: () => void;
}

export default function FlightResultList({
  flights,
  isLoading,
  searchQuery,
  onResetSearch,
}: FlightResultListProps) {
  if (isLoading) {
    return (
      <div className="w-full py-16 flex flex-col items-center justify-center space-y-4 glass-panel rounded-2xl border border-slate-800">
        <div className="w-12 h-12 rounded-2xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400">
          <RefreshCw className="w-6 h-6 animate-spin text-sky-400" />
        </div>
        <div className="text-center">
          <p className="text-white font-bold text-lg">Searching Mock Radar Network...</p>
          <p className="text-xs text-slate-400 mt-1">Retrieving schedules, locations, and timezones...</p>
        </div>
      </div>
    );
  }

  if (flights.length === 0) {
    return (
      <div className="w-full py-12 px-6 glass-panel rounded-2xl border border-slate-800 text-center space-y-4">
        <div className="w-14 h-14 mx-auto rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
          <SearchX className="w-7 h-7" />
        </div>
        <div className="max-w-md mx-auto">
          <h3 className="text-lg font-bold text-white">No Flights Found</h3>
          <p className="text-sm text-slate-400 mt-1">
            No matching flights found for <span className="text-sky-400 font-mono font-semibold">&quot;{searchQuery}&quot;</span>.
          </p>
          <p className="text-xs text-slate-400 mt-2">
            Try searching for flight numbers like <strong className="text-slate-200">AA 1234</strong>, <strong className="text-slate-200">UA 857</strong>, <strong className="text-slate-200">EK 202</strong>, or airport codes like <strong className="text-slate-200">JFK</strong> or <strong className="text-slate-200">LHR</strong>.
          </p>
        </div>

        <button
          onClick={onResetSearch}
          className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 transition-colors inline-flex items-center gap-2"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-400" /> View All Mock Flights
        </button>
      </div>
    );
  }

  return (
    <div className="w-full space-y-6">
      {flights.map((flight) => (
        <FlightCard key={flight.id} flight={flight} />
      ))}
    </div>
  );
}
