/**
 * Session 6: Error Handling (catchError)
 * 
 * In RxJS, an Error notification stops the stream. It's fatal.
 * `catchError` allows you to intercept that error and return a NEW Observable 
 * to replace the broken one.
 */
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

console.log('--- 01-catchError.ts ---');

// Creating a stream that fails
const failingHttp$ = new Observable(subscriber => {
    console.log('HTTP: Request started...');
    subscriber.next('Partial data');
    subscriber.error(new Error('500 Server Error'));
});

// Handling the error
console.log('--- Subscribing with catchError ---');
failingHttp$.pipe(
    map(data => `Processed ${data}`),
    
    // catchError must return a NEW Observable (fallback)
    // The main stream completes after this (it doesn't "resume" the original one).
    catchError(err => {
        console.error(`Caught error: ${err.message}`);
        return of('Fallback cached data');
    })
).subscribe({
    next: val => console.log('Next:', val),
    error: err => console.log('App Error:', err), // This won't run because we caught it
    complete: () => console.log('App Complete')
});
