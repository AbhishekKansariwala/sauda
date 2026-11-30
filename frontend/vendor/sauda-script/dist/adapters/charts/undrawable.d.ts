import type { Diagnostic } from '../../core/index.js';
import type { CompiledProgram } from '../../core/emit/index.js';
import type { ChartCapabilities } from './capabilities.js';
export declare function undrawable(program: CompiledProgram, chart: ChartCapabilities): Diagnostic | undefined;
