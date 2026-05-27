---
title: "Understanding JavaScript Closures"
date: 2026-04-28
tags: ["JavaScript", "Fundamentals"]
excerpt: "Deep dive into closures — one of JavaScript's most powerful and often misunderstood features. Learn how they work and when to use them."
---

## What is a Closure?

A closure is a function that retains access to its lexical scope, even when the function is executed outside that scope.

## Simple Example

```js
function createCounter() {
  let count = 0
  return function() {
    count++
    return count
  }
}

const counter = createCounter()
console.log(counter()) // 1
console.log(counter()) // 2
```

The inner function "closes over" the `count` variable, keeping it alive between calls.

## Practical Uses

### 1. Data Privacy

Closures can create private variables that can't be accessed from outside:

```js
function createPerson(name) {
  return {
    getName: () => name,
    setName: (newName) => { name = newName }
  }
}
```

### 2. Partial Application

```js
function multiply(a) {
  return function(b) {
    return a * b
  }
}

const double = multiply(2)
console.log(double(5)) // 10
```

### 3. Event Handlers

Closures are everywhere in event-driven code, helping capture state for callbacks.

## The Classic Loop Gotcha

```js
// Problem: all console.logs print 3
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100)
}

// Fix with let (block scope)
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100)
}
```

## Memory Considerations

Closures keep references to their outer scope, which can prevent garbage collection. Be mindful when creating closures inside loops or long-lived objects.
