/**
 * A style name per kind, or null for one the editor should leave alone.
 *
 * `builtin` uses the editor's modifier syntax for a name the environment
 * supplies rather than the file, which is what a library name is.
 */
export const HIGHLIGHT_TOKENS = {
    keyword: 'keyword',
    builtin: 'variableName.standard',
    name: 'variableName',
    number: 'number',
    string: 'string',
    color: 'color',
    comment: 'comment',
    operator: 'operator',
    punctuation: 'punctuation',
    whitespace: null,
    unknown: null,
};
/**
 * The editor's name for the icon beside a completion row, per kind.
 *
 * The editor ships icons for a fixed set of names and shows none for a name it
 * does not know, which is a missing icon rather than a missing row.
 */
export const COMPLETION_TYPES = {
    function: 'function',
    value: 'constant',
    namespace: 'namespace',
    member: 'property',
    variable: 'variable',
    argument: 'property',
};
