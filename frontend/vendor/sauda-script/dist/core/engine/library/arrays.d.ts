import type { Value } from '../values/index.js';
import type { CallContext, ManifestEntry } from './binding.js';
export declare const ARRAY_ENTRIES: readonly ManifestEntry[];
/**
 * Emptying an array, which shares its name and its arity with emptying a grid.
 *
 * `stdlib.md` 14.3 gives `clear` two signatures, and both take one argument, so
 * the compiled program's `lib.functions` carries one entry for the pair and the
 * engine is the place that tells them apart. It does it by asking the heap what
 * the handle points at, which is the only run-time dispatch in the whole
 * library and is here because the format leaves it nowhere else to be.
 */
export declare function clearArray(ctx: CallContext, args: readonly Value[]): boolean;
