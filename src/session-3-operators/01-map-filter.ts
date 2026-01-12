/**
 * Session 3: Transformation & Filtering
 * 
 * Operators are the powerhouse of RxJS. They allow you to transform, filter, 
 * and compose callbacks without a mess of nested loops or if-statements.
 * 
 * Key Operators:
 * - map: Transform each value (like Array.prototype.map)
 * - filter: Allow values to pass only if they meet a condition.
 */
import { of } from 'rxjs';
import { map, filter } from 'rxjs/operators';

console.log('--- 01-map-filter.ts ---');

// Operators are pure functions that transform data.
// We use .pipe() to chain them.

const nums$ = of(1, 2, 3, 4, 5);

const squaredOdds$ = nums$.pipe(
    // 1. Filter: Allow only odd numbers
    filter((n) => n % 2 !== 0),
    
    // 2. Map: Square the number
    map((n) => n * n)
);

squaredOdds$.subscribe((val) => console.log('Squared Odd:', val));
