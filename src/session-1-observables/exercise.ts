import { Observable } from 'rxjs';

console.log('--- exercise.ts ---');

/**
 * Exercise 1: Manual Countdown
 * 
 * Goal: Create a custom Observable that mimics a rocket launch countdown.
 * 
 * Requirements:
 * 1. The Observable should take a `start` number (e.g., 5).
 * 2. Emits that number immediately.
 * 3. Decrements and emits every 1 second.
 * 4. When it reaches 0, emit "Liftoff!" and then COMPLETE.
 * 5. Ensure that if the user unsubscribes early, the interval is cleared!
 */


function createCountdown(start: number): Observable<number | string> {
    return new Observable((subscriber) => {
        // TODO: Implement the countdown logic here using setInterval or setTimeout
        // Remember to handle the cleanup function!
        
        let count = start;
        // Hint:
        // subscriber.next(count);
        
        // Return a cleanup function
        return () => {
            // clear interval here
        };
    });
}

// Consuming the countdown
const countdown$ = createCountdown(5);

const subscription = countdown$.subscribe({
    next: (val) => console.log('Countdown:', val),
    complete: () => console.log('Done!'),
});

// Optional: Unsubscribe early to test cleanup
// setTimeout(() => subscription.unsubscribe(), 3500);
