import type { SessionHours } from './session/index.js';
export type TimeframeUnit = 'm' | 'h' | 'D' | 'W' | 'M';
export interface Timeframe {
    readonly count: number;
    readonly unit: TimeframeUnit;
    /** The string as it was written, for a diagnostic that has to name it. */
    readonly text: string;
}
export declare function parseTimeframe(text: string): Timeframe | undefined;
/** Whether this timeframe is folded by counting rather than by the calendar. */
export declare function isIntraday(timeframe: Timeframe): boolean;
/** Minutes one bar covers, for an intraday timeframe only. */
export declare function minutesOf(timeframe: Timeframe): number | undefined;
/**
 * One timeframe's length in minutes, with a month treated as thirty days.
 *
 * Two uses and neither of them folds anything: ordering two timeframes, which
 * is "is the request finer than the chart" and therefore OS6002, and sizing the
 * range of history a host is asked to fetch, which is a floor. A month is not a
 * fixed number of minutes, and where a bucket actually begins is the calendar's
 * job below.
 */
export declare function nominalMinutes(timeframe: Timeframe): number;
/**
 * Minutes one bar of a chart's own interval covers, or nothing where the host
 * stated no interval this engine can read.
 *
 * A month is counted at its nominal length here, which is the answer the
 * session facts need and not a claim about a calendar: any bar of a day or more
 * spans a whole session whatever the exact figure, so every number past the
 * length of a session gives those facts the same answer.
 */
export declare function barMinutesOf(interval: string | undefined): number | null;
/**
 * The bucket an instant falls in, or nothing when no key can be worked out.
 *
 * Nothing comes back for a calendar unit with no zone, and for an instant that
 * is not a finite number. Both leave the read absent rather than folded into a
 * bucket the engine invented.
 *
 * `session` is the host's stated session (`host-interface.md` 4.3), which is
 * read only where a zone was stated as well, because the session is wall clock.
 */
export declare function bucketKeyOf(instant: number, timeframe: Timeframe, zone: string | null, session?: SessionHours): number | undefined;
/**
 * Where a read's requested bars are folded from, `stdlib.md` 15.2.
 *
 * - `chart`: the chart's own bars. A whole multiple of an intraday chart's
 *   interval, a day, week or month on any chart, and a read whose chart states
 *   no interval: each of those buckets holds whole chart bars.
 * - `base`: bars at `base`, the longest interval that divides both the chart's
 *   and the requested one, which the host serves. An intraday request that is
 *   not a whole multiple of an intraday chart's interval, finer than it
 *   included: a bucket boundary would fall inside a chart bar, so the chart's
 *   own bars cannot be split into it and finer ones are folded instead.
 * - OS6002: a request finer than a chart of a day or longer. Its base would be
 *   minutes across the whole of a daily chart's history, which no read asks for.
 */
export type FoldPlan = {
    readonly kind: 'chart';
} | {
    readonly kind: 'base';
    readonly base: Timeframe;
} | {
    readonly kind: 'refused';
    readonly code: 'OS6002';
};
export declare function foldPlan(requested: Timeframe, chart: Timeframe | undefined): FoldPlan;
/** The whole multiple of the chart's interval at or above the requested one, for OS6015's fix. */
export declare function multipleAbove(requested: Timeframe, chart: Timeframe): string;
