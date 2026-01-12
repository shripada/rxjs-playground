import { of, timer } from 'rxjs';
import { concatMap, map } from 'rxjs/operators';

console.log('--- exercise.ts ---');

/**
 * Exercise: Sequential Fetching
 * 
 * Goal: You have a list of User IDs. You must fetch their details ONE BY ONE.
 * The next fetch should only start after the previous one completes.
 * 
 * Input: `of(101, 102, 103)`
 * Required Operator: `concatMap` (because it respects queue order).
 */

const userIds$ = of(101, 102, 103);

const fetchUser = (id: number) => {
    return timer(500).pipe(map(() => `Details for ${id}`));
};

// TODO: Use correct flattening operator
const result$ = userIds$.pipe(
    // ...
);

// result$.subscribe(...)
