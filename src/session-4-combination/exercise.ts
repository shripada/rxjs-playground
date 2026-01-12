import { combineLatest, Subject } from 'rxjs';
import { map } from 'rxjs/operators';

console.log('--- exercise.ts ---');

/**
 * Exercise: Form Validation (CombineLatest)
 * 
 * Goal: Create a reactive form validator.
 * 
 * 1. Create two Subjects: `username$` and `password$`.
 * 2. Combine them to produce a boolean `isValid$` signal.
 * 3. Validation Logic: 
 *    - Valid if: Username exists (not empty) AND Password length > 5.
 * 
 * Use `combineLatest` to ensure you always check the *latest* values from both fields.
 */

const username$ = new Subject<string>();
const password$ = new Subject<string>();

const isValid$ = combineLatest([username$, password$]).pipe(
    // map(([user, pass]) => ... )
);

// isValid$.subscribe(...)

// Test scenarios:
// username$.next('alice'); // nothing happens (waiting for password)
// password$.next('123');   // -> false
// password$.next('123456');// -> true
