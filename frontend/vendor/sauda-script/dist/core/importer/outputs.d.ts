import type { Context, OutLine } from './context.js';
import type { CallExpr } from './syntax.js';
import type { Out } from './values.js';
/**
 * `input.int(14, "Length", minval = 1)` and its siblings, as one `input()`.
 *
 * `assigned` is whether the input is the whole value of a declaration, where
 * SaudaScript takes the name as the title and a title may be left out.
 */
export declare function translateInput(ctx: Context, call: CallExpr, path: string, assigned: boolean): Out;
export declare function plotCall(ctx: Context, call: CallExpr, path: string): Out;
export declare function levelCall(ctx: Context, call: CallExpr, path: string): Out;
/** `fill` between two named plots; a level or an expression in either place is refused. */
export declare function fillLine(ctx: Context, call: CallExpr, path: string, depth: number): OutLine[];
/** `bgcolor` and `barcolor`, which paint one bar and take a colour. */
export declare function paintLine(ctx: Context, call: CallExpr, path: string, target: string, depth: number): OutLine[];
/** `plotshape(cond, ...)`, which draws on the bars its series holds: a marker behind an if. */
export declare function shapeLines(ctx: Context, call: CallExpr, path: string, depth: number): OutLine[];
