import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { ListingCard } from '@/components/ListingCard';

describe('ListingCard', () => {
  it('renders the name, formatted price and availability', () => {
    render(
      <ListingCard
        listing={{ id: 1, name: 'Monstera', species: 'monstera', priceCts: 4500, inStock: true }}
      />,
    );

    expect(screen.getByRole('heading', { name: 'Monstera' })).toBeInTheDocument();
    expect(screen.getByTestId('price')).toHaveTextContent('$45.00');
    expect(screen.getByTestId('availability')).toHaveTextContent('In stock');
    expect(screen.getByTestId('listing-card')).toHaveAttribute('data-in-stock', 'true');
  });

  it('marks sold-out listings', () => {
    render(
      <ListingCard
        listing={{ id: 2, name: 'Snake Plant', species: 'sans', priceCts: 2400, inStock: false }}
      />,
    );

    expect(screen.getByTestId('availability')).toHaveTextContent('Sold out');
  });
});
