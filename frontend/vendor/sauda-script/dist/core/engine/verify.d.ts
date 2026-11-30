import type { Diagnostic } from '../diagnostics/index.js';
import type { EngineLimits } from './budget.js';
import type { CompiledProgram } from './types.js';
/** The language versions whose library semantics this engine implements. */
export declare const LANGUAGE_VERSIONS: readonly number[];
export declare function capabilitiesFor(hasOrderRoute: boolean, hasRequestProvider?: boolean): readonly string[];
export interface VerifyOptions {
    readonly capabilities: readonly string[];
    readonly limits: EngineLimits;
}
export type VerifyResult = {
    readonly ok: true;
    readonly program: CompiledProgram;
} | {
    readonly ok: false;
    readonly diagnostic: Diagnostic;
};
export declare function verify(raw: unknown, options: VerifyOptions): VerifyResult;
