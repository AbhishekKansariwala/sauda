/**
 * The channel studies: `bollinger`, its two readings, `keltner` and `donchian`.
 *
 * Each returns an array holding this bar's outputs, in the order its entry in
 * `stdlib.md` documents. **The array itself is never absent and never changes
 * length**, per section 2.3: each element carries its own warmup and is absent
 * until it is reached. An array that grew as warmup completed would make an
 * index an out-of-range error at the left edge of a chart and nowhere else.
 */
import type { Bar, Series, StateRecord, Tail, Value } from '../values/index.js';
import type { MaType } from '../averages/index.js';
import type { Gap } from './range.js';
/** `bollinger(src, len, mult)`: `[basis, upper, lower]`, all from bar `len - 1`. */
export declare function bollingerStep(state: StateRecord, key: string, value: Value, len: number | null, mult: number | null): Value[];
/** `bollinger(src, len, mult)` as a tail. */
export declare function bollingerTail(len?: number, mult?: number): Tail<Value, Value[]>;
/** `bollinger(src, len, mult)` over a whole series. */
export declare function bollinger(src: Series, len?: number, mult?: number): Value[][];
/** `bbWidth(src, len, mult)`: band width over the basis, from bar `len - 1`. */
export declare function bbWidthStep(state: StateRecord, key: string, value: Value, len: number | null, mult: number | null): Value;
/** `bbWidth(src, len, mult)` as a tail. */
export declare function bbWidthTail(len?: number, mult?: number): Tail<Value, Value>;
/** `bbWidth(src, len, mult)` over a whole series. */
export declare function bbWidth(src: Series, len?: number, mult?: number): Value[];
/** `bbPercent(src, len, mult)`: where price sits between the bands, from bar `len - 1`. */
export declare function bbPercentStep(state: StateRecord, key: string, value: Value, len: number | null, mult: number | null): Value;
/** `bbPercent(src, len, mult)` as a tail. */
export declare function bbPercentTail(len?: number, mult?: number): Tail<Value, Value>;
/** `bbPercent(src, len, mult)` over a whole series. */
export declare function bbPercent(src: Series, len?: number, mult?: number): Value[];
/**
 * `keltner(len, mult, atrLen, maType)`: `[basis, upper, lower]`, all from bar
 * `max(len, atrLen) - 1`.
 *
 * The same picture as `bollinger` built from average true range instead of
 * deviation, so the rails widen on how far the instrument travels rather than
 * on how dispersed its closes were.
 */
export declare function keltnerStep(state: StateRecord, key: string, gap: Gap, close: Value, volume: Value, len: number | null, mult: number | null, atrLen: number | null, maType: MaType | null): Value[];
/** `keltner(len, mult, atrLen, maType)` as a tail. */
export declare function keltnerTail(len?: number, mult?: number, atrLen?: number, maType?: MaType): Tail<Bar, Value[]>;
/** `keltner(len, mult, atrLen, maType)` over a run of bars. */
export declare function keltner(bars: readonly Bar[], len?: number, mult?: number, atrLen?: number, maType?: MaType): Value[][];
/** `donchian(len)`: `[upper, basis, lower]`, all from bar `len - 1`. */
export declare function donchianStep(state: StateRecord, key: string, high: Value, low: Value, len: number | null): Value[];
/** `donchian(len)` as a tail. */
export declare function donchianTail(len?: number): Tail<Bar, Value[]>;
/** `donchian(len)` over a run of bars. */
export declare function donchian(bars: readonly Bar[], len?: number): Value[][];
