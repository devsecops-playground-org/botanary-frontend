export interface Listing {
  id: number;
  name: string;
  species: string;
  priceCts: number;
  inStock: boolean;
}

/** Prices are integer cents everywhere in the system; only the view formats them. */
export function formatPrice(cents: number, currency = 'USD', locale = 'en-US'): string {
  if (!Number.isFinite(cents)) {
    return '—';
  }
  return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(cents / 100);
}

export function availabilityLabel(listing: Pick<Listing, 'inStock'>): string {
  return listing.inStock ? 'In stock' : 'Sold out';
}

export function sortByPrice(listings: Listing[], direction: 'asc' | 'desc' = 'asc'): Listing[] {
  const factor = direction === 'asc' ? 1 : -1;
  return [...listings].sort((a, b) => (a.priceCts - b.priceCts) * factor);
}
