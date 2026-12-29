import { NextResponse } from 'next/server';

const API_URL = process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL;

export async function POST() {

  const res = await fetch(`${API_URL}/auth/logout`, {
    method: "POST",
    headers: {
      'Content-Type': 'application/json'
    },
  })

  const data = await res.json().catch(() => null);
  const response = NextResponse.json(data ?? { ok: res.ok }, {
    status: res.status,
  })

  for (const cookie of res.headers.getSetCookie()) {
    response.headers.append('set-cookie', cookie)
  }

  return response;
}
