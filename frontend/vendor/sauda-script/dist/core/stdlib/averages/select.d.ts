/**
 * `ma(src, len, type)`: one call whose shape a select input can switch.
 *
 * The point of it is that a study can offer its user a choice of average
 * without the script branching six ways, and without the six branches each
 * owning their own state. One call site, one state region, one line on the
 * chart.
 *
 * The step takes a source paired with its volume because one of the types is
 * volume weighted. A caller that will never select that type passes absence for
 * the volume and loses nothing.
 *
 * **Each type keeps its own corner of the region.** The key carries the type
 * name, so a run that switched type halfway would start the new average from
 * its own warmup rather than from whatever the old one had left in the record.
 */
import type { Series, StateRecord, Tail, Value } from '../values/index.js';
import type { Weighted } from './simple.js';
/** The averages `ma` can be switched to, as `stdlib.md` section 4 lists them. */
export type MaType = 'sma' | 'ema' | 'wma' | 'rma' | 'hma' | 'vwma';
/** Whether a string names one of the six averages `ma` accepts. */
export declare function isMaType(name: string | null): name is MaType;
/**
 * `ma(src, len, type)`, with the warmup of whichever type was named.
 *
 * An unrecognised type is absence throughout, not a silent fall back to the
 * simple mean. A study that quietly drew a different average from the one its
 * settings say would be wrong in a way nobody could see.
 */
export declare function maStep(state: StateRecord, key: string, input: Weighted, len: number | null, type: MaType | null): Value;
/** `ma(src, len, type)` as a tail. */
export declare function maTail(len: number, type: MaType): Tail<Weighted, Value>;
/** `ma(src, len, type)` over a whole series. */
export declare function ma(src: Series, volume: Series, len: number, type: MaType): Value[];
