import * as Sentry from "@sentry/nextjs";

export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    await import("./sentry.server.config");
  }
}

// Reports errors from Server Components, route handlers, server actions and the proxy.
export const onRequestError = Sentry.captureRequestError;
