/**
 * Session 2: The Subject
 * 
 * A Subject is a special type of Observable that is also an Observer.
 * Unlike standard Observables (which are unicast), Subjects are MULTICAST.
 * This means multiple observers see the SAME execution path.
 */
import { Subject } from 'rxjs';

console.log('--- 01-subject.ts ---');

// 1. Create a Subject
// A Subject is both an Observable AND an Observer.
const subject$ = new Subject<number>();

// 2. Subscribe "Observer A"
subject$.subscribe({
    next: (val) => console.log('Observer A:', val)
});

// 3. Emit values
// We can push values into the stream!
subject$.next(1);
subject$.next(2);

// 4. Subscribe "Observer B" (Late subscriber)
// B only sees values emitted AFTER it subscribes
subject$.subscribe({
    next: (val) => console.log('Observer B:', val)
});

subject$.next(3);
subject$.next(4);
