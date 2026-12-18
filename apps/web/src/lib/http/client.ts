// lib/http/client.ts
export async function httpJson<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...init?.headers,
    },
  });

  const payload = await res.json().catch(() => null);

  if (!res.ok) {
    const message = Array.isArray(payload?.message)
      ? payload.message.join(', ')
      : payload?.message ?? `Request failed (${res.status})`;
    throw new Error(message);
  }

  return payload as T;
}
