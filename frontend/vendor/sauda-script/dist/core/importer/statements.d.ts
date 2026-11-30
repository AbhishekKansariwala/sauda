import type { Context, OutLine } from './context.js';
import type { Stmt } from './syntax.js';
export declare function translateStatement(ctx: Context, stmt: Stmt, depth: number): OutLine[];
