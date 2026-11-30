/**
 * What a stateful function remembers between bars, and why it is a record
 * rather than a closure.
 *
 * A closure is the obvious way to hold a running average and it is the wrong
 * way here. `compiled-program.md` 2.11 requires a state region to be
 * **snapshottable by a mechanical copy**: an engine copies and restores one
 * without knowing which function owns it, because the rollback and replay rules
 * of section 6 apply to every region at once. Nothing can copy a closure
 * without knowing what is inside it, and rebuilding one by replaying its inputs
 * is what 6.2 refuses in as many words: an engine does not re-seed an average
 * from history, it puts back the record it copied.
 *
 * So a region is a flat record of scalars, bounded mutable queues and immutable
 * contribution history, and `copyState` is the mechanical copy. Every function in this
 * library is written against one, and the tail form in `tail.ts` is the same
 * step over a region nobody else can reach. That is what lets the one
 * implementation serve both a library call folded over a series and an engine
 * advancing a chart one bar at a time.
 *
 * Several functions share one region by taking different key prefixes, which is
 * how a study built from three others keeps one flat record rather than a tree
 * of them.
 */
import type { ContributionHistory } from './history.js';
/** One scalar field of a state region. */
export type StateField = number | boolean | string | null;
/** What a single key holds. */
export type StateSlot = StateField | StateField[] | ContributionHistory;
/** A state region: a flat record, copyable without knowing what owns it. */
export type StateRecord = Record<string, StateSlot | undefined>;
/** A region with nothing in it yet, which is what bar 0 finds. */
export declare function newState(): StateRecord;
/** Mutable queues are cloned; immutable history versions are safely shared. */
export declare function copyState(record: StateRecord): StateRecord;
/** A number held in a region, with a default for the bar it is first read on. */
export declare function slot(record: StateRecord, key: string, fallback: number): number;
/** A condition held in a region, false until something sets it. */
export declare function flag(record: StateRecord, key: string): boolean;
/**
 * A queue held in a region, created on the bar it is first read on.
 *
 * The caller keeps it bounded. A queue that grew with the dataset would not be
 * copyable in the sense 2.11 requires.
 */
export declare function queue(record: StateRecord, key: string): StateField[];
/**
 * A number held in a region that may honestly have none yet.
 *
 * `slot` answers with a fallback, which is what a running total wants. A study
 * that remembers the previous bar's high wants the other answer: absence until
 * a present value has been put there, so the bar after a hole is treated as the
 * bar after a hole rather than as one following a zero.
 */
export declare function held(record: StateRecord, key: string): number | null;
