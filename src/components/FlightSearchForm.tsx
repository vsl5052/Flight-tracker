'use client';

import React, { useState } from 'react';
import { Search, X, Filter, Sparkles, PlaneTakeoff, RefreshCw } from 'lucide-react';
import { FlightStatus } from '@/types/flight';

interface FlightSearchFormProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedStatus: string;
  onStatusChange: (status: string) => void;
  isLoading: boolean;
  totalResults: number;
}

const PRESET_FLIGHTS = [
  { label: 'AA 1234', desc: 'JFK → LHR' },
  { label: 'UA 857', desc: 'SFO → HND' },
  { label: 'EK 202', desc: 'JFK → DXB' },
  { label: 'SQ 22', desc: 'SIN → EWR' },
  { label: 'AI 101', desc: 'DEL → JFK' },
  { label: 'BA 178', desc: 'JFK → LHR' },
  { label: 'DL 404', desc: 'ATL → CDG' },
];

const STATUS_FILTERS: { label: string; value: string }[] = [
  { label: 'All Flights', value: 'ALL' },
  { label: 'In Air ✈️', value: 'In Air' },
  { label: 'On Time 🟢', value: 'On Time' },
  { label: 'Delayed 🟡', value: 'Delayed' },
  { label: 'Landed 🏁', value: 'Landed' },
];

export default function FlightSearchForm({
  searchQuery,
  onSearchChange,
  selectedStatus,
  onStatusChange,
  isLoading,
  totalResults,
}: FlightSearchFormProps) {
  const [localInput, setLocalInput] = useState(searchQuery);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchChange(localInput);
  };

  const handleClear = () => {
    setLocalInput('');
    onSearchChange('');
  };

  const handlePresetClick = (flightNum: string) => {
    setLocalInput(flightNum);
    onSearchChange(flightNum);
  };

  return (
    <div className="w-full space-y-4">
      {/* Form Container */}
      <form onSubmit={handleSubmit} className="relative w-full">
        <div className="relative flex items-center shadow-2xl rounded-2xl overflow-hidden glass-panel border border-slate-700/60 p-2 focus-within:border-sky-500 transition-all duration-300">
          <div className="pl-3 pr-2 text-sky-400">
            <Search className="w-6 h-6" />
          </div>

          <input
            type="text"
            value={localInput}
            onChange={(e) => {
              setLocalInput(e.target.value);
              // Trigger instant filter if typing
              onSearchChange(e.target.value);
            }}
            placeholder="Search by flight number (e.g., AA 1234, UA 857, EK 202) or airport (JFK, LHR)..."
            className="w-full bg-transparent border-none text-white text-base sm:text-lg placeholder-slate-400 focus:outline-none focus:ring-0 px-2 py-2 font-medium"
          />

          {localInput && (
            <button
              type="button"
              onClick={handleClear}
              className="p-2 text-slate-400 hover:text-white rounded-lg transition-colors"
              title="Clear input"
            >
              <X className="w-5 h-5" />
            </button>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="ml-2 px-5 py-3 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-semibold rounded-xl shadow-lg shadow-sky-500/25 flex items-center gap-2 transition-all transform active:scale-95 disabled:opacity-50 shrink-0"
          >
            {isLoading ? (
              <RefreshCw className="w-5 h-5 animate-spin" />
            ) : (
              <PlaneTakeoff className="w-5 h-5" />
            )}
            <span className="hidden sm:inline">Search Flight</span>
          </button>
        </div>
      </form>

      {/* Quick Search Suggestions */}
      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
        <span className="flex items-center gap-1 font-semibold text-slate-300">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Popular Flights:
        </span>
        {PRESET_FLIGHTS.map((item) => (
          <button
            key={item.label}
            onClick={() => handlePresetClick(item.label)}
            className={`px-2.5 py-1 rounded-lg border transition-all ${
              searchQuery.toLowerCase().replace(/\s+/g, '') === item.label.toLowerCase().replace(/\s+/g, '')
                ? 'bg-sky-500/20 text-sky-300 border-sky-400/50 font-bold shadow-sm shadow-sky-500/20'
                : 'bg-slate-900/60 text-slate-300 border-slate-800 hover:border-sky-500/40 hover:text-white'
            }`}
          >
            {item.label} <span className="text-[10px] text-slate-400 font-mono">({item.desc})</span>
          </button>
        ))}
      </div>

      {/* Filter and Status Summary Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-800/80 text-xs">
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-slate-400" />
          <span className="text-slate-400 font-medium">Filter by Status:</span>
          <div className="flex flex-wrap gap-1.5">
            {STATUS_FILTERS.map((filter) => (
              <button
                key={filter.value}
                onClick={() => onStatusChange(filter.value)}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                  selectedStatus === filter.value
                    ? 'bg-sky-500 text-white shadow-md shadow-sky-500/30'
                    : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        <div className="text-slate-400 font-mono text-xs">
          Showing <span className="text-sky-400 font-bold">{totalResults}</span> matching {totalResults === 1 ? 'flight' : 'flights'}
        </div>
      </div>
    </div>
  );
}
