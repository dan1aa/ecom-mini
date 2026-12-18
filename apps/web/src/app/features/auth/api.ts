// features/auth/api.ts
import type { LoginDto, RegisterDto } from '@ecom/shared';
import { httpJson } from '@/lib/http/client';

export function loginRequest(dto: LoginDto) {
  return httpJson<{ user: LoginDto }>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify(dto),
  });
}

export function registerRequest(dto: RegisterDto) {
  return httpJson<{ user: RegisterDto }>('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify(dto),
  });
}

// todo
export function getMeRequest() {
  return httpJson < { user: RegisterDto | LoginDto | null }>('/api/auth/me', {
    cache: 'no-store',
  });
}

// todo
export function logoutRequest() {
  return httpJson<{ ok: boolean }>('/api/auth/logout', {
    method: 'POST',
  });
}
