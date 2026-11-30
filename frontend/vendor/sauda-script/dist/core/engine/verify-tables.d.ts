/**
 * Check 1 of `compiled-program.md` 3.5 over the program's own tables, and check
 * 10's key half.
 *
 * `verify-shape.ts` answers "is this field a number"; this walks the whole
 * program asking it, table by table, and checks every index into a table is in
 * range: constant pool, slots, cells, states, registers, channels, library
 * functions, call sites, loops and functions. The tables a machine indexes and
 * the `requests` table are in `verify-requests.ts`, because a read's body holds
 * the same tables counted from zero and one walk has to serve both. Separate
 * from `verify.ts` because
 * it is one long traversal with no decisions in it, and because the decisions
 * there, which version, which capability, which budget, are what a reader comes
 * looking for.
 */
import type { ShapeCheck } from './verify-shape.js';
/** Check 1 over every table the machine indexes, and every declaration field. */
export declare function checkTables(shape: ShapeCheck, raw: Readonly<Record<string, unknown>>): boolean;
