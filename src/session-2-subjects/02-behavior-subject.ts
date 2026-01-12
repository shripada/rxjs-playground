/**
 * Session 2: BehaviorSubject
 * 
 * A variant of Subject that requires an initial value and emits its current value 
 * to new subscribers .
 * 
 * Use cases: State Management, Form values, Configuration settings.
 */
import { BehaviorSubject } from 'rxjs';

console.log('--- 02-behavior-subject.ts ---');

// 1. BehaviorSubject requires an initial value
// It always holds the "current" value.
const configState$ = new BehaviorSubject<{ theme: string }>({ theme: 'light' });

// 2. Observer A gets the initial value immediately upon subscription
configState$.subscribe((val) => console.log('Observer A:', val));

// 3. Update the state
console.log('--- Updating state to dark mode ---');
configState$.next({ theme: 'dark' });

// 4. Observer B subcribes late
// It IMMEDIATELY receives the latest value ('dark')
console.log('--- Observer B subscribes ---');
configState$.subscribe((val) => console.log('Observer B:', val));

// 5. Update again
configState$.next({ theme: 'blue' });

// Use case: State management stores (Redux-like), Form values, Current User, etc.
