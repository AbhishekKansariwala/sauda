interface Kernel {
    readonly weights: readonly number[];
    readonly norm: number;
}
/** Internal cache with independently bounded entry and coefficient counts. */
export declare class GaussianCache {
    private readonly entries;
    private count;
    get size(): number;
    get coefficients(): number;
    get(length: number, offset: number, sigma: number): Kernel | null;
}
export declare function gaussianWeights(length: number, offset: number, sigma: number): Kernel | null;
export {};
