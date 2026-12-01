export function findMaximumValueIndices(
  values: readonly (number | undefined)[],
): Set<number> {
  const definedValues = values.filter(
    (value): value is number => value !== undefined,
  );

  if (definedValues.length === 0) {
    return new Set();
  }

  const maximumValue = Math.max(...definedValues);

  return new Set(
    values.flatMap((value, index) =>
      value !== undefined && value === maximumValue ? [index] : [],
    ),
  );
}
