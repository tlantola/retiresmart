import { describe, expect, it } from 'vitest';

import { findMaximumValueIndices } from './findMaximumValueIndices';

describe('findMaximumValueIndices', () => {
  it('returns every index tied for the maximum and skips undefined values', () => {
    expect(findMaximumValueIndices([10, undefined, 20, 20, 5])).toEqual(
      new Set([2, 3]),
    );
  });

  it('returns no indices when the row has no defined values', () => {
    expect(findMaximumValueIndices([])).toEqual(new Set());
    expect(findMaximumValueIndices([undefined, undefined])).toEqual(new Set());
  });
});
