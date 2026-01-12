import { Observable, interval, of, Subject } from 'rxjs';
import { switchMap, map, retry, catchError, tap, finalize } from 'rxjs/operators';

console.log('--- stock-ticker.ts ---');

/**
 * Capstone Project: Real-time Stock Ticker Simulator
 * 
 * This example combines multiple RxJS concepts to build a robust live-data feature.
 * 
 * Key Concepts Demonstrated:
 * 1. source$ (User Input): Using a Subject to trigger actions.
 * 2. switchMap: Crucial for "switching" streams. When the user changes stock, 
 *    we MUST unsubscribe from the previous connection immediately.
 * 3. retry: Automatically re-subscribing on error to simulate reconnection logic.
 * 4. catchError: Graceful fallback when all retries fail.
 * 5. finalize: Cleanup logic (logging, closing resources) when a stream stops for ANY reason 
 *    (error, completion, or unsubscription).
 */

// --- 1. Mock API Service ---
// Simulates a WebSocket connection to a stock price feed.
const getStockStream = (symbol: string): Observable<string> => {
    console.log(`[System] 📡 Connecting to ${symbol} stream...`);
    
    // Emissions simulate price updates every 500ms
    return interval(500).pipe(
        map(i => {
            // Chaos Monkey: Simulate a random connection drop (10% chance)
            if (Math.random() < 0.1) {
                throw new Error('Connection lost (Simulated)');
            }
            
            // Random price generation
            const price = (100 + Math.random() * 10).toFixed(2);
            return `${symbol}: $${price} (Update #${i + 1})`;
        })
    );
};

// --- 2. State & User Input ---
// We use a Subject so we can "push" new selected symbols into the stream at any time.
const userSelection$ = new Subject<string>();

// --- 3. The Application Pipeline ---
const app$ = userSelection$.pipe(
    // Side-effect: Log the UI change
    tap(symbol => console.log(`\n[UI] 🖱️ User clicked: ${symbol}`)),
    
    // switchMap is the "Manager":
    // - It receives the new symbol.
    // - It UNSUBSCRIBES from the previous inner observable (closing the old stock connection).
    // - It SUBSCRIBES to the new one (opening the new connection).
    switchMap(symbol => 
        getStockStream(symbol).pipe(
            // --- Inner Pipe: Connection Logic ---
            // These operators apply ONLY to the current active connection.
            
            // If an error occurs (e.g., connection lost), verify if we should reconnect.
            // retry(2) means we will try 2 extra times before giving up.
            retry(2), 
            
            // If retries are exhausted, we handle the error gracefully so the main app doesn't crash.
            catchError(err => of(`[Error] ❌ Could not maintain connection to ${symbol}: ${err.message}`)),
            
            // finalize runs whenever this specific subscription ends.
            // This happens on: 
            // 1. switchMap switching (unsubscribing)
            // 2. Fatal error (exhausted retries)
            // 3. Main app unsubscription
            finalize(() => console.log(`[System] 🔌 Disconnected from ${symbol}`))
        )
    )
);

// --- 4. Execution ---
console.log('--- 🚀 Starting App ---');
const sub = app$.subscribe(val => console.log(val));

// --- 5. User Simulation ---

// Scenario A: User selects Apple
console.log('[Sim] Selecting AAPL...');
userSelection$.next('AAPL');

// Scenario B: User gets bored after 2s and switches to Google
// switchMap should trigger teardown of AAPL and start GOOGL
setTimeout(() => {
    console.log('[Sim] Switching to GOOGL...');
    userSelection$.next('GOOGL');
}, 2000);

// Scenario C: App is closed after 5s
setTimeout(() => {
    console.log('--- 🛑 App Closing ---');
    sub.unsubscribe();
}, 5000);
