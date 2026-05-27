---
title: "Getting Started with TypeScript Generics"
date: 2026-03-22
tags: ["TypeScript", "JavaScript", "Fundamentals"]
excerpt: "Learn how TypeScript generics help you write flexible, reusable code while maintaining type safety. From basic syntax to advanced patterns."
---

## What are Generics?

Generics allow you to write functions, classes, and types that work with any data type while preserving type information.

## Basic Syntax

```ts
function identity<T>(arg: T): T {
  return arg
}

const num = identity(42)       // type: number
const str = identity('hello')  // type: string
```

TypeScript infers the type argument from the value you pass in.

## Generic Constraints

Use `extends` to constrain what types are accepted:

```ts
function getLength<T extends { length: number }>(arg: T): number {
  return arg.length
}

getLength('hello')   // OK
getLength([1, 2, 3]) // OK
getLength(123)       // Error!
```

## Generic Interfaces

```ts
interface ApiResponse<T> {
  data: T
  status: number
  message: string
}

type UserResponse = ApiResponse<User>
type PostResponse = ApiResponse<Post[]>
```

## Utility Types

TypeScript provides built-in utility types that leverage generics:

```ts
type PartialUser = Partial<User>      // all optional
type ReadonlyUser = Readonly<User>     // all readonly
type UserKeys = keyof User             // "id" | "name" | "email"
type PickName = Pick<User, 'name'>     // { name: string }
```

## Key Takeaways

- Generics preserve type information across function boundaries
- Use constraints to limit what types are accepted
- Combine with utility types for powerful type transformations
- Generic inference often eliminates the need for explicit type arguments
