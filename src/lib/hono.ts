import { hc } from 'hono/client';

import type { AppType } from '@/app/api/[[...route]]/route';

const baseUrl =
  typeof window !== 'undefined'
    ? window.location.origin
    : (process.env.NEXT_PUBLIC_APP_BASE_URL ?? '');

export const client = hc<AppType>(baseUrl);
