import { render, screen } from '@testing-library/react';
import { afterEach, expect, test, vi } from 'vitest';

afterEach(() => vi.unstubAllEnvs());

test('starts with the sign-up screen when there is no authenticated session', async () => {
  vi.stubEnv('VITE_SUPABASE_URL', 'https://example.supabase.co');
  vi.stubEnv('VITE_SUPABASE_PUBLISHABLE_KEY', 'ci-placeholder');
  const { default: App } = await import('./App');
  render(<App />);
  expect(await screen.findByText('Create your account')).toBeInTheDocument();
});
