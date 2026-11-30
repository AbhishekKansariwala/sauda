import type { EditorCompletionContext, EditorCompletionResult } from './contract.js';
/**
 * Every completion for the position the editor is asking about.
 *
 * ```ts
 * autocompletion({ override: [saudascriptCompletion] })
 * ```
 *
 * Nothing comes back for an empty list rather than an empty list, because the
 * editor reads the two differently: an empty result closes the panel and null
 * lets another source answer, and a host with a snippet source of its own should
 * keep it.
 */
export declare function saudascriptCompletion(context: EditorCompletionContext): EditorCompletionResult | null;
