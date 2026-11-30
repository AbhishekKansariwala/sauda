import type { Diagnostic } from '../diagnostics/index.js';
import type { SourceFile } from '../source/index.js';
export declare function renderDiagnostic(file: SourceFile, diagnostic: Diagnostic): string;
/**
 * Every diagnostic, in the order a reader walks the file, separated by a blank
 * line. The file's name is printed once above them rather than on each one,
 * because a compile reports on one file and repeating its name on twenty
 * diagnostics buries the twenty.
 */
export declare function renderDiagnostics(file: SourceFile, diagnostics: readonly Diagnostic[]): string;
