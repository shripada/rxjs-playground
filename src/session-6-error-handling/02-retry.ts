/**
 * Session 6: Resiliency (retry)
 * 
 * `retry(n)` intercepts an Error and simply RESUBSCRIBES to the source Observable 
 * n times. If it still fails after n retries, the error propagates.
 * 
 * Useful for flaky network connections.
 */
import { Observable, of } from 'rxjs';
import { retry, map, catchError } from 'rxjs/operators';

console.log('--- 02-retry.ts ---');

let attempts = 0;

const flakyRadio$ = new Observable<string>(subscriber => {
    attempts++;
    console.log(`Radio: Attempt ${attempts}`);
    
    if (attempts <= 2) {
        subscriber.error(new Error('Static interference'));
    } else {
        subscriber.next('Clear signal! Music playing.');
        subscriber.complete();
    }
});

console.log('--- Subscribing with retry(2) ---');
attempts = 0;

// retry(N) will resubscribe to the source N times if it errors.
flakyRadio$.pipe(
    retry(3), // Try up to 3 more times (total 4 attempts)
    catchError(err => of('Radio broken, silence.'))
).subscribe(val => console.log('Output:', val));
