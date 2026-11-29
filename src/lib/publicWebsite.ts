/** Only the institutional root changes. Existing operational deep links keep the app. */
export function isPublicWebsite(hostname: string, pathname: string) {
  return ['sentinelconsig.com.br', 'www.sentinelconsig.com.br'].includes(hostname.toLowerCase()) && pathname === '/';
}
