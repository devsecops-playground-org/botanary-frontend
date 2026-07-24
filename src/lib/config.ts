/**
 * Client configuration.
 *
 * Vite only exposes variables prefixed with VITE_ to the bundle, so a secret
 * cannot reach the browser through this module by construction.
 */
export function apiBaseUrl(): string {
  const url = import.meta.env.VITE_API_URL;
  if (!url) {
    return 'http://localhost:8080';
  }
  return url.replace(/\/+$/, '');
}

export function isProduction(): boolean {
  return import.meta.env.VITE_APP_ENV === 'production';
}
