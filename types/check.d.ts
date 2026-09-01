import type { FormControl, InputType } from "./types/types";

export type FunctionType = (...args: unknown[]) => unknown;

export type NaNType = number & { __brand: "NaN" };
export type Nullish = undefined | null;
export type Falsy = false | 0 | 0n | "" | Nullish | NaNType;

type TypeName =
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
  | "Nullish"
  | "Falsy"
  | "NaNType";

// DOM-specific types, kept out of TypeName's Or-chain product and given
// their own domain (see CheckDOM) so the two sets grow independently instead
// of compounding into one cubic union - see OrChainOf.
type DOMTypeName =
  | "Node"
  | "Element"
  | "HTML"
  | "SVG"
  | "Input"
  | "Dialog"
  | "File"
  | "FormControl"
  | "InputType";

type AnyTypeName = TypeName | DOMTypeName;

type TypeForName<T extends AnyTypeName> = T extends "String"
  ? string
  : T extends "Undefined"
    ? undefined
    : T extends "Null"
      ? null
      : T extends "Number"
        ? number
        : T extends "Boolean"
          ? boolean
          : T extends "BigInt"
            ? bigint
            : T extends "Symbol"
              ? symbol
              : T extends "Object"
                ? object
                : T extends "Date"
                  ? Date
                  : T extends "Function"
                    ? FunctionType
                    : T extends "Array"
                      ? unknown[]
                      : T extends "IterableObj"
                        ? Iterable<unknown>
                        : T extends "Nullish"
                          ? Nullish
                          : T extends "Falsy"
                            ? Falsy
                            : T extends "Node"
                              ? Node
                              : T extends "Element"
                                ? Element
                                : T extends "HTML"
                                  ? HTMLElement
                                  : T extends "SVG"
                                    ? SVGElement
                                    : T extends "Input"
                                      ? HTMLInputElement
                                      : T extends "Dialog"
                                        ? HTMLDialogElement
                                        : T extends "File"
                                          ? File
                                          : T extends "FormControl"
                                            ? FormControl
                                            : T extends "InputType"
                                              ? InputType
                                              : T extends "NaNType"
                                                ? NaNType
                                                : never;

// Strips one trailing "s" if doing so lands on a real TypeName, e.g.
// "Strings" -> "String". Lets "are" chains accept a pluralized spelling.
type NormalizeTypeName<S extends string> = S extends AnyTypeName
  ? S
  : S extends `${infer Base}s`
    ? Base extends AnyTypeName
      ? Base
      : S
    : S;

type ParseTypeExpression<S extends string> =
  S extends `${infer Left}Or${infer Right}`
    ? ParseTypeExpression<Left> | ParseTypeExpression<Right>
    : NormalizeTypeName<S> extends AnyTypeName
      ? TypeForName<NormalizeTypeName<S>>
      : never;

// Strips a leading prefix ("is"/"are") and parses what's left as a type
// expression, e.g. "isStringOrNumber" -> ParseTypeExpression<"StringOrNumber">.
type ExpressionType<
  K extends string,
  Prefix extends string,
> = K extends `${Prefix}${infer Expression}`
  ? ParseTypeExpression<Expression>
  : never;

// Keys with up to two "Or"s (three chained types) get precise type-guard
// typing; longer chains still work at runtime but fall back to the plain
// boolean-predicate index signature.
type OrChainOf<T extends string> = T | `${T}Or${T}` | `${T}Or${T}Or${T}`;

// Every slot in the chain spelled consistently: all-bare (e.g.
// "StringOrNumber") or all-plural (e.g. "StringsOrNumbers"). Mixed spellings
// within one chain (e.g. "StringOrNumbers") still resolve fine at runtime and
// via ExpressionType, they just don't get a precise/mandatory Check key -
// letting each slot independently be bare-or-plural (T | `${T}s`) would make
// OrChainOf's cross product 8x bigger at three chained types and blow past
// TS's "type too complex" ceiling.
type AreChainOf<T extends string> = OrChainOf<T> | OrChainOf<`${T}s`>;

export type BaseIsCheck = (val: unknown) => boolean;
export type BaseAreCheck = (vals: Iterable<unknown>) => boolean;

type CheckFor<T extends AnyTypeName> = {
  [K in `is${OrChainOf<T>}`]: (
    value: unknown,
  ) => value is ExpressionType<K, "is">;
} & {
  [K in `are${AreChainOf<T>}`]: (
    vals: Iterable<unknown>,
  ) => vals is ExpressionType<K, "are">[];
} & {
  [key: `are${string}`]: BaseAreCheck | undefined;
} & {
  [key: string]: BaseIsCheck | undefined;
};

export type Check = CheckFor<TypeName>;
export type CheckDOM = CheckFor<DOMTypeName>;
