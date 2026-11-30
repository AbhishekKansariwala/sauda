import type { Value } from '../values/index.js';
import type { CallContext, ManifestEntry } from './binding.js';
/** A value as `text(x)` spells it. */
export declare function spell(ctx: CallContext, value: Value): string;
export declare const TEXT_ENTRIES: readonly ManifestEntry[];
