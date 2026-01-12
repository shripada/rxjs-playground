/**
 * Session 4: Combination Operators (Synchronization)
 * 
 * - forkJoin: "Promise.all" equivalent. Waits for ALL sources to COMPLETE, then emits last values.
 * - combineLatest: Emits whenever ANY source emits (after all have emitted at least once), 
 *   giving you the latest value from EACH.
 */
import { combineLatest, forkJoin, of, timer } from 'rxjs';
import { map } from 'rxjs/operators';

console.log('--- 02-combineLatest-forkJoin.ts ---');

// 1. forkJoin: Waits for ALL to complete, then emits the last values as an array.
// Great for parallel HTTP requests where you need all results.
console.log('--- forkJoin ---');

const user$ = timer(500).pipe(map(() => ({ id: 1, name: 'Alice' })));
const settings$ = timer(1000).pipe(map(() => ({ theme: 'dark' })));

forkJoin([user$, settings$]).subscribe(([user, settings]) => {
    console.log('forkJoin result:', { user, settings });
});

// 2. combineLatest: Emits when ANY Observable emits, providing the latest value from EACH.
// Requirements: All observables must emit at least once.
console.log('--- combineLatest ---');

const color$ = of('red', 'blue'); // Emits red immediately, then blue immediately
// Wait! 'of' is too fast, let's use async sources for demonstration.
// Or just let it run. Since 'of' is synchronous, combineLatest will only see the last value ('blue') 
// for the first emission of the other stream if we aren't careful?
// Actually 'combineLatest' waits for all to have at least one value.

// Let's use async timing
const temp$ = timer(1000, 1000).pipe(map(i => `${70 + i}F`)); // 70F, 71F...
const humidity$ = timer(2000, 1000).pipe(map(i => `${40 + i * 5}%`)); // 40%, 45%...

// Combine them. 
// Note: This process will keep running.
const subscription = combineLatest([temp$, humidity$]).subscribe(([temp, humidity]) => {
    console.log(`Weather: ${temp}, ${humidity}`);
});

// kill after 5s
setTimeout(() => subscription.unsubscribe(), 5000);
