'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Navbar from '@/components/Navbar';
import FlightSearchForm from '@/components/FlightSearchForm';
import FlightResultList from '@/components/FlightResultList';
import { Flight, FlightSearchResponse } from '@/types/flight';
import { Plane, Compass, Globe, Info, Sparkles } from 'lucide-react';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');
  const [flights, setFlights] = useState<Flight[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch flights from mock API
  const fetchFlights = useCallback(async (query: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (query) params.set('query', query);

      const res = await fetch(`/api/flights?${params.toString()}`);
      if (!res.ok) throw new Error('Failed to fetch flight data');
      const data: FlightSearchResponse = await res.json();
      setFlights(data.flights);
    } catch (err: unknown) {
      console.error('Error searching flights:', err);
      setError('Failed to fetch flight data. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Initial load
  useEffect(() => {
    fetchFlights('');
  }, [fetchFlights]);

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    fetchFlights(query);
  };

  const handleStatusChange = (status: string) => {
    setSelectedStatus(status);
  };

  const handleResetSearch = () => {
    setSearchQuery('');
    setSelectedStatus('ALL');
    fetchFlights('');
  };

  // Filter flights by status client-side
  const filteredFlights = flights.filter((flight) => {
    if (selectedStatus === 'ALL') return true;
    return flight.status === selectedStatus;
  });

  return (
    <div className="min-h-screen flex flex-col bg-[#090d16] text-slate-100 selection:bg-sky-500 selection:text-white">
      {/* Top Navbar */}
      <Navbar />

      {/* Main Container */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Hero Section */}
        <div className="text-center space-y-3 pt-2 pb-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" /> Instant Flight Intelligence
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Track Flights & <span className="bg-gradient-to-r from-sky-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">Time Zones</span>
          </h2>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-400 leading-relaxed">
            Search any flight number to inspect departure & arrival locations, local start & end times, time zones with UTC offsets, and live telemetry.
          </p>
        </div>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="glass-panel p-3 rounded-xl border border-slate-800 flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-sky-500/10 text-sky-400 flex items-center justify-center shrink-0">
              <Plane className="w-4 h-4 transform -rotate-45" />
            </div>
            <div>
              <div className="font-bold text-white">Start & End Loc</div>
              <div className="text-[10px] text-slate-400">Airport & City</div>
            </div>
          </div>

          <div className="glass-panel p-3 rounded-xl border border-slate-800 flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center shrink-0">
              <Globe className="w-4 h-4" />
            </div>
            <div>
              <div className="font-bold text-white">Time Zones</div>
              <div className="text-[10px] text-slate-400">UTC Offsets & Names</div>
            </div>
          </div>

          <div className="glass-panel p-3 rounded-xl border border-slate-800 flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0">
              <Compass className="w-4 h-4" />
            </div>
            <div>
              <div className="font-bold text-white">Start & End Times</div>
              <div className="text-[10px] text-slate-400">Local Schedules</div>
            </div>
          </div>

          <div className="glass-panel p-3 rounded-xl border border-slate-800 flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0">
              <Info className="w-4 h-4" />
            </div>
            <div>
              <div className="font-bold text-white">Mock API</div>
              <div className="text-[10px] text-slate-400">Live API Endpoint</div>
            </div>
          </div>
        </div>

        {/* Search Form Section */}
        <section className="glass-panel p-5 sm:p-6 rounded-2xl border border-slate-800 shadow-2xl space-y-4">
          <FlightSearchForm
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
            selectedStatus={selectedStatus}
            onStatusChange={handleStatusChange}
            isLoading={isLoading}
            totalResults={filteredFlights.length}
          />
        </section>

        {/* Error Alert */}
        {error && (
          <div className="p-4 bg-rose-500/10 border border-rose-500/30 rounded-xl text-rose-300 text-xs flex items-center justify-between">
            <span>{error}</span>
            <button onClick={() => fetchFlights(searchQuery)} className="underline hover:text-white">Retry</button>
          </div>
        )}

        {/* Search Results Displayed DIRECTLY Under Form Input */}
        <section className="space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-400 px-1">
            <span className="font-semibold uppercase tracking-wider text-slate-300">
              Search Results
            </span>
            {searchQuery && (
              <span className="text-slate-400">
                Filtering by &quot;<strong className="text-sky-400">{searchQuery}</strong>&quot;
              </span>
            )}
          </div>

          <FlightResultList
            flights={filteredFlights}
            isLoading={isLoading}
            searchQuery={searchQuery}
            onResetSearch={handleResetSearch}
          />
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-slate-800/80 bg-slate-950/60 py-6 text-center text-xs text-slate-400 space-y-2">
        <div className="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center space-x-2">
            <Plane className="w-4 h-4 text-sky-400 transform -rotate-45" />
            <span className="font-semibold text-slate-300">SkyTrack Flight Lookup</span>
            <span>— Powered by Next.js & Mock Flight API</span>
          </div>
          <div className="text-slate-400 font-mono text-[11px]">
            Endpoint: <code className="bg-slate-900 px-2 py-0.5 rounded text-sky-400">/api/flights?query=...</code>
          </div>
        </div>
      </footer>
    </div>
  );
}
