export type TrigonometricKind = 'sin' | 'cos' | 'tan' | 'asin' | 'acos' | 'atan' | 'atan2';
/** The ordinary argument order is preserved, including atan2(y,x). */
export declare function trigonometric(kind: TrigonometricKind, first: number, second?: number, start?: number): number | null;
