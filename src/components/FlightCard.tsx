'use client';

import React, { useState } from 'react';
import {
  Plane,
  Clock,
  MapPin,
  Globe,
  ChevronDown,
  ChevronUp,
  Calendar,
  Compass,
  Wind,
  Navigation,
  CheckCircle2,
  AlertTriangle,
  Radio
} from 'lucide-react';
import { Flight, FlightStatus } from '@/types/flight';

interface FlightCardProps {
  flight: Flight;
}

// Helper to format ISO date string into readable time and date
function formatFlightDateTime(isoString: string, timeZoneId?: string) {
  try {
    const date = new Date(isoString);
    const timeFormatted = date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
      timeZone: timeZoneId,
    });
    const dateFormatted = date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      timeZone: timeZoneId,
    });
    return { timeFormatted, dateFormatted };
  } catch {
    const date = new Date(isoString);
    return {
      timeFormatted: date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      dateFormatted: date.toLocaleDateString(),
    };
  }
}

// Helper for status styling
function getStatusBadge(status: FlightStatus) {
  switch (status) {
    case 'In Air':
      return {
        bg: 'bg-sky-500/10 text-sky-400 border-sky-500/30',
        dot: 'bg-sky-400 animate-ping',
        icon: <Radio className="w-3.5 h-3.5 text-sky-400 animate-pulse" />,
      };
    case 'On Time':
      return {
        bg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
        dot: 'bg-emerald-400',
        icon: <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />,
      };
    case 'Delayed':
      return {
        bg: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
        dot: 'bg-amber-400',
        icon: <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />,
      };
    case 'Landed':
      return {
        bg: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30',
        dot: 'bg-indigo-400',
        icon: <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400" />,
      };
    default:
      return {
        bg: 'bg-slate-500/10 text-slate-300 border-slate-500/30',
        dot: 'bg-slate-400',
        icon: <Calendar className="w-3.5 h-3.5 text-slate-400" />,
      };
  }
}

export default function FlightCard({ flight }: FlightCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const depTime = formatFlightDateTime(flight.departure.time, flight.departure.timeZoneId);
  const arrTime = formatFlightDateTime(flight.arrival.time, flight.arrival.timeZoneId);
  const statusStyle = getStatusBadge(flight.status);

  return (
    <div className="w-full glass-panel rounded-2xl overflow-hidden border border-slate-800 hover:border-slate-700/80 transition-all duration-300 shadow-xl group">
      {/* Flight Card Header */}
      <div className="px-5 py-4 bg-slate-900/60 border-b border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center space-x-3">
          {/* Airline Logo Badge */}
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white text-sm shadow-md"
            style={{ backgroundColor: flight.airlineColor || '#0078D4' }}
          >
            {flight.airlineCode}
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-xl font-extrabold text-white tracking-tight">{flight.flightNumber}</h2>
              <span className="text-xs text-slate-400 font-medium">({flight.airline})</span>
            </div>
            <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
              <Plane className="w-3 h-3 text-slate-400" /> {flight.aircraft}
            </p>
          </div>
        </div>

        {/* Status Badge */}
        <div className={`px-3 py-1.5 rounded-full border text-xs font-semibold flex items-center gap-2 ${statusStyle.bg}`}>
          <span className={`w-2 h-2 rounded-full ${statusStyle.dot}`}></span>
          {statusStyle.icon}
          <span>{flight.status}</span>
        </div>
      </div>

      {/* Main Schedule & Location Section */}
      <div className="p-5 sm:p-6 space-y-6">
        {/* Route Line & Progress Visualizer */}
        <div className="relative py-2">
          <div className="flex items-center justify-between text-xs text-slate-400 font-mono mb-2">
            <span className="flex items-center gap-1 font-semibold text-sky-400">
              <Clock className="w-3.5 h-3.5" /> Duration: {flight.duration}
            </span>
            <span className="flex items-center gap-1">
              <Navigation className="w-3.5 h-3.5 text-indigo-400" /> Distance: {flight.distance}
            </span>
          </div>

          <div className="relative w-full h-3 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
            <div
              className="h-full bg-gradient-to-r from-sky-500 via-blue-500 to-indigo-500 rounded-full transition-all duration-700 shadow-lg shadow-sky-500/50"
              style={{ width: `${Math.min(100, Math.max(0, flight.progressPercent))}%` }}
            ></div>
          </div>

          {/* Plane marker position on progress bar */}
          <div
            className="absolute top-1/2 transform -translate-y-1/2 -mt-0.5 transition-all duration-700"
            style={{ left: `calc(${Math.min(95, Math.max(2, flight.progressPercent))}% - 12px)` }}
          >
            <div className="w-6 h-6 rounded-full bg-sky-400 flex items-center justify-center shadow-lg shadow-sky-400/50 border border-white animate-float-plane">
              <Plane className="w-3.5 h-3.5 text-slate-950 transform rotate-90" />
            </div>
          </div>
        </div>

        {/* Origin & Destination Comparison Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative">
          {/* Divider line for desktop */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-slate-800/80 -ml-px"></div>

          {/* START LOCATION & TIME */}
          <div className="space-y-4 bg-slate-900/40 p-4 rounded-xl border border-slate-800/60">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[11px] font-bold tracking-wider uppercase px-2 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/20">
                  DEPARTURE (START)
                </span>
                <div className="mt-2 flex items-baseline space-x-2">
                  <span className="text-3xl font-black text-white font-mono">{flight.departure.airportCode}</span>
                  <span className="text-lg font-semibold text-slate-200">{flight.departure.city}</span>
                </div>
                <div className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>{flight.departure.airportName}, {flight.departure.country}</span>
                </div>
              </div>

              {flight.departure.weather && (
                <div className="text-right text-xs bg-slate-900/80 px-2.5 py-1.5 rounded-lg border border-slate-800">
                  <div className="text-base">{flight.departure.weather.icon}</div>
                  <div className="font-semibold text-slate-300">{flight.departure.weather.temp}</div>
                  <div className="text-[10px] text-slate-400">{flight.departure.weather.condition}</div>
                </div>
              )}
            </div>

            {/* Time & Timezone Box */}
            <div className="space-y-2 pt-2 border-t border-slate-800/80">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-sky-400" /> Start Time (Local):
                </span>
                <span className="text-lg font-bold text-sky-400 font-mono">{depTime.timeFormatted}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Date:</span>
                <span className="font-medium text-slate-300">{depTime.dateFormatted}</span>
              </div>

              {/* TIMEZONE DISPLAY */}
              <div className="flex items-center justify-between text-xs bg-sky-500/5 p-2 rounded-lg border border-sky-500/20">
                <span className="text-slate-300 font-medium flex items-center gap-1">
                  <Globe className="w-3.5 h-3.5 text-sky-400" /> Time Zone:
                </span>
                <span className="font-bold text-sky-300 bg-sky-500/20 px-2 py-0.5 rounded font-mono">
                  {flight.departure.timeZone}
                </span>
              </div>
            </div>
          </div>

          {/* END LOCATION & TIME */}
          <div className="space-y-4 bg-slate-900/40 p-4 rounded-xl border border-slate-800/60">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[11px] font-bold tracking-wider uppercase px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  ARRIVAL (END)
                </span>
                <div className="mt-2 flex items-baseline space-x-2">
                  <span className="text-3xl font-black text-white font-mono">{flight.arrival.airportCode}</span>
                  <span className="text-lg font-semibold text-slate-200">{flight.arrival.city}</span>
                </div>
                <div className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>{flight.arrival.airportName}, {flight.arrival.country}</span>
                </div>
              </div>

              {flight.arrival.weather && (
                <div className="text-right text-xs bg-slate-900/80 px-2.5 py-1.5 rounded-lg border border-slate-800">
                  <div className="text-base">{flight.arrival.weather.icon}</div>
                  <div className="font-semibold text-slate-300">{flight.arrival.weather.temp}</div>
                  <div className="text-[10px] text-slate-400">{flight.arrival.weather.condition}</div>
                </div>
              )}
            </div>

            {/* Time & Timezone Box */}
            <div className="space-y-2 pt-2 border-t border-slate-800/80">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-indigo-400" /> End Time (Local):
                </span>
                <span className="text-lg font-bold text-indigo-400 font-mono">{arrTime.timeFormatted}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Date:</span>
                <span className="font-medium text-slate-300">{arrTime.dateFormatted}</span>
              </div>

              {/* TIMEZONE DISPLAY */}
              <div className="flex items-center justify-between text-xs bg-indigo-500/5 p-2 rounded-lg border border-indigo-500/20">
                <span className="text-slate-300 font-medium flex items-center gap-1">
                  <Globe className="w-3.5 h-3.5 text-indigo-400" /> Time Zone:
                </span>
                <span className="font-bold text-indigo-300 bg-indigo-500/20 px-2 py-0.5 rounded font-mono">
                  {flight.arrival.timeZone}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Toggle Expandable Details */}
        <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
          <div className="text-xs text-slate-400 flex items-center gap-2">
            <span>Terminal: <strong className="text-slate-200">{flight.departure.terminal}</strong> (Gate {flight.departure.gate})</span>
            <span>→</span>
            <span>Terminal: <strong className="text-slate-200">{flight.arrival.terminal}</strong> (Gate {flight.arrival.gate})</span>
          </div>

          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-1.5 text-xs text-sky-400 hover:text-sky-300 font-medium transition-colors"
          >
            <span>{isExpanded ? 'Hide Flight Details' : 'View Full Details'}</span>
            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>

        {/* Expandable Flight Telemetry Section */}
        {isExpanded && (
          <div className="mt-4 pt-4 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs bg-slate-950/60 p-4 rounded-xl border border-slate-800">
            <div className="space-y-1">
              <span className="text-slate-400 flex items-center gap-1">
                <Compass className="w-3.5 h-3.5 text-sky-400" /> Altitude
              </span>
              <p className="font-mono text-sm font-bold text-white">{flight.altitude || '36,000 ft'}</p>
            </div>

            <div className="space-y-1">
              <span className="text-slate-400 flex items-center gap-1">
                <Wind className="w-3.5 h-3.5 text-sky-400" /> Ground Speed
              </span>
              <p className="font-mono text-sm font-bold text-white">{flight.speed || '540 mph'}</p>
            </div>

            <div className="space-y-1">
              <span className="text-slate-400">Departure Gate</span>
              <p className="font-semibold text-slate-200">{flight.departure.gate} ({flight.departure.terminal})</p>
            </div>

            <div className="space-y-1">
              <span className="text-slate-400">Arrival Gate</span>
              <p className="font-semibold text-slate-200">{flight.arrival.gate} ({flight.arrival.terminal})</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
