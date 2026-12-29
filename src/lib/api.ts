import { handleStaticApiRequest, exportBookingsCsvStatic } from './staticAdapter';

const TOKEN_KEY = 'mehfil_auth_token';

export function isStaticDemoMode(): boolean {
  if (typeof window !== 'undefined' && window.location.hostname.endsWith('.github.io')) {
    return true;
  }
  try {
    return Boolean((import.meta as any).env?.VITE_STATIC_DEMO === 'true');
  } catch {
    return false;
  }
}

export async function downloadBookingsCsv() {
  if (isStaticDemoMode()) {
    await exportBookingsCsvStatic();
    return;
  }
  window.location.href = '/api/admin/export/bookings.csv';
}

export function getToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setToken(token: string | null) {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {
    // ignore storage quota errors
  }
}

export async function apiRequest<T = any>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getToken();
  const method = (options.method || 'GET').toUpperCase();
  const parsedBody =
    typeof options.body === 'string' && options.body
      ? JSON.parse(options.body)
      : options.body;

  if (isStaticDemoMode()) {
    return handleStaticApiRequest<T>(path, method, parsedBody, token);
  }

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) || {}),
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  let res: Response;
  try {
    res = await fetch(path, { ...options, headers });
  } catch {
    return handleStaticApiRequest<T>(path, method, parsedBody, token);
  }
  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('application/json') && (res.status === 404 || res.status === 405)) {
    return handleStaticApiRequest<T>(path, method, parsedBody, token);
  }
  const data = contentType.includes('application/json') ? await res.json() : await res.text();
  if (!res.ok) {
    const err: any = new Error(typeof data === 'object' && data?.error ? data.error : `Request failed (${res.status})`);
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data as T;
}

export const api = {
  get: <T = any>(path: string) => apiRequest<T>(path, { method: 'GET' }),
  post: <T = any>(path: string, body?: any, headers?: Record<string, string>) =>
    apiRequest<T>(path, {
      method: 'POST',
      body: JSON.stringify(body ?? {}),
      headers,
    }),
};
