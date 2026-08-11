import { NextRequest, NextResponse } from 'next/server';
import { MOCK_FLIGHTS } from '@/data/mockFlights';
import { FlightSearchResponse } from '@/types/flight';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const rawQuery = searchParams.get('query') || searchParams.get('flightNumber') || '';
  const query = rawQuery.trim().toLowerCase().replace(/\s+/g, '');

  // Simulate network latency
  await new Promise((resolve) => setTimeout(resolve, 250));

  if (!query) {
    const response: FlightSearchResponse = {
      query: '',
      totalResults: MOCK_FLIGHTS.length,
      flights: MOCK_FLIGHTS,
    };
    return NextResponse.json(response);
  }

  const matchingFlights = MOCK_FLIGHTS.filter((flight) => {
    const fnNoSpaces = flight.flightNumber.toLowerCase().replace(/\s+/g, '');
    const airlineName = flight.airline.toLowerCase();
    const airlineCode = flight.airlineCode.toLowerCase();
    const depIata = flight.departure.airportCode.toLowerCase();
    const depCity = flight.departure.city.toLowerCase();
    const arrIata = flight.arrival.airportCode.toLowerCase();
    const arrCity = flight.arrival.city.toLowerCase();

    return (
      fnNoSpaces.includes(query) ||
      airlineName.includes(query) ||
      airlineCode === query ||
      depIata.includes(query) ||
      depCity.includes(query) ||
      arrIata.includes(query) ||
      arrCity.includes(query)
    );
  });

  const response: FlightSearchResponse = {
    query: rawQuery,
    totalResults: matchingFlights.length,
    flights: matchingFlights,
  };

  return NextResponse.json(response);
}
