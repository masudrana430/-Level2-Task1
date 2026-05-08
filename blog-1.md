# Why `any` Is a Type Safety Hole and `unknown` Is Safer

## Introduction

TypeScript helps developers catch mistakes before running the code. But when we use `any`, we tell TypeScript to stop checking the value. This can create bugs. A safer option is `unknown`, because it forces us to check the type before using the value.

## Why `any` Is Unsafe

The `any` type allows any kind of value. It also allows any operation on that value.

```ts
let data: any = "Hello";

data.toUpperCase();
data.toFixed();
```

The first method works because `data` is a string. But `toFixed()` is a number method, so it will cause an error at runtime. TypeScript does not warn us because `data` is typed as `any`.

This is why `any` is called a type safety hole. It removes the main benefit of TypeScript.

## Why `unknown` Is Safer

The `unknown` type also accepts any value, but we cannot use the value directly without checking its type first.

```ts
let data: unknown = "Hello";

if (typeof data === "string") {
  data.toUpperCase();
}
```

Here, TypeScript allows `toUpperCase()` only after we confirm that `data` is a string.

## Type Narrowing

Type narrowing means checking a broad type and making it more specific.

Example:

```ts
function printValue(value: unknown): string {
  if (typeof value === "string") {
    return value.toUpperCase();
  }

  if (typeof value === "number") {
    return value.toString();
  }

  return "Unsupported value";
}
```

At first, `value` is `unknown`. After using `typeof`, TypeScript understands whether it is a string or a number.

## Conclusion

Using `any` makes TypeScript weaker because it disables type checking. Using `unknown` is safer because it forces proper type checking before using a value. Type narrowing helps us work with unpredictable data in a safe and clean way.
