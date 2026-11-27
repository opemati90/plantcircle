import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react-native';
import { ProviderButtons } from './ProviderButtons';

jest.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));
jest.mock('../../lib/backend/BackendProvider', () => ({
  useBackend: () => ({ signInWithOAuth: jest.fn() }),
}));

// The unit tests run without EXPO_PUBLIC_OAUTH, as release builds do until the providers exist.
describe('ProviderButtons before Apple and Google sign-in are switched on', () => {
  it('shows both buttons disabled with a coming-soon note', async () => {
    await render(
      <QueryClientProvider client={new QueryClient()}>
        <ProviderButtons onSignedIn={jest.fn()} />
      </QueryClientProvider>,
    );
    expect(screen.getByRole('button', { name: 'auth.apple' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'auth.google' })).toBeDisabled();
    expect(screen.getByText('auth.oauthSoon')).toBeOnTheScreen();
  });
});
