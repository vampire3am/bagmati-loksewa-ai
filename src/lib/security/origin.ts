/**
 * Server-only guard & Same-Origin CSRF / Anti-Abuse Request Validator
 */
export function assertServerOnly(moduleName: string): void {
  if (typeof window !== "undefined") {
    throw new Error(`Security violation: ${moduleName} must only run on the server.`);
  }
}

export function isTrustedOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  // Non-browser / server-to-server requests without Origin header are handled by auth/rate-limit
  if (!origin) return true;
  if (!host) return false;

  try {
    const parsedOrigin = new URL(origin);
    if (parsedOrigin.host === host) return true;
    const configuredUrl = process.env.NEXT_PUBLIC_APP_URL;
    if (configuredUrl) {
      const parsedConfigured = new URL(configuredUrl);
      if (parsedOrigin.host === parsedConfigured.host) return true;
    }
    if (
      parsedOrigin.hostname === "localhost" ||
      parsedOrigin.hostname === "127.0.0.1" ||
      parsedOrigin.hostname.endsWith(".vercel.app")
    ) {
      return true;
    }
    return false;
  } catch {
    return false;
  }
}
