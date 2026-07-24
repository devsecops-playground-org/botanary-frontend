import { afterEach, describe, expect, it, vi } from 'vitest';

import { apiBaseUrl, isProduction } from '@/lib/config';

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('apiBaseUrl', () => {
  it('falls back to localhost when unset', () => {
    vi.stubEnv('VITE_API_URL', '');
    expect(apiBaseUrl()).toBe('http://localhost:8080');
  });

  it('strips trailing slashes', () => {
    vi.stubEnv('VITE_API_URL', 'https://api.botanary.dev//');
    expect(apiBaseUrl()).toBe('https://api.botanary.dev');
  });
});

describe('isProduction', () => {
  it('is true only in production', () => {
    vi.stubEnv('VITE_APP_ENV', 'production');
    expect(isProduction()).toBe(true);

    vi.stubEnv('VITE_APP_ENV', 'staging');
    expect(isProduction()).toBe(false);
  });
});
