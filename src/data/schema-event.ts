/**
 * Shared Schema.org fields for Dubliners screening / watch-at-pub SportsEvents.
 * Google Search Console requires `organizer` (Organization) on Event structured data.
 */
export const DUBLINERS_ORGANIZER_URL = 'https://dublinersmadrid.es/';

export function dublinersOrganizer(): {
  '@type': 'Organization';
  name: string;
  url: string;
} {
  return {
    '@type': 'Organization',
    name: 'Dubliners',
    url: DUBLINERS_ORGANIZER_URL,
  };
}

/** Pub venue for on-site screenings at Espoz y Mina 7. */
export function dublinersPubLocation(opts?: { hasMap?: string }): Record<string, unknown> {
  const loc: Record<string, unknown> = {
    '@type': 'BarOrPub',
    name: 'Dubliners Irish Pub',
    alternateName: 'Dubliners Madrid',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Calle de Espoz y Mina 7',
      addressLocality: 'Madrid',
      addressRegion: 'Community of Madrid',
      postalCode: '28012',
      addressCountry: 'ES',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 40.4158342,
      longitude: -3.7022626,
    },
  };
  if (opts?.hasMap) loc.hasMap = opts.hasMap;
  return loc;
}