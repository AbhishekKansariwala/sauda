import type { EditorView } from './contract.js';
/**
 * Lays the document out again, and says whether anything changed.
 *
 * ```ts
 * keymap.of([{ key: "Shift-Alt-f", run: formatDocument }])
 * ```
 *
 * False where the document is already laid out, which is what an editor command
 * returns when it has nothing to do: the key press then falls through to
 * whatever else is bound to it rather than being swallowed.
 */
export declare function formatDocument(view: EditorView): boolean;
