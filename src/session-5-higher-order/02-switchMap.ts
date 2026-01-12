/**
 * Session 5: The SwitchMap
 * 
 * `switchMap` is the most popular flattening operator (and often the safest).
 * 
 * Behavior: On new emission, it UNSUBSCRIBES (cancels) the current inner Observable 
 * and subscribes to the new one.
 * 
 * Use case: Auto-complete, Search, any async action where "latest wins".
 */
import { fromEvent, interval, timer } from 'rxjs';
import { switchMap, map, tap, take } from 'rxjs/operators';

console.log('--- 02-switchMap.ts ---');

// switchMap: If a new value arrives from Outer, UNSUBSCRIBE from the current Inner.
// "Switch" to the new one.
// Perfect for: Search implementation, cancellation.

// Simulation: User typing. 
// We simulate keystrokes emitting every 200ms
const userTyping$ = timer(0, 200).pipe(
    take(5), 
    map(i => `Term ${i}`)
);

const searchApi = (term: string) => {
    console.log(`API called for: ${term}`);
    // API takes 500ms
    return timer(500).pipe(
        map(() => `Result for ${term}`)
    );
};

console.log('--- switchMap simulation ---');

userTyping$.pipe(
    tap(term => console.log(`User typed: ${term}`)),
    switchMap(term => searchApi(term))
).subscribe(result => console.log('Received:', result));

// Outcome expected:
// User typed: Term 0 -> API called (starts waiting 500ms)
// User typed: Term 1 (at 200ms) -> Switch happening! Unsubscribe from Term 0 request. Call Term 1.
// ...
// Only the last one (Term 4) completes if they come fast enough.
