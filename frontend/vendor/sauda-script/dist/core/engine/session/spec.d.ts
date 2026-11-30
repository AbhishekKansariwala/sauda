/**
 * `session.isIn(spec, zone)`: the session range spec of `stdlib.md` 12.5.
 *
 * The spec is a string a script writes: `"0915-1530"`, with an optional day
 * list after a colon, `"0915-1530:12345"`. Days number Monday as 1 through
 * Sunday as 7, matching `date.dayOfWeek`. This file is the spelling and nothing
 * else: what the hours then mean is `hours.ts`, which the instrument's own
 * session reads through as well, so a script's range and an instrument's
 * session cannot come to differ about midnight or about a day list.
 *
 * A malformed spec is OS3008 at compile time when it is a literal. A computed
 * one that is malformed is absence here rather than a refusal: the alternative
 * would stop a chart on a string the script built on one bar out of forty
 * thousand, and absence is a value a script can test.
 */
import type { Civil } from '../../stdlib/index.js';
/** Whether a bar's wall clock reading falls inside the hours a spec names. */
export declare function sessionHolds(spec: string | null, at: Civil | null): boolean | null;
