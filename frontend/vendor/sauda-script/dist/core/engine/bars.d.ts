/**
 * Step 4 of the bar cycle: the host's bar written into every `"bar"` register.
 *
 * The derived price fields are written out as expressions rather than as
 * formulas because **their order of operations is part of the contract**
 * (`compiled-program.md` 2.10): `hlc3` adds high to low, adds close to that,
 * then divides. A different association gives a different last bit, and a study
 * that matches a reference implementation on one engine and not on another is
 * exactly the failure this project exists to prevent.
 *
 * **An absent volume rather than a zero is deliberate**, on the same ground as
 * the chart contract's treatment of an unknown tick size: a script that sizes
 * something by volume has to be able to tell "no trades" from "nobody told me".
 *
 * Four of the eight bar facts are the host's and four are the engine's, and a
 * fact the engine can derive is never also stated by the host, because two
 * sources for one number can disagree and no rule would say which of them wins.
 * The session facts are on the derived side of that line: they follow from the
 * hours in the instrument record, and nothing here asks a host about them.
 */
import type { BarView } from './library/index.js';
import type { SessionFacts } from './session/index.js';
import type { Value } from './values/index.js';
/** One bar as a host supplies it. */
export interface HostBar {
    readonly open: number | null;
    readonly high: number | null;
    readonly low: number | null;
    readonly close: number | null;
    /** Absent, not zero, when the host has no volume for this instrument. */
    readonly volume?: number | null;
    /** Bar open time, milliseconds since the Unix epoch, UTC. */
    readonly time: number | null;
    /** Contracts outstanding as at the bar, spelled as `host-interface.md` 3.1. */
    readonly oi?: number | null;
}
/**
 * What the host states about the execution, `language.md` 7.2.
 *
 * Four facts and never a fifth. `isNew` and `updates` are the hand-over itself,
 * so they are the call the host made rather than a field on it: `append` is a
 * new bar and `update` is the same bar again, and the engine counts the
 * executions the host asked for. Everything else about a bar the engine derives
 * from the dataset and the position in it, and a host that offered one of those
 * would be a second source for a number the engine already holds.
 */
export interface BarState {
    /** This bar's interval has elapsed. True for every historical bar. */
    readonly isConfirmed?: boolean;
    /** A live feed is driving updates. */
    readonly isRealtime?: boolean;
}
/** The facts about the bar being executed, derived once per execution. */
export interface BarFacts {
    readonly index: number;
    readonly count: number;
    readonly isFirst: boolean;
    readonly isLast: boolean;
    readonly isConfirmed: boolean;
    readonly isRealtime: boolean;
    readonly isNew: boolean;
    readonly updates: number;
    /**
     * The session this bar falls in, derived from the instrument's own hours.
     *
     * Absent where the host stated no session, no timezone or no interval, which
     * is what `host-interface.md` 4.1 says a script sees when the record holds no
     * session: absent, and the per-bar session facts absent with it.
     */
    readonly isSessionFirst: boolean | null;
    readonly isSessionLast: boolean | null;
}
/** The bar fields 2.10 names, and nothing else. */
export declare const BAR_FIELDS: readonly string[];
export declare function isBarField(name: string): boolean;
/** One bar field's value, by the definitions of 2.10. */
export declare function barField(field: string, bar: HostBar, facts: BarFacts): Value;
/**
 * The eight bar facts.
 *
 * `bar.index` is a position in the supplied data, not a universal address:
 * loading more history shifts every index, which is why a script that has to
 * remember a bar stores `time` instead.
 */
export declare function factsFor(index: number, supplied: number, state: BarState, isNew: boolean, updates: number, session: SessionFacts): BarFacts;
/**
 * The bar as a library call sees it, `compiled-program.md` 2.10.
 *
 * The same numbers the registers above are filled from, in the shape a call
 * reads them in, so that a call and a register can never disagree about what
 * the bar was. `previousClose` is a fact about the dataset rather than about
 * any one call, which is why it travels here rather than in a state region.
 */
export declare function barViewOf(bar: HostBar, facts: BarFacts, previousClose: Value): BarView;
