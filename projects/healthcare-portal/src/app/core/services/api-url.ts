declare global {
  interface Window {
    __HEALTHCARE_API_BASE_URL__?: string | null;
  }
}

export function resolveHealthcareApiUrl(localUrl: string): string {
  if (typeof window === 'undefined' || window.__HEALTHCARE_API_BASE_URL__ == null) {
    return localUrl;
  }

  const endpoint = new URL(localUrl, window.location.origin);
  const baseUrl = window.__HEALTHCARE_API_BASE_URL__.replace(/\/+$/, '');
  return `${baseUrl}${endpoint.pathname}${endpoint.search}${endpoint.hash}`;
}
