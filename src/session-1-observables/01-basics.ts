import { Observable } from 'rxjs';

/**
 * Session 1: The Basics
 * 
 * This file demonstrates the fundamental building block of RxJS: The Observable.
 * 
 * Concepts covered:
 * 1. creating an Observable with `new Observable`.
 * 2. Understanding the "Subscriber Function" (the logic inside the Observable).
 * 3. Subscribing to receive values (Observer).
 * 4. Teardown logic (what happens when we unsubscribe).
 */
console.log('--- 01-basics.ts ---');

// 1. Creating an Observable from scratch
// The function passed to constructor is THE "Blueprint".
// It runs *every time* someone subscribes.
// It receives a "subscriber" object which we use to talk to the listener.
const myObservable$ = new Observable<string>((subscriber) => {
  console.log('Observable: Execution started');
  
  subscriber.next('Alice');
  subscriber.next('Bob');
  
  setTimeout(() => {
    subscriber.next('Charlie (delayed)');
    // subscriber.error(new Error('Something went wrong!')); // Uncomment to test errors
    subscriber.complete();
  }, 1000);
  
  // Teardown logic (optional)
  return () => {
    console.log('Observable: Teardown (cleanup)');
  };
});

// 2. Subscribing to the Observable
console.log('App: Subscribing...');

myObservable$.subscribe({
  next: (value) => console.log(`Observer: Received next -> ${value}`),
  error: (err) => console.error(`Observer: Received error -> ${err.message}`),
  complete: () => console.log('Observer: Completed'),
});

console.log('App: Subscription called');

// 3. Demonstrating Unsubscription
console.log('\nApp: Starting Unsubscription Demo...');
const subscription2 = myObservable$.subscribe({
  next: (val) => console.log(`Observer 2: Received -> ${val}`),
});

setTimeout(() => {
  console.log('App: Unsubscribing Observer 2');
  subscription2.unsubscribe();
}, 500);
