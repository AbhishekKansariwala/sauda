import type { DiagnosticCode } from './catalogue.generated.js';
import type { CatalogueEntry } from './types.js';
/** What a code says. The argument type means there is no missing case. */
export declare function entryFor(code: DiagnosticCode): CatalogueEntry;
/**
 * Whether a string is a code this compiler knows.
 *
 * A host reading a code out of a saved report or a log has a string, not a
 * DiagnosticCode, and this is the one place that turns one into the other.
 */
export declare function isDiagnosticCode(text: string): text is DiagnosticCode;
/** Every code, ascending. */
export declare function allCodes(): readonly DiagnosticCode[];
