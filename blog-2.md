# How Generics Help Build Reusable and Strictly Typed Code

## Introduction

Generics are an important feature in TypeScript. They allow us to write reusable functions, classes, and interfaces without losing type safety. Instead of writing the same logic again and again for different data types, we can write one flexible solution.

## Problem Without Generics

Suppose we want a function that returns the first item from an array.

```ts
function getFirstNumber(items: number[]): number {
  return items[0];
}

function getFirstString(items: string[]): string {
  return items[0];
}
```

This works, but the code is repeated. If we need the same logic for more types, we have to create more functions.

## Solution With Generics

Generics solve this problem by allowing the type to be passed as a placeholder.

```ts
function getFirstItem<T>(items: T[]): T {
  return items[0];
}
```

Now the same function can work with different types.

```ts
const firstNumber = getFirstItem([10, 20, 30]);
const firstName = getFirstItem(["Alice", "Bob", "Charlie"]);
```

TypeScript understands that `firstNumber` is a number and `firstName` is a string.

## Generics Keep Code Strictly Typed

Generics are reusable but still safe. TypeScript does not forget the original type.

```ts
function makeArray<T>(item: T): T[] {
  return [item];
}

const numbers = makeArray(100);
const names = makeArray("John");
```

Here, `numbers` becomes `number[]`, and `names` becomes `string[]`.

## Generic Constraints

Sometimes we want to make sure a generic type has a specific property.

```ts
function getName<T extends { name: string }>(person: T): string {
  return person.name;
}
```

This function only accepts objects that have a `name` property.

```ts
getName({ name: "Alice", age: 20 });
```

This keeps the function flexible but also safe.

## Conclusion

Generics help us write reusable code without giving up type safety. They reduce duplicate code and make functions more flexible. In TypeScript projects, generics are useful for building clean, reusable, and strictly typed solutions.
