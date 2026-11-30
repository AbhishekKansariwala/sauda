import type { MaType, Weighted } from '../../stdlib/index.js';
import type { CallContext, ManifestEntry } from './binding.js';
import type { Value } from '../values/index.js';
/** The named average, or absence for a string that is not one of the six. */
export declare function typeAt(args: readonly Value[], index: number): MaType | null;
/** A source paired with the bar's volume, which is what the weighted forms take. */
export declare function weighted(ctx: CallContext, src: number | null): Weighted;
export declare const AVERAGE_ENTRIES: readonly ManifestEntry[];
