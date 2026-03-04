/**
 * String
 * ----------------------------------
 * - JavaScript has only one type of string. Strings are sequences of characters.
 * - The String constructor contains constants and methods for working with strings.
 * - string emutable, which means that once a string is created, it cannot be changed. Any operation that modifies a string will create a new string.
 * - Values of other types can be converted to strings using the String() function.
 * - JavaScript strings are always 64-bit floating-point numbers, following the IEEE 754 standard.
 */

const codeName = "JavaScript";
const backupCodeName = new String("JavaScript");
const codeNameFromConstructor = String("JavaScript");

console.log(codeName);
console.log(backupCodeName);
console.log(codeNameFromConstructor);

console.log(typeof codeName);
console.log(typeof backupCodeName);
console.log(typeof codeNameFromConstructor);

console.log(codeName === backupCodeName);
console.log(codeName === codeNameFromConstructor);
console.log(backupCodeName === codeNameFromConstructor);

const templateLiteral = `This is a template literal. It can contain variables like ${codeName} and expressions like ${2 + 2}.`;

console.log(templateLiteral);

let interceptedString = "Hello, World!";
interceptedString[0] = "h"; // This will not change the string because strings are immutable in JavaScript.(Silently fails without throwing an error)
console.log(interceptedString); // Output: "Hello, World!"

const secretCode = "OMEGA-08";
console.log(secretCode.length); // Output: 8
console.log(secretCode.toUpperCase()); // Output: "OMEGA-08"
console.log(secretCode.toLowerCase()); // Output: "omega-08"
console.log(secretCode.includes("GA")); // Output: true
console.log(secretCode.startsWith("OME")); // Output: true
console.log(secretCode.endsWith("08")); // Output: true
console.log(secretCode.indexOf("GA")); // Output: 3
console.log(secretCode.slice(0, 5)); // Output: "OMEGA"
console.log(secretCode.split("-")); // Output: ["OMEGA", "08"]
console.log(secretCode.replace("OMEGA", "ALPHA")); // Output: "ALPHA-08"
console.log(secretCode.repeat(3)); // Output: "OMEGA-08OMEGA-08OMEGA-08"
console.log(secretCode.trim()); // Output: "OMEGA-08" (removes whitespace from both ends)
console.log(secretCode.charAt(0)); // Output: "O"
console.log(secretCode.charAt(99)); // Output: "" (empty string, out of bounds access)
console.log(secretCode.at(-1)); // Output: "8" (same as charAt but with negative indexing)
console.log(secretCode.charCodeAt(0)); // Output: 79 (ASCII code for 'O')
console.log(secretCode.concat("-SECRET")); // Output: "OMEGA-08-SECRET"
console.log(secretCode.padStart(15, "*")); // Output: "*******OMEGA-08"
console.log(secretCode.padEnd(15, "*")); // Output: "OMEGA-08*******"
console.log(secretCode[99]); // Output: undefined (out of bounds access)
console.log(secretCode.indexOf("SECRET")); // Output: -1 (not found)
console.log(secretCode.substring(0, 5)); // Output: "OMEGA" (similar to slice but does not accept negative indices)

/*
Can template literals nested?
Yes, template literals can be nested in JavaScript. You can use template literals inside other template literals to create more complex strings. Here's an example:
const name = "Alice";
const greeting = `Hello, ${name}!`;
const nestedTemplate = `The greeting is: ${greeting}`;
console.log(nestedTemplate); // Output: "The greeting is: Hello, Alice!"
*/

/*
Can I use template literals inside conditionals blocks?
Yes, you can use template literals inside conditional blocks in JavaScript. Template literals are just strings, so they can be used anywhere a string is expected, including within if statements, loops, and other control structures. Here's an example:
const userRole = "admin";
if (userRole === "admin") {
  const message = `Welcome, ${userRole}! You have full access.`;
  console.log(message);
} else {
  const message = `Welcome, ${userRole}! You have limited access.`;
  console.log(message);
}
*/

const profit = `The profit for this quarter is $${(100000 - 75000).toLocaleString()}.`;
console.log(profit); // Output: "The profit for this quarter is $25,000."

// Tagged template literals allow you to parse template literals with a function. The first argument of a tag function contains an array of string values. The remaining arguments are related to the expressions. Here's an example:
function tag(strings, ...values) {
	console.log(strings); // Array of string literals
	console.log(values); // Array of evaluated expressions
	return "Tagged template result";
}
tag();

console.log(void 0);
console.log(void 1);
console.log(void "Hello");
console.log(void (2 + 2));

/*
For null and undefined what effect in Memory?
In JavaScript, null and undefined are primitive values that represent the absence of a value or an uninitialized state. They are stored in memory as distinct types, and they have different meanings:
*/
