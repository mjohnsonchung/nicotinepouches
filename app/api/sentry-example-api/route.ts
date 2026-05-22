import * as Sentry from '@sentry/nextjs';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export function GET() {
  try {
    throw new Error('Sentry example server error');
  } catch (error) {
    Sentry.captureException(error);
    return NextResponse.json({ message: 'Server error sent to Sentry — check your dashboard.' });
  }
}
