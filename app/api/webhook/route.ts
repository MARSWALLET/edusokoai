import { type NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const { latitude, longitude } = await request.json();

  if (latitude === undefined || longitude === undefined) {
    return new Response('Latitude and longitude are required', { status: 400 });
  }

  const response = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m&hourly=temperature_2m&daily=sunrise,sunset&timezone=auto`,
  );

  const weatherData = await response.json();

  return NextResponse.json(weatherData);
}
