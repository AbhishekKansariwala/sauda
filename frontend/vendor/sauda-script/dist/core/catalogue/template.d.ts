import type { PlaceholderValue } from './types.js';
/**
 * Fills a catalogue template.
 *
 * A slot with no value is left written out rather than blanked. A reader who
 * sees `{name}` on screen knows the compiler failed to supply something, which
 * is a defect they can report; a reader who sees a sentence with a hole in it
 * only knows the sentence reads oddly. Supplying every slot is guaranteed at
 * compile time by DiagnosticValues, so this case is a bug in the compiler
 * rather than something a script can cause.
 */
export declare function fillTemplate(template: string, values: Readonly<Record<string, PlaceholderValue>>): string;
/** The slots a template uses, in order, with duplicates removed. */
export declare function slotsIn(template: string): readonly string[];
