import { describe, expect, it } from 'vitest';

import { availabilityLabel, formatPrice, sortByPrice, type Listing } from '@/lib/format';

const listing = (id: number, priceCts: number): Listing => ({
  id,
  name: `plant-${id}`,
  species: 'test',
  priceCts,
  inStock: true,
});

describe('formatPrice', () => {
  it('renders integer cents as currency', () => {
    expect(formatPrice(4500)).toBe('$45.00');
    expect(formatPrice(0)).toBe('$0.00');
  });

  it('degrades gracefully for values that are not numbers', () => {
    expect(formatPrice(Number.NaN)).toBe('—');
    expect(formatPrice(Number.POSITIVE_INFINITY)).toBe('—');
  });
});

describe('availabilityLabel', () => {
  it('distinguishes in stock from sold out', () => {
    expect(availabilityLabel({ inStock: true })).toBe('In stock');
    expect(availabilityLabel({ inStock: false })).toBe('Sold out');
  });
});

describe('sortByPrice', () => {
  const input = [listing(1, 300), listing(2, 100), listing(3, 200)];

  it('sorts ascending by default', () => {
    expect(sortByPrice(input).map((l) => l.priceCts)).toEqual([100, 200, 300]);
  });

  it('sorts descending on request', () => {
    expect(sortByPrice(input, 'desc').map((l) => l.priceCts)).toEqual([300, 200, 100]);
  });

  it('does not mutate its input', () => {
    sortByPrice(input);
    expect(input.map((l) => l.priceCts)).toEqual([300, 100, 200]);
  });
});
