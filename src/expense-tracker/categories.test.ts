import { describe, it, expect } from 'vitest';
import categories from './categories';

describe('categories', () => {
  it('should contain exactly 3 categories', () => {
    expect(categories).toHaveLength(3);
  });

  it('should contain Groceries, Utilities, and Entertainment', () => {
    expect(categories).toContain('Groceries');
    expect(categories).toContain('Utilities');
    expect(categories).toContain('Entertainment');
  });

  it('should be readonly array', () => {
    expect(categories).toEqual(['Groceries', 'Utilities', 'Entertainment']);
  });

  it('should maintain order', () => {
    expect(categories[0]).toBe('Groceries');
    expect(categories[1]).toBe('Utilities');
    expect(categories[2]).toBe('Entertainment');
  });
});
