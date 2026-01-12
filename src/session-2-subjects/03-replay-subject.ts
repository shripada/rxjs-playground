/**
 * Session 2: ReplaySubject
 * 
 * A variant of Subject that "records" values from the execution and replays 
 * them to new subscribers. You can specify how many to replay (buffer size).
 */
import { ReplaySubject } from 'rxjs';

console.log('--- 03-replay-subject.ts ---');

// ReplaySubject buffers the last N values and emits them to new subscribers
const chatHistory$ = new ReplaySubject<string>(3); // Keep last 3 messages

chatHistory$.next('User: Hello');
chatHistory$.next('System: Hi there');
chatHistory$.next('User: How are you?');
chatHistory$.next('System: I am a bot');

console.log('--- New User Joins Chat ---');

// Subscriber gets the last 3 messages
chatHistory$.subscribe((msg) => console.log('New User sees:', msg));

chatHistory$.next('User: Cool');
