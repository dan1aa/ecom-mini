import { NextResponse } from 'next/server';
import { getServerToken } from '@/lib/http/session';

const API_URL = process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL;

export async function GET() {
  const token = await getServerToken();
  if (!token) {
    return NextResponse.json({ user: null }, { status: 401 });
  }

  const res = await fetch(`${API_URL}/auth/me`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: 'no-store',
  });

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    return NextResponse.json({ user: null }, { status: res.status });
  }

  return NextResponse.json({ user: data.user ?? data });
}
