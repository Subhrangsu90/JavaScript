/**
 * Console API in JavaScript
 * ----------------------------------
 * The console object provides access to debugging utilities
 * available in the browser or Node.js runtime.
 */

const user1 = "Subhrangsu";
const user2 = "Satyarth";

console.log("User 1:", user1);
console.log("User 2:", user2);

/*
So, what is console?
    The console is a built-in object in JavaScript
    that provides access to the browser's debugging console.
    It allows developers to log messages, errors, and other information for debugging purposes.
    The console object is available in any global scope.

    - In browsers → console is part of the Web API
    - In Node.js → console is provided by the runtime
*/

console.log("Hello, World!"); // Logs a message to the console
console.error("This is an error message."); // Logs an error message to the console
console.warn("This is a warning message."); // Logs a warning message to the console
console.info("This is an informational message."); // Logs an informational message to the console
console.debug("This is a debug message."); // Logs a debug message to the console
console.table(["Apple", "Banana", "Cherry"]); // Logs an array as a table in the console

// You can also log objects and arrays in a more structured way using console.table
const users = [
	{ name: "Alice", age: 30 },
	{ name: "Bob", age: 25 },
];
console.table(users); // Logs an array of objects as a table in the console

// You can also use console to group related messages together
console.group("User Information"); // Starts a new group in the console
console.log("Name:", user1);
console.log("Name:", user2);
console.groupEnd(); // Ends the grouping of messages

// You can also use console.time and console.timeEnd to measure the time taken by a block of code
console.time("Loop Time"); // Start timer

for (let i = 0; i < 1000000; i++) {
	// Some code to execute
}

console.timeEnd("Loop Time"); // End timer
// console.time() and console.timeEnd() must use the exact same label.

console.time("DNA Matching");
let dnaMatch = 0;
for (let i = 0; i < 1_000_000; i++) {
	dnaMatch++;
}

console.timeEnd("DNA Matching");

/*
Now, Is 1_000_000 a valid number in JavaScript?
    Yes, it is!
    In JavaScript, you can use underscores (_) as separators in numeric literals to improve readability.  
    The underscores are ignored by the JavaScript engine, so 1_000_000 is equivalent to 1000000. 
    This can make it easier to read large numbers at a glance, especially when dealing with millions, billions, or larger values.
*/

/* 
Is this (_) syntex(e.g. 1_000_000) effect on performance?
    No, using the numeric separator syntax (1_000_000) has no negative effect on performance in JavaScript. 
    It is a syntactical feature, not an operational one. The JavaScript engine (e.g., V8) removes the underscores during parsing and treats 1_000_000 exactly the same as 1000000 at runtime.
*/

// We also can count the number of times a specific value is logged to the console using console.count
console.count("Subhrangsu Count");
console.count("Subhrangsu Count");
console.count("Subhrangsu Count");
console.count("Subhrangsu Count");
console.count("Subhrangsu Count");
console.count("Subhrangsu Count");
console.count("Subhrangsu Count");
// This will log "Subhrangsu Count: 7" to the console, indicating that the count for "Subhrangsu Count" has reached 7.

// You can also reset the count for a specific label using console.countReset
console.countReset("Subhrangsu Count");
console.count("Subhrangsu Count"); // This will log "Subhrangsu Count: 1" to the console, as the count has been reset.

// We can trace the call stack using console.trace
function functionA() {
	functionB();
}

function functionB() {
	functionC();
}

function functionC() {
	console.trace("Trace in functionC");
}

functionA(); // This will log the call stack to the console, showing the sequence of function calls that led to the trace in functionC.

// Finally, you can also use console.clear() to clear the console of all messages.
console.clear(); // This will clear the console of all messages.
