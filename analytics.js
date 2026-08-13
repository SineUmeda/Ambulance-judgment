import { inject } from '@vercel/analytics';

// Inject Vercel Web Analytics
inject({
  mode: 'auto', // automatically detect environment (production/development)
  debug: false // set to true to see debug logs in development
});
