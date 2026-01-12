/**
 * Session 5: Higher-Order Mapping
 * 
 * "Higher-Order" Observables are Observables that emit *other* Observables.
 * Mappers like `mergeMap` and `concatMap` flatten these inner Observables into 
 * a single stream of values.
 * 
 * - mergeMap: Parallel. Fire and forget. Order not guaranteed.
 * - concatMap: Sequential. Wait for previous to complete. Order guaranteed.
 */
import { of, timer } from 'rxjs';
import { mergeMap, concatMap, map, delay } from 'rxjs/operators';

console.log('--- 01-flattening.ts ---');

// We have an "Outer" Observable emitting IDs.
// For each ID, we want to fetch data (the "Inner" Observable).
const ids$ = of(1, 2, 3);

const getData = (id: number) => {
    // Simulates an async request that takes random time
    const delayTime = Math.random() * 2000; 
    return timer(delayTime).pipe(map(() => `Data for ${id} (took ${Math.floor(delayTime)}ms)`));
};

// 1. mergeMap: Subscribe to all inner observables immediately (Parallel).
// Output order is not guaranteed.
console.log('--- mergeMap (Parallel) ---');
ids$.pipe(
    mergeMap(id => getData(id))
).subscribe(val => console.log('mergeMap:', val));

// 2. concatMap: Wait for current inner observable to complete before forcing the next (Sequential).
// Output order IS guaranteed.
console.log('--- concatMap (Sequential) ---');
ids$.pipe(
    // We add a slight delay to start so mergeMap logs don't mix too confusingly, 
    // although they will mix in the console.
    delay(3000), 
    concatMap(id => getData(id))
).subscribe(val => console.log('concatMap:', val));
