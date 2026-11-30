import type { ManifestEntry } from './binding.js';
/**
 * The two string rules, for the operators outside this module and the tests:
 * `code-points.ts` says why neither is the host's own.
 */
export { compareStrings, isWhitespace, trimmed } from './code-points.js';
/** The entry for one name and argument count, or nothing when there is none. */
/**
 * Every name and argument count this engine holds, as `name/arity`, sorted.
 *
 * `scripts/check-manifests.mjs` compares it with the second engine's, so a call
 * one engine holds and the other does not is found by a build rather than by the
 * first case that reaches it.
 */
export declare function manifestKeys(): readonly string[];
export declare function manifestEntry(name: string, arity: number): ManifestEntry | undefined;
/** What this engine has under a name, for OS6004's message. */
export declare function manifestSays(name: string): string;
/** Every entry, for the test that compares this table with the checker's. */
export declare function manifestEntries(): readonly ManifestEntry[];
export type { BarView, CallContext, Effect, Guard, HostFacts, LibraryCall, ManifestEntry, PositionFacts, } from './binding.js';
export type { StateRecord, StateSlot } from './state.js';
export { copyState } from './state.js';
export { COLOUR_NAMES, namedColour } from './colours.js';
export { spell } from './text.js';
