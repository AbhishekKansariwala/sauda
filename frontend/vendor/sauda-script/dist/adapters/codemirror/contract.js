/**
 * The editor component's own shapes, as this adapter targets them.
 *
 * **Why they are declared here rather than imported.** The editor component is a
 * peer dependency: a host that wants a text area installs it, and a host that
 * wants only the language must not be made to. This repository therefore does
 * not install it, cannot type check against it, and would fail its own layering
 * check the moment a file here imported it. It is the same decision the chart
 * adapter took, for the same reason, and `src/adapters/charts/contract.ts` says
 * it at length.
 *
 * So the shapes this produces values for are declared below and the host's own
 * build is where the two meet. Each one is a one line check that costs a host
 * nothing and fails to compile if this file has drifted:
 *
 * ```ts
 * import type { StreamParser } from "<the editor's language package>";
 * import type { CompletionSource } from "<the editor's completion package>";
 * import type { Diagnostic } from "<the editor's lint package>";
 *
 * const parser: StreamParser<unknown> = saudascriptStream;
 * const source: CompletionSource = saudascriptCompletion;
 * const linter: (view: EditorView) => Diagnostic[] = saudascriptLint;
 * ```
 *
 * **That line catches a value of the wrong shape and not an argument of the
 * wrong shape.** A method's parameters are compared in both directions, so a
 * hook declared here as taking something the editor never passes still assigns.
 * That is the failure the chart adapter has actually made, so every member below
 * takes the editor's own argument, spelled as the editor spells it, and every
 * test drives each one with the argument the editor passes rather than with one
 * of its own.
 *
 * **A style name is not checked by any of those lines.** The names this adapter
 * returns from `token` are looked up by the editor in its own table of
 * highlighting tags at run time, and an unknown one is a warning on a console
 * rather than a compile error. That is why the whole mapping is one exported
 * record a host can replace in a line, and why it is recorded in
 * `spec/editor-narrowings.json` as the one thing here a type cannot hold.
 */
export {};
