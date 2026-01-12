/**
 * Session 4: Combination Operators (Flattening Strategy 1)
 * 
 * When we have multiple Observables, we often need to coordinate them.
 * 
 * - merge: "OR" logic. Emits when ANY source emits. Order is arrival time.
 * - concat: "Sequential" logic. Subscribes to the 1st, waits for complete, then 2nd.
 */
import { merge, concat, interval, of } from 'rxjs';
import { map, take } from 'rxjs/operators';

console.log('--- 01-merge-concat.ts ---');

const timer1$ = interval(1000).pipe(map(v => `Timer1: ${v}`), take(3));
const timer2$ = interval(500).pipe(map(v => `Timer2: ${v}`), take(6));

// 1. Merge: Subscribers receive values from ALL observables as they arrive (interleaved).
console.log('--- MERGE START ---');
const merged$ = merge(timer1$, timer2$);
// merged$.subscribe(val => console.log(val)); 
// Uncomment above to see merge. It connects to both immediately.

// 2. Concat: Subscribes to the first, waits for it to COMPLETE, then subscribes to the next.
console.log('--- CONCAT START ---');
const concat$ = concat(
    of('First', 'Second'), 
    interval(1000).pipe(take(2), map(v => `Delayed ${v}`)),
    of('Third', 'Fourth')
);

concat$.subscribe(val => console.log('Concat:', val));
