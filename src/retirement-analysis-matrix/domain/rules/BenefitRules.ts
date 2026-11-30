export const MINIMUM_BENEFIT_AMOUNT = 1;
export const MAX_REASONABLE_BENEFIT_AMOUNT = 10000;
export const DEFAULT_ANALYSIS_END_AGE = 90;
export const CLAIMING_AGES = [62, 63, 64, 65, 66, 67, 68, 69, 70];
export const MINIMUM_CLAIMING_AGE = CLAIMING_AGES[0];
export const MAXIMUM_CLAIMING_AGE = CLAIMING_AGES[CLAIMING_AGES.length - 1];

export function isProjectionEndAgeValid(projectionEndAge: number): boolean {
  return projectionEndAge >= MINIMUM_CLAIMING_AGE;
}

export function isBenefitAmountValid(monthlyBenefitAmount: number): boolean {
  return (
    monthlyBenefitAmount >= MINIMUM_BENEFIT_AMOUNT &&
    monthlyBenefitAmount <= MAX_REASONABLE_BENEFIT_AMOUNT
  );
}
