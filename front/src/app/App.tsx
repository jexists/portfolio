import { useEffect } from 'react';
import { RouterProvider } from 'react-router';
import { statsService } from '@/features/admin';
import { posthogLog } from '@/lib/posthogLog';
import { applyTokens } from '@/styles/applyTokens';
import { AppProviders } from './providers';
import { router } from './router';

applyTokens();

export default function App() {
  useEffect(() => {
    void statsService
      .recordVisit()
      .then(() => {
        posthogLog.info('portfolio visit recorded', { outcome: 'success' });
      })
      .catch(() => {
        posthogLog.warn('portfolio visit recording failed', { outcome: 'failure' });
      });
  }, []);

  return (
    <AppProviders>
      <RouterProvider router={router} />
    </AppProviders>
  );
}
