export type FlightStatus = 'On Time' | 'In Air' | 'Scheduled' | 'Delayed' | 'Landed' | 'Cancelled';

export interface LocationDetails {
  airportCode: string;
  airportName: string;
  city: string;
  country: string;
  countryCode: string;
  time: string; // ISO String
  timeZone: string; // Display string, e.g. "EDT (UTC-4)"
  timeZoneId: string; // IANA name, e.g. "America/New_York"
  terminal: string;
  gate: string;
  weather?: {
    temp: string;
    condition: string;
    icon: string;
  };
}

export interface Flight {
  id: string;
  flightNumber: string;
  airline: string;
  airlineCode: string;
  airlineColor: string; // HEX or Tailwind color for branding badge
  aircraft: string;
  status: FlightStatus;
  departure: LocationDetails;
  arrival: LocationDetails;
  duration: string;
  distance: string;
  progressPercent: number; // 0 to 100
  altitude?: string;
  speed?: string;
  updatedAt: string;
}

export interface FlightSearchResponse {
  query: string;
  totalResults: number;
  flights: Flight[];
}
