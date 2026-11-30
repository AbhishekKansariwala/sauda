/** This build's package version. The release refuses to publish unless the tag, the manifest and this agree. */
export declare const VERSION = "0.9.0";
/**
 * The compiled program format this compiler emits.
 *
 * Deliberately not the package version. An engine written by somebody else
 * targets this number, and it moves only when the format does.
 */
export declare const COMPILED_FORMAT_VERSION = "1.1";
