/**
 * Session 1: Creation Operators
 * 
 * RxJS provides handy functions to create Observables from common data sources
 * instead of using `new Observable` manually every time.
 */
import { of, from, timer, interval } from 'rxjs';

console.log('--- 02-creation-operators.ts ---');

// 1. of: Emits a sequence of values and then completes.
console.log('--- of example ---');
const nums$ = of(1, 2, 3, 4, 5);
nums$.subscribe((val) => console.log('of:', val));

// 2. from: Converts an Array, Promise, or Iterable into an Observable.
console.log('--- from example (Array) ---');
const fruits$ = from(['Apple', 'Banana', 'Cherry']);
fruits$.subscribe((val) => console.log('from array:', val));

console.log('--- from example (Promise) ---');
const promise$ = from(new Promise((resolve) => setTimeout(() => resolve('Promise Resolved!'), 500)));
promise$.subscribe((val) => console.log('from promise:', val));

// 3. interval: Emits incremental numbers periodically (infinite).
console.log('--- interval example (starts in 1s) ---');
const interval$ = interval(1000); // emits 0, 1, 2... every 1000ms
const sub = interval$.subscribe((val) => console.log(`interval: ${val}`));

// 4. timer: Emits once or periodically after a delay.
console.log('--- timer example (fires after 2000ms) ---');
const timer$ = timer(2000);
timer$.subscribe({
    next: (val) => console.log(`timer: ${val}`),
    complete: () => console.log('timer: complete')
});

// Cleanup for infinite interval after 5 seconds so the process can exit
setTimeout(() => {
    console.log('Unsubscribing from interval...');
    sub.unsubscribe();
}, 5500);
