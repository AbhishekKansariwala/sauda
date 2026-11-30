import type { Emitter } from './context.js';
import type { Limits, Meta } from './program.js';
export declare function buildMeta(e: Emitter): Meta;
/**
 * `limits()`, whose values are literal numbers rather than compile-time
 * constants.
 *
 * The host is asked whether it will run them before the program is loaded, and
 * an `input()` is not resolved that early (`language.md` 10.7). A host that
 * will not spend what a program asks for refuses at load with OS5003 and must
 * not silently cap it.
 */
export declare function buildLimits(e: Emitter): Limits;
