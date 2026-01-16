// This file configures the initialization of Sentry on the server.
// The config you add here will be used whenever the server handles a request.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/

import * as Sentry from "@sentry/nextjs";
import { error } from "console";

Sentry.init({
  dsn: "https://4eb9d256eda4cde2e0632e828f8dc3e2@o4510718542872576.ingest.us.sentry.io/4510718546608128",

  // Define how likely traces are sampled. Adjust this value in production, or use tracesSampler for greater control.
  tracesSampleRate: 1,

  // Enable logs to be sent to Sentry
  enableLogs: true,

  // Enable sending user PII (Personally Identifiable Information)
  // https://docs.sentry.io/platforms/javascript/guides/nextjs/configuration/options/#sendDefaultPii
  sendDefaultPii: true,
  integrations: [Sentry.vercelAIIntegration,
  Sentry.consoleLoggingIntegration({ levels: ['log', 'warn', 'error'] })
  ]
});
