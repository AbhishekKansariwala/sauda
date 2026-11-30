/**
 * What has to happen at a call site before a signature can be matched: check
 * the arguments, work out which callee the name means, and apply the rules that
 * belong to one particular call rather than to calls in general.
 *
 * Three calls have rules of their own and they are all here. `input` decides
 * its own type from its default and builds a row of the settings dialog. The
 * two `req` reads compile their expression against another set of bars, which
 * changes what may be written inside them and is the only place a script can
 * repaint. A user function is matched against its declaration rather than
 * against a library signature.
 *
 * This file and `expressions.ts` call each other, because a call holds
 * expressions and an expression may be a call. That is the shape of the
 * grammar rather than a tangle: the two are one pass split at the line where
 * one of them stops being about operators.
 */
import type { Call } from '../ast/index.js';
import type { Checker, Placement } from './checker.js';
import type { Type } from './types.js';
export declare function resolveCall(checker: Checker, call: Call, placement: Placement): Type;
