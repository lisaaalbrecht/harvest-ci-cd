// Fares for Tidewater Transit, in euro cents so that sums stay exact.

export const BASE_FARE = 120;
export const PER_ZONE = 80;

/** Discount in percent per traveller. */
export const DISCOUNT = { adult: 0, child: 50, senior: 30 };

/** The fare in cents for a journey through `zones` zones (at least 1). */
export function fare(zones, traveller) {
  if (!Number.isInteger(zones) || zones < 1)
    throw new RangeError(
      `zones must be a whole number of at least 1: ${zones}`,
    );
  const full = BASE_FARE + PER_ZONE * zones;
  return Math.round((full * (100 - DISCOUNT[traveller])) / 100);
}

/** A fare written as euros for the website, such as "€ 2,80". */
export function euros(cents) {
  return `€ ${(cents / 100).toFixed(2).replace('.', ',')}`;
}
