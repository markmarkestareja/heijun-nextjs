import * as Sentry from "@sentry/nextjs";

// Without a DSN (see .env.example) Sentry stays off and sends nothing.
Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  environment: process.env.NODE_ENV,

  // Every trace locally, 1 in 10 in production.
  tracesSampleRate: process.env.NODE_ENV === "development" ? 1.0 : 0.1,

  // Record a replay only when an error happens. Text, form fields and media are hidden.
  integrations: [
    Sentry.replayIntegration({ maskAllText: true, maskAllInputs: true, blockAllMedia: true }),
    Sentry.consoleLoggingIntegration({ levels: ["warn", "error"] }),
  ],
  replaysSessionSampleRate: 0,
  replaysOnErrorSampleRate: 1.0,

  // Keep visitors' personal details out of Sentry (see sentry.server.config.ts).
  dataCollection: {
    userInfo: false,
    cookies: false,
    httpBodies: [],
  },
});

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
