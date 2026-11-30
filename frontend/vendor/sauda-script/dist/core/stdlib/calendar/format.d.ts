/**
 * `date.format(t, pattern, zone)`: the closed placeholder set of `stdlib.md`
 * section 12.3 and nothing else.
 *
 * The set is small and closed on purpose, so that two engines cannot differ
 * about what a pattern means. Every character that is not one of the eight
 * placeholders is copied through exactly as written, including a letter that
 * looks like part of one: the scan below takes the longest placeholder that
 * starts at each position and moves past it, so `MMM` is the month name and the
 * `MM` inside it is never read a second time.
 *
 * Month and weekday abbreviations are English and invariant, for the same
 * determinism reason `str.upper` is: a name that followed the reader's locale
 * would make one chart's label depend on who opened it.
 */
import type { Civil } from './civil.js';
/** A pattern rendered against one civil reading, or nothing when there is none. */
export declare function renderPattern(pattern: string | null, fields: Civil | null): string | null;
