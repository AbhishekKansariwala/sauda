import type { PlaceholderValue } from './types.js';
/**
 * The values that fill each code's message and fix.
 *
 * A code with no placeholders takes an empty object rather than nothing, so
 * that adding a placeholder to the catalogue later breaks every call site
 * that has to supply it instead of quietly rendering a gap.
 */
export interface DiagnosticValues {
    readonly OS1001: {
        readonly char: PlaceholderValue;
        readonly suggestion: PlaceholderValue;
    };
    readonly OS1002: Record<string, never>;
    readonly OS1003: {
        readonly found: PlaceholderValue;
        readonly expected: PlaceholderValue;
        readonly line: PlaceholderValue;
    };
    readonly OS1004: {
        readonly quote: PlaceholderValue;
    };
    readonly OS1005: {
        readonly sequence: PlaceholderValue;
    };
    readonly OS1006: Record<string, never>;
    readonly OS1007: Record<string, never>;
    readonly OS1008: {
        readonly op1: PlaceholderValue;
        readonly op2: PlaceholderValue;
    };
    readonly OS1009: {
        readonly word: PlaceholderValue;
    };
    readonly OS1010: {
        readonly header: PlaceholderValue;
    };
    readonly OS1011: {
        readonly name: PlaceholderValue;
    };
    readonly OS1012: {
        readonly bracket: PlaceholderValue;
        readonly line: PlaceholderValue;
    };
    readonly OS1013: {
        readonly found: PlaceholderValue;
        readonly expected: PlaceholderValue;
        readonly opener: PlaceholderValue;
        readonly line: PlaceholderValue;
    };
    readonly OS1014: {
        readonly token: PlaceholderValue;
    };
    readonly OS1015: Record<string, never>;
    readonly OS1016: {
        readonly found: PlaceholderValue;
        readonly expected: PlaceholderValue;
    };
    readonly OS1017: {
        readonly word: PlaceholderValue;
    };
    readonly OS1018: {
        readonly token: PlaceholderValue;
    };
    readonly OS1019: {
        readonly word: PlaceholderValue;
        readonly suggestion: PlaceholderValue;
    };
    readonly OS1020: {
        readonly token: PlaceholderValue;
    };
    readonly OS1021: {
        readonly line: PlaceholderValue;
    };
    readonly OS1022: {
        readonly token: PlaceholderValue;
    };
    readonly OS1023: {
        readonly name: PlaceholderValue;
    };
    readonly OS1024: {
        readonly name: PlaceholderValue;
    };
    readonly OS1025: {
        readonly name: PlaceholderValue;
        readonly member: PlaceholderValue;
    };
    readonly OS1026: {
        readonly marker: PlaceholderValue;
    };
    readonly OS1027: {
        readonly written: PlaceholderValue;
    };
    readonly OS1028: {
        readonly found: PlaceholderValue;
        readonly statement: PlaceholderValue;
        readonly line: PlaceholderValue;
    };
    readonly OS1029: {
        readonly written: PlaceholderValue;
        readonly number: PlaceholderValue;
    };
    readonly OS2001: {
        readonly name: PlaceholderValue;
        readonly suggestion: PlaceholderValue;
    };
    readonly OS2002: {
        readonly name: PlaceholderValue;
        readonly line: PlaceholderValue;
    };
    readonly OS2003: {
        readonly leftType: PlaceholderValue;
        readonly rightType: PlaceholderValue;
    };
    readonly OS2004: {
        readonly expr: PlaceholderValue;
    };
    readonly OS2005: {
        readonly name: PlaceholderValue;
        readonly cycle: PlaceholderValue;
    };
    readonly OS2006: {
        readonly name: PlaceholderValue;
    };
    readonly OS2007: Record<string, never>;
    readonly OS2008: {
        readonly kind: PlaceholderValue;
        readonly line: PlaceholderValue;
    };
    readonly OS2009: {
        readonly namespace: PlaceholderValue;
        readonly member: PlaceholderValue;
        readonly suggestion: PlaceholderValue;
    };
    readonly OS2010: {
        readonly name: PlaceholderValue;
        readonly type: PlaceholderValue;
        readonly suggestion: PlaceholderValue;
    };
    readonly OS2011: {
        readonly type: PlaceholderValue;
        readonly name: PlaceholderValue;
    };
    readonly OS2012: {
        readonly leftType: PlaceholderValue;
        readonly rightType: PlaceholderValue;
    };
    readonly OS2013: {
        readonly firstType: PlaceholderValue;
        readonly otherType: PlaceholderValue;
        readonly index: PlaceholderValue;
    };
    readonly OS2014: {
        readonly name: PlaceholderValue;
    };
    readonly OS2015: Record<string, never>;
    readonly OS2016: {
        readonly type: PlaceholderValue;
    };
    readonly OS2017: {
        readonly name: PlaceholderValue;
        readonly line: PlaceholderValue;
    };
    readonly OS2018: {
        readonly name: PlaceholderValue;
    };
    readonly OS2019: {
        readonly type: PlaceholderValue;
    };
    readonly OS2020: {
        readonly name: PlaceholderValue;
    };
    readonly OS3001: {
        readonly name: PlaceholderValue;
        readonly expected: PlaceholderValue;
        readonly found: PlaceholderValue;
        readonly signature: PlaceholderValue;
    };
    readonly OS3002: {
        readonly name: PlaceholderValue;
        readonly argument: PlaceholderValue;
        readonly names: PlaceholderValue;
        readonly suggestion: PlaceholderValue;
    };
    readonly OS3003: {
        readonly option: PlaceholderValue;
    };
    readonly OS3004: {
        readonly name: PlaceholderValue;
        readonly argument: PlaceholderValue;
        readonly range: PlaceholderValue;
        readonly found: PlaceholderValue;
    };
    readonly OS3005: Record<string, never>;
    readonly OS3006: {
        readonly name: PlaceholderValue;
        readonly construct: PlaceholderValue;
    };
    readonly OS3007: Record<string, never>;
    readonly OS3008: {
        readonly argument: PlaceholderValue;
        readonly values: PlaceholderValue;
        readonly found: PlaceholderValue;
        readonly suggestion: PlaceholderValue;
    };
    readonly OS3009: {
        readonly option: PlaceholderValue;
        readonly value: PlaceholderValue;
        readonly required: PlaceholderValue;
    };
    readonly OS3010: {
        readonly first: PlaceholderValue;
        readonly second: PlaceholderValue;
    };
    readonly OS3011: {
        readonly name: PlaceholderValue;
        readonly argument: PlaceholderValue;
        readonly expected: PlaceholderValue;
        readonly found: PlaceholderValue;
    };
    readonly OS3012: {
        readonly name: PlaceholderValue;
        readonly argument: PlaceholderValue;
        readonly example: PlaceholderValue;
    };
    readonly OS3013: {
        readonly argument: PlaceholderValue;
    };
    readonly OS3014: {
        readonly line: PlaceholderValue;
    };
    readonly OS3015: {
        readonly option: PlaceholderValue;
    };
    readonly OS3016: {
        readonly low: PlaceholderValue;
        readonly high: PlaceholderValue;
    };
    readonly OS3017: {
        readonly kind: PlaceholderValue;
        readonly name: PlaceholderValue;
        readonly line: PlaceholderValue;
    };
    readonly OS3018: {
        readonly default: PlaceholderValue;
        readonly values: PlaceholderValue;
    };
    readonly OS3019: {
        readonly name: PlaceholderValue;
        readonly argument: PlaceholderValue;
        readonly expected: PlaceholderValue;
        readonly found: PlaceholderValue;
    };
    readonly OS3020: {
        readonly argument: PlaceholderValue;
        readonly found: PlaceholderValue;
    };
    readonly OS3021: Record<string, never>;
    readonly OS3022: {
        readonly name: PlaceholderValue;
        readonly line: PlaceholderValue;
    };
    readonly OS3023: {
        readonly name: PlaceholderValue;
        readonly argument: PlaceholderValue;
    };
    readonly OS3024: Record<string, never>;
    readonly OS3025: {
        readonly option: PlaceholderValue;
    };
    readonly OS3026: {
        readonly option: PlaceholderValue;
    };
    readonly OS4001: {
        readonly index: PlaceholderValue;
    };
    readonly OS4002: {
        readonly index: PlaceholderValue;
        readonly depth: PlaceholderValue;
        readonly suggested: PlaceholderValue;
    };
    readonly OS4003: {
        readonly name: PlaceholderValue;
        readonly argument: PlaceholderValue;
        readonly found: PlaceholderValue;
    };
    readonly OS4004: {
        readonly index: PlaceholderValue;
        readonly name: PlaceholderValue;
        readonly size: PlaceholderValue;
    };
    readonly OS4005: {
        readonly kind: PlaceholderValue;
        readonly bar: PlaceholderValue;
    };
    readonly OS4006: {
        readonly name: PlaceholderValue;
    };
    readonly OS4007: {
        readonly from: PlaceholderValue;
        readonly to: PlaceholderValue;
        readonly size: PlaceholderValue;
    };
    readonly OS4008: {
        readonly row: PlaceholderValue;
        readonly column: PlaceholderValue;
        readonly rows: PlaceholderValue;
        readonly columns: PlaceholderValue;
    };
    readonly OS4009: {
        readonly name: PlaceholderValue;
        readonly argument: PlaceholderValue;
        readonly found: PlaceholderValue;
    };
    readonly OS4010: {
        readonly field: PlaceholderValue;
        readonly found: PlaceholderValue;
        readonly range: PlaceholderValue;
    };
    readonly OS4011: {
        readonly index: PlaceholderValue;
        readonly length: PlaceholderValue;
    };
    readonly OS4012: {
        readonly argument: PlaceholderValue;
        readonly values: PlaceholderValue;
        readonly found: PlaceholderValue;
    };
    readonly OS4013: {
        readonly bound: PlaceholderValue;
    };
    readonly OS5001: {
        readonly budget: PlaceholderValue;
        readonly line: PlaceholderValue;
        readonly suggested: PlaceholderValue;
    };
    readonly OS5002: {
        readonly max: PlaceholderValue;
        readonly name: PlaceholderValue;
        readonly size: PlaceholderValue;
    };
    readonly OS5003: {
        readonly option: PlaceholderValue;
        readonly max: PlaceholderValue;
        readonly found: PlaceholderValue;
    };
    readonly OS5004: {
        readonly found: PlaceholderValue;
        readonly max: PlaceholderValue;
        readonly first: PlaceholderValue;
        readonly second: PlaceholderValue;
    };
    readonly OS5005: {
        readonly construct: PlaceholderValue;
        readonly found: PlaceholderValue;
        readonly max: PlaceholderValue;
    };
    readonly OS5006: {
        readonly found: PlaceholderValue;
        readonly max: PlaceholderValue;
    };
    readonly OS5007: {
        readonly bar: PlaceholderValue;
        readonly ms: PlaceholderValue;
        readonly max: PlaceholderValue;
    };
    readonly OS5008: {
        readonly max: PlaceholderValue;
        readonly found: PlaceholderValue;
    };
    readonly OS5009: {
        readonly found: PlaceholderValue;
        readonly max: PlaceholderValue;
    };
    readonly OS5010: {
        readonly max: PlaceholderValue;
        readonly found: PlaceholderValue;
    };
    readonly OS6001: {
        readonly value: PlaceholderValue;
    };
    readonly OS6002: {
        readonly chart: PlaceholderValue;
        readonly requested: PlaceholderValue;
    };
    readonly OS6003: {
        readonly name: PlaceholderValue;
    };
    readonly OS6004: {
        readonly index: PlaceholderValue;
        readonly name: PlaceholderValue;
        readonly arity: PlaceholderValue;
        readonly manifest: PlaceholderValue;
    };
    readonly OS6005: {
        readonly value: PlaceholderValue;
    };
    readonly OS6006: {
        readonly tag: PlaceholderValue;
    };
    readonly OS6007: {
        readonly symbol: PlaceholderValue;
        readonly exchange: PlaceholderValue;
    };
    readonly OS6008: {
        readonly symbol: PlaceholderValue;
        readonly timeframe: PlaceholderValue;
    };
    readonly OS6009: {
        readonly symbol: PlaceholderValue;
        readonly timeframe: PlaceholderValue;
        readonly reason: PlaceholderValue;
    };
    readonly OS6010: {
        readonly symbol: PlaceholderValue;
        readonly timeframe: PlaceholderValue;
    };
    readonly OS6011: {
        readonly index: PlaceholderValue;
        readonly time: PlaceholderValue;
        readonly previous: PlaceholderValue;
    };
    readonly OS6012: {
        readonly fact: PlaceholderValue;
        readonly symbol: PlaceholderValue;
    };
    readonly OS6013: {
        readonly first: PlaceholderValue;
        readonly found: PlaceholderValue;
        readonly bar: PlaceholderValue;
    };
    readonly OS6014: {
        readonly timeframe: PlaceholderValue;
        readonly symbol: PlaceholderValue;
        readonly available: PlaceholderValue;
    };
    readonly OS6015: {
        readonly requested: PlaceholderValue;
        readonly chart: PlaceholderValue;
        readonly suggestion: PlaceholderValue;
    };
    readonly OS6016: {
        readonly found: PlaceholderValue;
        readonly max: PlaceholderValue;
    };
    readonly OS6017: {
        readonly found: PlaceholderValue;
        readonly versions: PlaceholderValue;
    };
    readonly OS6018: {
        readonly location: PlaceholderValue;
        readonly reason: PlaceholderValue;
    };
    readonly OS6019: {
        readonly value: PlaceholderValue;
        readonly key: PlaceholderValue;
        readonly validation: PlaceholderValue;
    };
    readonly OS6020: {
        readonly from: PlaceholderValue;
        readonly to: PlaceholderValue;
        readonly count: PlaceholderValue;
    };
    readonly OS6021: {
        readonly setting: PlaceholderValue;
        readonly problem: PlaceholderValue;
    };
    readonly OS6022: {
        readonly found: PlaceholderValue;
        readonly expected: PlaceholderValue;
    };
    readonly OS6023: {
        readonly commission: PlaceholderValue;
        readonly commissionType: PlaceholderValue;
    };
    readonly OS6024: {
        readonly what: PlaceholderValue;
        readonly limit: PlaceholderValue;
    };
    readonly OS6025: {
        readonly index: PlaceholderValue;
    };
    readonly OS7001: {
        readonly name: PlaceholderValue;
        readonly line: PlaceholderValue;
    };
    readonly OS7002: {
        readonly name: PlaceholderValue;
        readonly argument: PlaceholderValue;
    };
    readonly OS7003: {
        readonly name: PlaceholderValue;
    };
    readonly OS7004: {
        readonly name: PlaceholderValue;
        readonly qty: PlaceholderValue;
    };
    readonly OS7005: {
        readonly symbol: PlaceholderValue;
        readonly lot: PlaceholderValue;
        readonly qty: PlaceholderValue;
    };
    readonly OS7006: {
        readonly symbol: PlaceholderValue;
        readonly tick: PlaceholderValue;
        readonly price: PlaceholderValue;
    };
    readonly OS7007: {
        readonly type: PlaceholderValue;
        readonly argument: PlaceholderValue;
    };
    readonly OS7008: {
        readonly max: PlaceholderValue;
        readonly found: PlaceholderValue;
    };
    readonly OS7009: {
        readonly tag: PlaceholderValue;
    };
    readonly OS7010: {
        readonly side: PlaceholderValue;
        readonly entry: PlaceholderValue;
        readonly leg: PlaceholderValue;
        readonly price: PlaceholderValue;
    };
    readonly OS7011: {
        readonly required: PlaceholderValue;
        readonly available: PlaceholderValue;
    };
    readonly OS7012: {
        readonly symbol: PlaceholderValue;
        readonly time: PlaceholderValue;
    };
    readonly OS7013: {
        readonly first: PlaceholderValue;
        readonly second: PlaceholderValue;
        readonly bar: PlaceholderValue;
    };
    readonly OS7014: {
        readonly name: PlaceholderValue;
        readonly reason: PlaceholderValue;
    };
    readonly OS7015: Record<string, never>;
    readonly OS7016: {
        readonly tag: PlaceholderValue;
    };
    readonly OS7017: {
        readonly qty: PlaceholderValue;
        readonly part: PlaceholderValue;
        readonly held: PlaceholderValue;
    };
    readonly OS7018: {
        readonly intent: PlaceholderValue;
    };
    readonly OS7019: {
        readonly qty: PlaceholderValue;
        readonly intent: PlaceholderValue;
    };
    readonly OS8001: {
        readonly name: PlaceholderValue;
    };
    readonly OS8002: {
        readonly timeframe: PlaceholderValue;
    };
    readonly OS8003: {
        readonly version: PlaceholderValue;
    };
    readonly OS8004: {
        readonly condition: PlaceholderValue;
        readonly name: PlaceholderValue;
        readonly line: PlaceholderValue;
    };
    readonly OS8005: {
        readonly mode: PlaceholderValue;
    };
    readonly OS8006: {
        readonly interval: PlaceholderValue;
    };
    readonly OS8007: {
        readonly title: PlaceholderValue;
        readonly option: PlaceholderValue;
    };
    readonly OS8008: {
        readonly line: PlaceholderValue;
    };
    readonly OS8009: {
        readonly title: PlaceholderValue;
    };
    readonly OS8010: {
        readonly name: PlaceholderValue;
        readonly line: PlaceholderValue;
    };
    readonly OS8011: {
        readonly name: PlaceholderValue;
    };
    readonly OS8012: {
        readonly op: PlaceholderValue;
    };
    readonly OS8013: {
        readonly name: PlaceholderValue;
        readonly version: PlaceholderValue;
        readonly replacement: PlaceholderValue;
    };
    readonly OS8014: {
        readonly name: PlaceholderValue;
    };
    readonly OS8015: {
        readonly start: PlaceholderValue;
        readonly end: PlaceholderValue;
        readonly step: PlaceholderValue;
    };
    readonly OS8016: {
        readonly line: PlaceholderValue;
    };
    readonly OS8017: {
        readonly value: PlaceholderValue;
    };
    readonly OS8018: {
        readonly title: PlaceholderValue;
        readonly line: PlaceholderValue;
    };
    readonly OS8019: {
        readonly name: PlaceholderValue;
        readonly kind: PlaceholderValue;
        readonly line: PlaceholderValue;
    };
    readonly OS9001: {
        readonly found: PlaceholderValue;
    };
    readonly OS9002: {
        readonly construct: PlaceholderValue;
    };
    readonly OS9003: {
        readonly name: PlaceholderValue;
    };
    readonly OS9004: {
        readonly found: PlaceholderValue;
    };
    readonly OS9005: {
        readonly name: PlaceholderValue;
        readonly line: PlaceholderValue;
    };
    readonly OS9006: {
        readonly argument: PlaceholderValue;
        readonly call: PlaceholderValue;
    };
    readonly OS9007: {
        readonly call: PlaceholderValue;
        readonly target: PlaceholderValue;
    };
    readonly OS9008: Record<string, never>;
    readonly OS9009: {
        readonly argument: PlaceholderValue;
        readonly call: PlaceholderValue;
    };
    readonly OS9010: {
        readonly call: PlaceholderValue;
    };
    readonly OS9011: {
        readonly operator: PlaceholderValue;
    };
    readonly OS9012: {
        readonly code: PlaceholderValue;
    };
}
