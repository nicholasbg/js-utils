export type BaseCheck = (val: unknown) => boolean;

export type BaseAreCheck = (vals: Iterable<unknown>) => boolean;

export type FunctionType = (...args: unknown[]) => unknown;

export type TypeName =
  | "String"
  | "Number"
  | "Boolean"
  | "BigInt"
  | "Symbol"
  | "Function"
  | "Object"
  | "Array"
  | "Date"
  | "IterableObj"
  | "Null"
  | "Undefined"
  | "Nullish";

export type TypeForName<T extends TypeName> = T extends "String"
  ? string
  : T extends "Number"
    ? number
    : T extends "Boolean"
      ? boolean
      : T extends "BigInt"
        ? bigint
        : T extends "Symbol"
          ? symbol
          : T extends "Function"
            ? FunctionType
            : T extends "Object"
              ? object
              : T extends "Array"
                ? unknown[]
                : T extends "Date"
                  ? Date
                  : T extends "IterableObj"
                    ? Iterable<unknown>
                    : T extends "Null"
                      ? null
                      : T extends "Undefined"
                        ? undefined
                        : T extends "Nullish"
                          ? null | undefined
                          : never;

export type ParseTypeExpression<S extends string> =
  S extends `${infer Left}Or${infer Right}`
    ? ParseTypeExpression<Left> | ParseTypeExpression<Right>
    : NormalizeTypeName<S> extends TypeName
      ? TypeForName<NormalizeTypeName<S>>
      : never;

// Strips one trailing "s" if doing so lands on a real TypeName, e.g.
// "Strings" -> "String". Lets "are" chains accept a pluralized spelling.
type NormalizeTypeName<S extends string> = S extends TypeName
  ? S
  : S extends `${infer Base}s`
    ? Base extends TypeName
      ? Base
      : S
    : S;

export type PredicateType<K extends string> = K extends `is${infer Expression}`
  ? ParseTypeExpression<Expression>
  : never;

export type TypePredicate<K extends string> = (
  value: unknown,
) => value is PredicateType<K>;

export type ArePredicateType<K extends string> =
  K extends `are${infer Expression}` ? ParseTypeExpression<Expression> : never;

export type AreTypePredicate<K extends string> = (
  vals: Iterable<unknown>,
) => vals is ArePredicateType<K>[];

// Keys with up to two "Or"s (three chained types) get precise type-guard
// typing; longer chains still work at runtime but fall back to the plain
// boolean-predicate index signature.
type OrChain =
  | TypeName
  | `${TypeName}Or${TypeName}`
  | `${TypeName}Or${TypeName}Or${TypeName}`;

export type ValidKey = `is${OrChain}`;

// Each type name in an "are" chain may optionally be pluralized (e.g.
// "areStrings", "areStringsOrBooleansOrNumbers"), since "are" implies
// multiple values. Mirrors `OrChain` above, capped at three chained types
// for the same reason; longer chains fall back to the untyped index
// signature below but still work at runtime (see `lookupChecker` in
// check.ts).
type TypeNamePlural = `${TypeName}s`;
type TypeNamePluralizable = TypeName | TypeNamePlural;

type AreOrChain =
  | TypeNamePluralizable
  | `${TypeNamePluralizable}Or${TypeNamePluralizable}`
  | `${TypeNamePluralizable}Or${TypeNamePluralizable}Or${TypeNamePluralizable}`;

export type AreValidKey = `are${AreOrChain}`;

export type Check = {
  [K in ValidKey]: TypePredicate<K>;
} & {
  [K in AreValidKey]: AreTypePredicate<K>;
} & {
  [key: `are${string}`]: BaseAreCheck | undefined;
} & {
  [key: string]: BaseCheck | undefined;
};
