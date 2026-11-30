import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { PostHogErrorBoundary, PostHogProvider } from '@posthog/react';
import posthog from 'posthog-js';
import { posthogLog } from '@/lib/posthogLog';
import App from './App';
import '@/styles/global.scss';

const posthogToken = import.meta.env.VITE_PUBLIC_POSTHOG_PROJECT_TOKEN;
const posthogHost = import.meta.env.VITE_PUBLIC_POSTHOG_HOST;

if (posthogToken && posthogHost) {
  posthog.init(posthogToken, {
    api_host: posthogHost,
    capture_exceptions: {
      capture_console_errors: false,
      capture_unhandled_errors: true,
      capture_unhandled_rejections: true,
    },
    logs: {
      serviceName: 'portfolio-front',
      environment: import.meta.env.MODE,
    },
  });
} else if (import.meta.env.DEV) {
  const missingVariable = posthogToken
    ? 'VITE_PUBLIC_POSTHOG_HOST'
    : 'VITE_PUBLIC_POSTHOG_PROJECT_TOKEN';

  throw new Error(
    `${missingVariable} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${missingVariable} is configured`,
  );
}

/**
 * 백엔드가 준비되기 전까지 기본값은 MSW(mockup/*.json)가 /api/v1 을 응답한다.
 * 실제 API 를 쓰려면 VITE_USE_MOCK=false 와 VITE_API_BASE_URL 을 설정한다.
 */
async function enableMocking() {
  if (import.meta.env.VITE_USE_MOCK === 'false') return;
  const { installMockAdapter } = await import('@/mocks/browser');
  installMockAdapter();
}

void enableMocking().then(() => {
  posthogLog.info('portfolio application started', {
    mock_api_enabled: import.meta.env.VITE_USE_MOCK !== 'false',
  });

  createRoot(document.getElementById('root') as HTMLElement).render(
    <StrictMode>
      <PostHogProvider client={posthog}>
        <PostHogErrorBoundary>
          <App />
        </PostHogErrorBoundary>
      </PostHogProvider>
    </StrictMode>,
  );
});
