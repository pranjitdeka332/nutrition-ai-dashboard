/**
 * Resolves the public site URL for auth redirects.
 * Priority: NEXT_PUBLIC_SITE_URL → Vercel deployment URL → localhost.
 */
export function getSiteUrl(): string {
  let url =
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.NEXT_PUBLIC_VERCEL_URL
      ? `https://${process.env.NEXT_PUBLIC_VERCEL_URL}`
      : process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : "http://localhost:3000");

  if (!url.startsWith("http")) {
    url = `https://${url}`;
  }

  return url.endsWith("/") ? url : `${url}/`;
}

export function getAuthCallbackUrl(): string {
  return `${getSiteUrl()}auth/callback`;
}

/** Origin for redirects in route handlers (respects Vercel proxy headers). */
export function getRequestOrigin(request: Request): string {
  const forwardedHost = request.headers.get("x-forwarded-host");
  const forwardedProto = request.headers.get("x-forwarded-proto");

  if (forwardedHost) {
    const protocol = forwardedProto ?? "https";
    return `${protocol}://${forwardedHost}`;
  }

  if (process.env.NODE_ENV === "development") {
    return new URL(request.url).origin;
  }

  return getSiteUrl().replace(/\/$/, "");
}

export function buildRedirectUrl(request: Request, path: string): URL {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return new URL(normalizedPath, getRequestOrigin(request));
}
