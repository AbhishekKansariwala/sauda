import type { Context, OutLine } from './context.js';
import type { CallExpr } from './syntax.js';
/** The declaration line, with every option it can carry. */
export declare function declarationLine(ctx: Context, call: CallExpr, path: string): string;
export declare function entryLines(ctx: Context, call: CallExpr, path: string, depth: number): OutLine[];
export declare function closeLines(ctx: Context, call: CallExpr, path: string, depth: number): OutLine[];
export declare function exitLines(ctx: Context, call: CallExpr, path: string, depth: number): OutLine[];
