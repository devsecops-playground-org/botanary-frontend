import { ListingCard } from '@/components/ListingCard';
import { apiBaseUrl } from '@/lib/config';

const SAMPLE = [
  { id: 1, name: 'Monstera Deliciosa', species: 'monstera', priceCts: 4500, inStock: true },
  { id: 2, name: 'Snake Plant', species: 'sansevieria', priceCts: 2400, inStock: false },
];

export function App() {
  return (
    <main>
      <h1>Botanary</h1>
      <ul>
        {SAMPLE.map((listing) => (
          <ListingCard key={listing.id} listing={listing} />
        ))}
      </ul>
      <footer>API: {apiBaseUrl()}</footer>
    </main>
  );
}
