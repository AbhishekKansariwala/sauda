/** Exact integer enclosures for section 20.10.2. No host elementary calls. */
export type ElementaryKind = 'exp' | 'log' | 'log10' | 'log2';
export type Interval = readonly [bigint, bigint];
export declare const bitLength: (x: bigint) => number;
export declare const floor: (n: bigint, d: bigint) => bigint;
export declare const ceil: (n: bigint, d: bigint) => bigint;
export declare function parts(x: number): readonly [bigint, number];
/** Round an exact dyadic endpoint directly, with the subnormal spacing floor. */
export declare function rounded(numerator: bigint, exponent: number): number | null;
export declare function logarithm(x: number, precision: number): Interval;
/** Enclose exp(integer / 2**precision) without a binary64 intermediate. */
export declare function exponentialEndpoint(integer: bigint, precision: number): readonly [number | null, number | null] | undefined;
/** Internal kernel. The optional starting precision permits refinement tests. */
export declare function transcendental(kind: ElementaryKind, x: number, initialPrecision?: number): number | null;
