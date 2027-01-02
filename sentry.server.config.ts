import * as Sentry from "@sentry/nextjs";

// Without a DSN (see .env.example) Sentry stays off and sends nothing.
Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  environment: process.env.NODE_ENV,

  // Every trace locally, 1 in 10 in production.
  tracesSampleRate: process.env.NODE_ENV === "development" ? 1.0 : 0.1,

  // Warnings and errors only: in development, console.info prints whole inquiries.
  integrations: [Sentry.consoleLoggingIntegration({ levels: ["warn", "error"] })],

  // The contact form handles names, emails, phone numbers and addresses.
  // Keep them, and visitors' IP addresses, out of Sentry.
  dataCollection: {
    userInfo: false,
    cookies: false,
    httpHeaders: { request: { allow: ["user-agent", "content-type", "accept"] }, response: false },
    httpBodies: [],
    stackFrameVariables: false,
    hostName: false,
  },
});
