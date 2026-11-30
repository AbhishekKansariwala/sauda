import type { Emitter } from './context.js';
import type { Instruction } from './program.js';
export declare function requiresOf(e: Emitter, code: readonly Instruction[]): readonly string[];
