import { read } from './reading.js';
import { scan } from './scan.js';
/**
 * The pieces of a file, in order, covering every character exactly once.
 *
 * Nothing here throws and nothing here reports. A file being typed into is
 * malformed most of the time, and a highlighter that stopped at the first
 * character the language does not have would leave the rest of a trader's
 * script grey while they finished the word. `diagnose` is where the compiler
 * says what is wrong with it.
 */
export function highlight(source) {
    const held = read(source);
    return scan(held.file, held.tokens);
}
/**
 * The same pieces, grouped by line, with every line of the file present.
 *
 * A piece that runs across a line ending is cut at it, and the line ending
 * itself belongs to no line: a renderer draws the text of a line and puts the
 * break there itself. A blank line is an entry with no pieces rather than a
 * missing entry, so a caller can walk lines one to `lineCount` and never index
 * past the end of a shorter list.
 */
export function highlightLines(source) {
    const { file, tokens } = read(source);
    const pieces = scan(file, tokens);
    const lines = [];
    for (let line = 0; line < file.lineCount; line += 1)
        lines.push([]);
    for (const piece of pieces) {
        for (const part of split(file, piece)) {
            lines[part.span.line - 1]?.push(part);
        }
    }
    return lines.map((held, index) => ({ line: index + 1, pieces: held }));
}
/**
 * One piece as the pieces of the lines it covers, the line endings dropped.
 *
 * Only whitespace can reach here holding a line ending, since no token and no
 * comment crosses one, but the split is written for any piece rather than for
 * that one case: a piece shape that grows a new kind should not need this
 * function to be revisited to stay correct.
 */
function split(file, piece) {
    if (!piece.text.includes('\n'))
        return [piece];
    const out = [];
    let from = 0;
    for (let i = 0; i <= piece.text.length; i += 1) {
        const ending = i === piece.text.length || piece.text.charCodeAt(i) === 10;
        if (!ending)
            continue;
        if (i > from)
            out.push(partOf(file, piece, from, i));
        from = i + 1;
    }
    return out;
}
function partOf(file, piece, from, to) {
    const span = file.spanAt(piece.span.offset + from, to - from);
    return { kind: piece.kind, span, text: piece.text.slice(from, to) };
}
