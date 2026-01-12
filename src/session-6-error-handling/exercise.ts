import { Observable, of } from 'rxjs';
import { catchError, retry } from 'rxjs/operators';

console.log('--- exercise.ts ---');

/**
 * Exercise: The Robust Wrapper
 * 
 * Goal: Create a "smart" request wrapper that is fault-tolerant.
 * 
 * Steps:
 * 1. Execute an API request (Observable).
 * 2. If it fails, retry immediately (up to 2 times).
 * 3. If it STILL fails, catch the error and return a safe fallback value 
 *    (e.g., "Default User") instead of crashing.
 */

const apiRequest$ = new Observable(sub => {
    console.log('API calling...');
    sub.error(new Error('Network Down'));
});

// TODO: Pipe logic
const robustRequest$ = apiRequest$.pipe(
    // retry...
    // catchError...
);

// robustRequest$.subscribe(...)
