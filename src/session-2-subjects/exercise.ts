import { BehaviorSubject } from 'rxjs';

console.log('--- exercise.ts ---');

/**
 * Exercise: Simple State Store
 * 
 * Goal: Create a centralized Service that manages a numeric `count` state.
 * 
 * Requirements:
 * 1. Use a `BehaviorSubject` internally to hold the state.
 * 2. Expose a public `count$` Observable so components can listen to changes.
 * 3. Expose `increment()` and `decrement()` methods to update the state.
 * 
 * Why? This pattern (Service + Observable) is the foundation of state management in Angular and React (via hooks).
 */

class CounterService {
    // TODO: Create a BehaviorSubject to hold the state. Initialize with 0.
    // private _state$ = ...
    
    // TODO: Expose it as a read-only Observable (optional, but good practice)
    // get count$() { return ... }
    
    increment() {
        // TODO: Update state
    }
    
    decrement() {
        // TODO: Update state
    }
}

const myService = new CounterService();

// Test it:
// myService.count$.subscribe(val => console.log('Component 1:', val));
// myService.increment();
// myService.count$.subscribe(val => console.log('Component 2:', val));
