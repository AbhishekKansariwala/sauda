/**
 * The canonical layout of a source, or the source itself where it cannot be
 * given one safely.
 *
 * The output always ends in a single line ending and uses LF, because a file is
 * normalised before anything reads it (`language.md` 3.1). A host holding CRLF
 * text gets LF back, which is the same file to the compiler and to every other
 * part of this project.
 */
export declare function format(source: string): string;
