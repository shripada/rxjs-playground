/**
 * Session 3: Utility Operators (Side Effects)
 * 
 * - tap: Used to perform side-effects (logging, analytics) without affecting the stream.
 *        It passes the value through unchanged.
 */
import { of } from 'rxjs';
import { map, tap } from 'rxjs/operators';

console.log('--- 02-tap.ts ---');

// tap is for side-effects! 
// It does NOT change the stream values.
// Great for debugging (logging) or external actions.

of('A', 'B', 'C').pipe(
    tap((val) => console.log(`Step 1 (Original): ${val}`)),
    
    map((val) => val.toLowerCase()),
    
    tap((val) => console.log(`Step 2 (Lowercase): ${val}`)),
    
    map((val) => `Hello ${val}`),
).subscribe((final) => console.log(`Final: ${final}`));
