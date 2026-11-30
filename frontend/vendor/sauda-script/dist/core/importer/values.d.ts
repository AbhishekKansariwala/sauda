import type { Context } from './context.js';
import type { Expr } from './syntax.js';
export declare const PREC: {
    readonly ternary: 1;
    readonly or: 2;
    readonly and: 3;
    readonly equality: 4;
    readonly comparison: 5;
    readonly additive: 6;
    readonly multiplicative: 7;
    readonly unary: 8;
    readonly atom: 9;
};
export interface Out {
    readonly text: string;
    readonly prec: number;
}
export declare const atom: (text: string) => Out;
/** Stands in for a translation that was refused; the statement is not written. */
export declare const NOTHING: Out;
export declare function wrap(out: Out, min: number): string;
/** The words OS9002 names a strict operand the importer cannot move with. */
export declare const STRICT = "a version 5 and or or whose second operand holds state, in a condition that runs only on some passes";
/** A number as SaudaScript writes one: no trailing point, a lower case exponent. */
export declare function numberText(text: string): string;
export declare function translate(ctx: Context, expr: Expr): Out;
