import { availabilityLabel, formatPrice, type Listing } from '@/lib/format';

export function ListingCard({ listing }: { listing: Listing }) {
  return (
    <li data-testid="listing-card" data-in-stock={listing.inStock}>
      <h2>{listing.name}</h2>
      <p>{listing.species}</p>
      <span data-testid="price">{formatPrice(listing.priceCts)}</span>
      <span data-testid="availability">{availabilityLabel(listing)}</span>
    </li>
  );
}
