import { NextResponse } from 'next/server';
import { AUTH_COOKIE_NAME, cookieOptions } from '@/lib/http/session';

const API_URL = process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL;

export async function POST(req: Request) {
  const body = await req.json();

  const res = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    return NextResponse.json(data ?? { message: 'Error while login' }, { status: res.status });
  }

  const response = NextResponse.json({ user: data.user });

  if (data?.access_token) {
    response.cookies.set(AUTH_COOKIE_NAME, data.access_token, cookieOptions);
  }

  return response;
}
