import { headers } from "next/headers";

/**
 * Resolve the public origin for canonical metadata and search crawler files.
 * Set NEXT_PUBLIC_SITE_URL in production to keep aliases and preview hosts from
 * becoming canonical URLs. The request host is a useful fallback for local and
 * unconfigured deployments.
 */
export async function getSiteOrigin(): Promise<URL> {
  const configuredOrigin = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configuredOrigin) return new URL(configuredOrigin);

  const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (productionHost) return new URL(`https://${productionHost}`);

  const requestHeaders = await headers();
  const host = requestHeaders.get("host");
  if (!host) {
    throw new Error("Não foi possível determinar o domínio público do site.");
  }

  const forwardedProtocol = requestHeaders.get("x-forwarded-proto")?.split(",")[0]?.trim();
  const protocol = forwardedProtocol || (host.startsWith("localhost") ? "http" : "https");
  return new URL(`${protocol}://${host}`);
}
