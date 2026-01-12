import { interval } from 'rxjs';
import { take, filter, map } from 'rxjs/operators';

console.log('--- exercise.ts ---');

/**
 * Exercise: Building a Pipeline
 * 
 * Goal: Create a stream of numbers that:
 * 1. Emits every 100ms.
 * 2. Filters out odd numbers (keep only evens).
 * 3. Multiplies the remaining even numbers by 10.
 * 4. Takes only the first 5 resulting values and then completes.
 * 
 * Use the operators: interval, filter, map, take.
 */

const stream$ = interval(100);

// TODO: Implement the pipe
const result$ = stream$.pipe(
    // filter...
    // map...
    // take(5) ...
);

// result$.subscribe(...)
