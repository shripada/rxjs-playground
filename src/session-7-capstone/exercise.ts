import { Subject, interval, merge } from 'rxjs';
import { map, scan } from 'rxjs/operators';

console.log('--- exercise.ts ---');

/**
 * Exercise: Live Chat Room
 * 
 * Goal: Simulate a chat room that merges user messages with system notifications.
 * 
 * Steps:
 * 1. Create a `messages$` Subject for new incoming messages.
 * 2. Create a `systemNotifications$` Observable that emits a "Someone joined" message 
 *    periodically (e.g., every 3 seconds).
 * 3. Merge them into a single `chat$` stream.
 * 4. Scan Buffer: We want to show the LAST 5 messages on screen at all times.
 *    Use `scan` to accumulate value into an array, keeping only the last 5.
 */

// const messages$ = ...
// const system$ = ...

// const chat$ = merge(messages$, system$).pipe(
//     scan((acc, curr) => {
//        // Limit acc to 5 items
//        return [...acc, curr].slice(-5);
//     }, [] as string[])
// );

// chat$.subscribe(history => console.clear() + console.log(history));
