# RxJS Learning Playground

Welcome to the **RxJS Learning Playground**! This repository is designed to help you master [RxJS (Reactive Extensions for JavaScript)](https://rxjs.dev/) using a hands-on approach. It follows a structured curriculum covering everything from basic Observables to complex Higher-Order Mapping and Error Handling.

This project is built using [Bun](https://bun.com), a fast all-in-one JavaScript runtime, making it easy to run TypeScript files directly without manual compilation steps.

## 🚀 Getting Started

### Prerequisites

- [Bun](https://bun.com) (v1.x or later)

### Installation

Clone the repository and install the dependencies:

```bash
bun install
```

## 🏃‍♂️ How to Run

Since this is a playground, you can run any individual TypeScript file directly using Bun. 

```bash
bun run src/path/to/file.ts
```

**Example:**
To run the creation operators example from Session 1:

```bash
bun run src/session-1-observables/02-creation-operators.ts
```

## 📚 Curriculum Structure

The codebase is organized into sessions, each focusing on a specific core concept of RxJS.

### [Session 1: Observables](./src/session-1-observables)
Introduction to the building blocks of RxJS.
- Creating Observables
- Subscribing and Unsubscribing
- Core Creation Operators

### [Session 2: Subjects](./src/session-2-subjects)
Understanding multicasting and state management.
- Subject vs Observable
- BehaviorSubject
- ReplaySubject & AsyncSubject

### [Session 3: Operators](./src/session-3-operators)
Transforming and filtering streams.
- Pipeable Operators
- Map, Filter, Tap
- Reducing operators

### [Session 4: Combination Operators](./src/session-4-combination)
Working with multiple streams.
- Merge, Concat
- CombineLatest, ForkJoin
- WithLatestFrom

### [Session 5: Higher-Order Observables](./src/session-5-higher-order)
Managing observables of observables (Flattening).
- MergeMap
- SwitchMap
- ConcatMap
- ExhaustMap

### [Session 6: Error Handling](./src/session-6-error-handling)
Strategies for handling errors in streams.
- CatchError
- Retry & RetryWhen
- Finalize

### [Session 7: Capstone Project](./src/session-7-capstone)
Putting it all together in a comprehensive exercise.

## 🛠 Technologies

- **RxJS 7+**
- **TypeScript**
- **Bun**

Happy Coding! 🚀
