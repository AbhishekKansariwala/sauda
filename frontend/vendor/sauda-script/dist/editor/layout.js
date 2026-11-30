import { spaceBetween } from './spacing.js';
/** One level of block, `language.md` 3.13. */
const INDENT = '    ';
/**
 * What a continuation line is indented past the line that began its statement.
 *
 * Eight rather than four so that a continuation can never be read as the body of
 * the header above it. `if crossUp(fast,` with its second half indented four
 * would sit exactly where the block's first statement sits, which is legal and
 * unreadable.
 */
const CONTINUATION = '        ';
/** Two, so a trailing comment is visibly not part of the code it follows. */
const BEFORE_COMMENT = '  ';
const BACKSLASH = '\\';
/**
 * The code lines of a file, each with the indentation the canonical layout gives
 * it.
 *
 * Depth comes from the lexer's own indent and dedent tokens rather than from
 * counting spaces, so the blocks this prints are the blocks the compiler read. A
 * line that begins a statement is indented by its depth; a line that continues
 * one is indented past the line that began it.
 */
function codeLines(tokens) {
    const lines = new Map();
    let depth = 0;
    let starting = true;
    for (const token of tokens) {
        switch (token.kind) {
            case 'indent':
                depth += 1;
                continue;
            case 'dedent':
                depth -= 1;
                continue;
            case 'newline':
                starting = true;
                continue;
            case 'endOfFile':
                continue;
            default:
                break;
        }
        let line = lines.get(token.span.line);
        if (line === undefined) {
            const body = INDENT.repeat(Math.max(depth, 0));
            line = { tokens: [], indent: starting ? body : body + CONTINUATION };
            lines.set(token.span.line, line);
        }
        line.tokens.push(token);
        starting = false;
    }
    return lines;
}
/** One code line as text: its indentation, then its tokens with their spacing. */
function printCode(file, line, shapes) {
    let text = line.indent;
    for (const [at, token] of line.tokens.entries()) {
        const before = line.tokens[at - 1];
        if (before !== undefined && spaceBetween(before, token, shapes))
            text += ' ';
        text += file.text.slice(token.span.offset, token.span.offset + token.span.length);
    }
    return text;
}
/** The indentation of the next line that carries a token, for a comment to take. */
function indentBelow(lines, from, last) {
    for (let line = from + 1; line <= last; line += 1) {
        const found = lines.get(line);
        if (found !== undefined)
            return found.indent;
    }
    return '';
}
/**
 * Blank lines, as the canonical layout has them: never two in a row, never
 * before the first line, and one line ending at the end of the file.
 *
 * A blank line between two paragraphs of a script is the writer's, and it is
 * kept. A run of four is a file that has been edited for a year, and one of them
 * says everything the four said.
 */
function joinLines(printed) {
    const kept = [];
    for (const line of printed) {
        if (line !== undefined) {
            kept.push(line);
            continue;
        }
        if (kept.length === 0 || kept[kept.length - 1] === '')
            continue;
        kept.push('');
    }
    while (kept.length > 0 && kept[kept.length - 1] === '')
        kept.pop();
    return kept.length === 0 ? '' : `${kept.join('\n')}\n`;
}
/**
 * The whole file, laid out.
 *
 * The pieces are the covering scan, which is where the comments come from and
 * where a line continuation backslash is found. A backslash is kept wherever it
 * was written rather than worked out again: whether a statement needs one is the
 * lexer's rule, and the file in front of this one has already been through the
 * lexer with it in place.
 */
export function layOut(file, tokens, pieces, shapes) {
    const lines = codeLines(tokens);
    const comments = new Map();
    const continued = new Set();
    for (const piece of pieces) {
        if (piece.kind === 'comment')
            comments.set(piece.span.line, piece.text.trimEnd());
        else if (piece.kind === 'unknown' && piece.text === BACKSLASH)
            continued.add(piece.span.line);
    }
    const printed = [];
    for (let line = 1; line <= file.lineCount; line += 1) {
        const code = lines.get(line);
        const comment = comments.get(line);
        if (code === undefined) {
            printed.push(comment === undefined ? undefined : indentBelow(lines, line, file.lineCount) + comment);
            continue;
        }
        let text = printCode(file, code, shapes);
        if (continued.has(line))
            text += ` ${BACKSLASH}`;
        if (comment !== undefined)
            text += BEFORE_COMMENT + comment;
        printed.push(text);
    }
    return joinLines(printed);
}
