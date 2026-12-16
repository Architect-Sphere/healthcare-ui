import { afterEach, describe, expect, it } from 'vitest';
import { resolveHealthcareApiUrl } from './api-url';

describe('resolveHealthcareApiUrl', () => {
  afterEach(() => {
    delete window.__HEALTHCARE_API_BASE_URL__;
  });

  it('preserves the configured localhost URL when no runtime base is set', () => {
    const localUrl = 'http://localhost:5000/api/drugs';

    expect(resolveHealthcareApiUrl(localUrl)).toBe(localUrl);
  });

  it('uses same-origin routes when the runtime base is empty', () => {
    window.__HEALTHCARE_API_BASE_URL__ = '';

    expect(
      resolveHealthcareApiUrl('http://localhost:5000/api/drugs?active=true')
    ).toBe('/api/drugs?active=true');
  });

  it('supports an explicit runtime API base URL', () => {
    window.__HEALTHCARE_API_BASE_URL__ = 'https://api.example.test/gateway/';

    expect(resolveHealthcareApiUrl('http://localhost:5000/api/drugs')).toBe(
      'https://api.example.test/gateway/api/drugs'
    );
  });
});
