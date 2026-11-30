/**
 * The types of language.md section 5, as the checker holds them.
 *
 * An annotation is syntax and has a span; this is the checker's answer, it has
 * no position, and it exists for expressions nobody annotated. The two are
 * separate for that reason and `ast/annotations.ts` says the same thing from
 * the other side.
 *
 * Three things about this model are worth knowing before reading anything that
 * uses it.
 *
 * `none` is a member of every type (section 6), so it is a type here and it
 * satisfies every other one. That is why a first assignment of `none` fixes
 * nothing: there is no information in it to fix a name's type with.
 *
 * A series is a wrapper rather than a flag, and broadcast (section 5.2) makes
 * `T` and `series T` interchangeable at every boundary, so nothing outside this
 * file compares two types by identity.
 *
 * `unknown` is what an expression has after a diagnostic was already reported
 * about it. It satisfies everything and everything satisfies it, so one mistake
 * produces one diagnostic instead of one per operator above it.
 */
/** The scalar types, which are the ones an array may hold and a `var` may take. */
export declare const VALUE_KINDS: readonly ["number", "string", "bool", "color"];
export type ValueKind = (typeof VALUE_KINDS)[number];
/** The runtime object types of language.md 5.4. */
export declare const OBJECT_KINDS: readonly ["line", "label", "box", "polyline", "table"];
export type ObjectKind = (typeof OBJECT_KINDS)[number];
/** The declaration handle types of language.md 5.4. */
export declare const HANDLE_KINDS: readonly ["plot", "fill", "level"];
export type HandleKind = (typeof HANDLE_KINDS)[number];
export type Type = {
    readonly kind: ValueKind;
} | {
    readonly kind: 'none';
} | {
    readonly kind: 'series';
    readonly element: Type;
} | {
    readonly kind: 'array';
    readonly element: Type;
} | {
    readonly kind: 'handle';
    readonly handle: HandleKind;
} | {
    readonly kind: 'object';
    readonly object: ObjectKind;
}
/**
 * The object kinds one parameter accepts, and nothing else.
 *
 * `draw.setFrom` moves the first anchor of a line or of a box, and neither a
 * single object type nor `any` says that: the first is too narrow to write
 * and the second takes a label, a number and everything else, which is how a
 * setter applied to the wrong object came to compile, run on every bar and
 * draw nothing with nothing reported.
 *
 * It is a set of object kinds rather than a union of arbitrary types because
 * a set is what the eleven signatures that need it mean, and nothing else in
 * version 1 needs more. A general union would have to answer what it means
 * for a series, an array element and a name's type, and no entry is asking.
 * This type therefore appears in a library signature and never as the type of
 * an expression, so nothing downstream has to hold one.
 */
 | {
    readonly kind: 'objects';
    readonly objects: readonly ObjectKind[];
}
/** The absence of a result. Not a type a name can hold; see language.md 5.1. */
 | {
    readonly kind: 'nothing';
}
/**
 * A stand-in inside a library signature, and nowhere else.
 *
 * `element(arr, i)` returns whatever `arr` holds and `orElse(x, fallback)`
 * returns whatever it was given. Both are one signature over many types, and
 * the call site binds the stand-in to a real type before anything downstream
 * sees it, so no expression is ever left with one of these as its type.
 */
 | {
    readonly kind: 'variable';
    readonly name: string;
}
/** Already reported about. Satisfies everything, so mistakes do not cascade. */
 | {
    readonly kind: 'unknown';
};
export declare const NUMBER: Type;
export declare const STRING: Type;
export declare const BOOL: Type;
export declare const COLOR: Type;
export declare const NONE: Type;
export declare const NOTHING: Type;
export declare const UNKNOWN: Type;
export declare function seriesOf(element: Type): Type;
export declare function arrayOf(element: Type): Type;
export declare function handleType(handle: HandleKind): Type;
export declare function objectType(object: ObjectKind): Type;
/** The set of object kinds a parameter accepts, for a signature that takes two. */
export declare function objectsType(objects: readonly ObjectKind[]): Type;
/** The value behind a series, and the type itself when it is not one. */
export declare function elementOf(type: Type): Type;
export declare function isSeries(type: Type): boolean;
export declare function isHandle(type: Type): boolean;
export declare function isDefinite(type: Type): boolean;
/**
 * The type as a reader sees it in a message.
 *
 * Every OS2003, OS2012 and OS3011 puts one of these in front of somebody, so
 * the spelling is the spelling of the specification's own tables rather than an
 * internal tag: `series number`, not `series(number)`.
 */
export declare function typeText(type: Type): string;
/**
 * Whether two types are the same once broadcast is taken into account.
 *
 * Broadcast (language.md 5.2) changes no value, so `number` and `series number`
 * are the same type to every rule in the language that asks whether two things
 * mix. The series-ness survives in the result, which is what `join` is for.
 */
export declare function sameType(left: Type, right: Type): boolean;
/**
 * Whether a value of `from` may stand where `to` is wanted.
 *
 * `none` is accepted everywhere a value is, because it is a member of every
 * type. `nothing` is accepted nowhere, because a call that draws rather than
 * computing has no result to stand anywhere: that case is OS2003.
 */
export declare function accepts(to: Type, from: Type): boolean;
/**
 * Whether two types may stand beside each other.
 *
 * This is `sameType` with the rule of language.md 6 added: `none` is a member
 * of every type, so an arm of a ternary, a `case` value or an operand of `==`
 * that is absent mixes with anything. It is the test every rule that compares
 * two written expressions uses, and `sameType` is the narrower question of
 * whether two definite types are the same one.
 */
export declare function compatible(left: Type, right: Type): boolean;
/**
 * The type of a place that holds both, with series-ness carried across.
 *
 * A name assigned a plain number on one line and a series number on another
 * holds a series number, because a bar where the plain value was written is a
 * bar of the series. `none` never decides the answer, which is the rule of
 * language.md 10.1 stated once, here, for every caller.
 */
export declare function join(left: Type, right: Type): Type;
/** Whether this type may be an array element, language.md 14.1. OS2019 otherwise. */
export declare function canBeArrayElement(type: Type): boolean;
