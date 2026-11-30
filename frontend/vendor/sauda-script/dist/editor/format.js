import { layOut } from './layout.js';
import { readTree } from './reading.js';
import { scan } from './scan.js';
import { shapesOf } from './spacing.js';
/**
 * Whether two token streams are the same stream.
 *
 * Kind and text for everything, except the indent token, whose text is the
 * leading whitespace of the line it opens and is exactly what a formatter is
 * allowed to change. It is the only token that carries layout as text: a
 * newline, a dedent and the end of the file have none.
 *
 * Spans are not compared, and must not be: every one of them moves when a line
 * is re-indented, which is the whole point of the exercise.
 */
function sameStream(before, after) {
    if (before.length !== after.length)
        return false;
    for (const [at, token] of before.entries()) {
        const other = after[at];
        if (other === undefined || other.kind !== token.kind)
            return false;
        if (token.kind !== 'indent' && other.text !== token.text)
            return false;
    }
    return true;
}
/**
 * The canonical layout of a source, or the source itself where it cannot be
 * given one safely.
 *
 * The output always ends in a single line ending and uses LF, because a file is
 * normalised before anything reads it (`language.md` 3.1). A host holding CRLF
 * text gets LF back, which is the same file to the compiler and to every other
 * part of this project.
 */
export function format(source) {
    const held = readTree(source);
    if (!held.bag.isEmpty)
        return source;
    const shapes = shapesOf(held.script, held.tokens);
    const out = layOut(held.file, held.tokens, scan(held.file, held.tokens), shapes);
    const again = readTree(out);
    if (!again.bag.isEmpty)
        return source;
    if (!sameStream(held.tokens, again.tokens))
        return source;
    return out;
}
