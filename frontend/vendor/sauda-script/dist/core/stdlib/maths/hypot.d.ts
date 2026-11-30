/** A power-of-two upper bound makes integer Newton steps decrease to the floor. */
export declare function integerSqrt(value: bigint): bigint;
/**
 * Keep the squared sum exact, then compare against a squared rounding midpoint.
 * Binary64 input widths bound every temporary integer to fewer than 4,200 bits.
 */
export declare function hypotenuse(x: number, y: number): number | null;
