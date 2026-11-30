import type { Item } from './lexer.js';
import type { Body } from './syntax.js';
/** The whole file as one top level body. */
export declare function readScript(items: readonly Item[]): Body;
