/**
 * Data Types
 * ----------------------------------
 * Data types means the type of data that a variable can hold. In JavaScript, there are several data types, which can be categorized into two main groups: primitive and non-primitive (or reference) types.
 *
 * 1. Primitive Data Types:
 * - String: Represents textual data. Example: "Hello, World!"
 * - Number: Represents both integer and floating-point numbers. Example: 42, 3.14
 * - Boolean: Represents a logical entity that can have two values: true or false. Example: true, false
 * - Null: Represents the intentional absence of any object value. Example: null
 * - Undefined: Represents a variable that has been declared but has not been assigned a value. Example: undefined
 * - Symbol: Represents a unique and immutable primitive value, often used as object property keys. Example: Symbol('description')
 * - BigInt: Represents integers with arbitrary precision. Example: 9007199254740991n
 *
 * 2. Non-Primitive (Reference) Data Types:
 * - Object: Represents a collection of properties, where each property is a key-value pair. Example: { name: "Alice", age: 30 }
 * - Array: A special type of object used to store ordered collections of values. Example: [1, 2, 3, "four"]
 * - Function: A block of code designed to perform a particular task. Example: function greet() { console.log("Hello!"); }
 *
 * In JavaScript, variables can hold any data type, and the type can change dynamically as the program runs. This is known as dynamic typing. For example:
 * let myVariable = "Hello"; // myVariable is a string
 * myVariable = 42; // now myVariable is a number
 * myVariable = true; // now myVariable is a boolean
 *
 * JavaScript is a loosely typed or weakly typed language, which means that you don't have to declare the type of a variable when you create it. The type is determined automatically based on the value assigned to the variable. This flexibility allows for rapid development but can also lead to unexpected behavior if not used carefully.
 *
 * Immutable vs Mutable Data Types:
 * - Primitive data types (String, Number, Boolean, Null, Undefined, Symbol, BigInt) are immutable, meaning that their values cannot be changed once they are created. When you perform an operation on a primitive value, it creates a new value rather than modifying the original.
 * - Non-primitive data types (Object, Array, Function) are mutable, meaning that their values can be changed after they are created. When you modify an object or array, you are changing the original reference to that object or array.
 *
 */

// In JavaScript, the typeof operator is used to determine the type of a value. It returns a string indicating the type of the operand. Here are some examples of using typeof with different data types:

const weather = "Sunny";
console.log("Weather:", weather, "| Type:", typeof weather); // Output: Weather: Sunny | Type: string

const temperature = 25;
console.log("Temperature:", temperature, "| Type:", typeof temperature); // Output: Temperature: 25 | Type: number

const isRaining = false;
console.log("Is it raining?", isRaining, "| Type:", typeof isRaining); // Output: Is it raining? false | Type: boolean

let emptyValue;
emptyValue = null; // Assigning null to indicate that the variable is intentionally empty
console.log("Empty Value:", emptyValue, "| Type:", typeof emptyValue); // Output: Empty Value: null | Type: object (this is a quirk in JavaScript, where typeof null returns "object")

let undefinedValue;
console.log(
	"Undefined Value:",
	undefinedValue,
	"| Type:",
	typeof undefinedValue,
); // Output: Undefined Value: undefined | Type: undefined

// Usecsae of null and undefined
let weatherCondition = null; // We can use null to indicate that we don't have a weather condition yet but if we assign 0 or an empty string, it might be misleading as it could be interpreted as a valid value rather than the absence of a value.
console.log("Weather Condition:", weatherCondition); // Output: Weather Condition: null

let userInput; // We can use undefined to indicate that the user has not provided any input yet
console.log("User Input:", userInput); // Output: User Input: undefined

// Setting a variable to null removes its reference to an object.
// If no other references exist, the object becomes eligible for garbage collection.
// which means that the memory occupied by that object can be reclaimed by the JavaScript engine when it is no longer needed.
// This is particularly useful for managing memory in applications that create and manipulate a lot of objects,
// as it helps to prevent memory leaks and optimize performance.

let userProfile = {
	name: "Alice",
	age: 30,
};
console.log("User Profile:", userProfile); // Output: User Profile: { name: 'Alice', age: 30 }

// Now we set the userProfile to null, which means that we no longer need it and it can be garbage collected
userProfile = null;
console.log("User Profile after setting to null:", userProfile); // Output: User Profile after setting to null: null
// At this point, the object that was previously referenced by userProfile is eligible for garbage collection, and the memory it occupied can be reclaimed by the JavaScript engine when it determines that it is no longer needed.

// Since arrays and functions are objects in JavaScript, setting them to null also removes their reference, making them eligible for garbage collection if no other references exist.

// Symbols:
const uniqueId = Symbol("rune_id");
console.log("Unique ID:", uniqueId, "| Type:", typeof uniqueId); // Output: Unique ID: Symbol(rune_id) | Type: symbol
console.log("Is uniqueId a symbol?", typeof uniqueId === "symbol"); // Output: Is uniqueId a symbol? true

const anotherUniqueId = Symbol("rune_id");
console.log(
	"Another Unique ID:",
	anotherUniqueId,
	"| Type:",
	typeof anotherUniqueId,
); // Output: Another Unique ID: Symbol(rune_id) | Type: symbol

console.log(
	"Are uniqueId and anotherUniqueId the same?",
	uniqueId === anotherUniqueId,
); // Output: Are uniqueId and anotherUniqueId the same? false (because each Symbol is unique, even if they have the same description)

console.log("Description of uniqueId:", uniqueId.description); // Output: Description of uniqueId: rune_id
console.log("Description of anotherUniqueId:", anotherUniqueId.description); // Output: Description of anotherUniqueId: rune_id

console.log("Type of Symbol:", typeof Symbol()); // Output: Type of Symbol: symbol

console.log("Unique ID as string:", uniqueId.toString()); // Output: Unique ID as string: Symbol(rune_id) (because the toString() method returns a string representation of the Symbol, which includes its description in parentheses)
// The Symbol data type is often used to create unique property keys for objects, ensuring that there are no naming conflicts with other properties. For example:
const myObject = {};
const mySymbolKey = Symbol("myKey");
myObject[mySymbolKey] = "This is a value associated with a symbol key";
console.log("Value associated with mySymbolKey:", myObject[mySymbolKey]); // Output: Value associated with mySymbolKey: This is a value associated with a symbol key
// In this example, we create a symbol key and use it to store a value in an object. This allows us to have a unique property that won't conflict with any other properties, even if they have the same name as the symbol's description.

// Whar is rune meaning?
// In the context of programming and computing, a "rune" is a character that is represented by a single code point in Unicode.
// The term "rune" is often used in languages like Go and Rust to refer to a Unicode scalar value, which is a valid Unicode code point that is not a surrogate pair.
// In JavaScript, runes are typically represented as individual characters in strings, and each character in a string is a rune if it's a valid Unicode scalar value.

// BigInt:
const bigIntValue = 9007199254740991n;
console.log("BigInt Value:", bigIntValue, "| Type:", typeof bigIntValue); // Output: BigInt Value: 9007199254740991n | Type: bigint
// BigInt is a built-in object that provides a way to represent whole numbers larger than 2^53 - 1, which is the largest number that can be safely represented as a Number in JavaScript. BigInt values are created by appending "n" to the end of an integer literal or by calling the BigInt() constructor with a string or number argument. For example:
const anotherBigIntValue = BigInt("9007199254740992");
console.log(
	"Another BigInt Value:",
	anotherBigIntValue,
	"| Type:",
	typeof anotherBigIntValue,
); // Output: Another BigInt Value: 9007199254740992n | Type: bigint

// BigInt values can be used in arithmetic operations just like regular numbers, but they cannot be mixed with Number values without explicit conversion. For example:
const sum = bigIntValue + anotherBigIntValue;
console.log("Sum of BigInt Values:", sum); // Output: Sum of BigInt Values: 18014398509481983n
// In this example, we add two BigInt values together, and the result is also a BigInt. If we try to mix a BigInt with a Number without conversion, it will throw a TypeError. For example:

// const invalidSum = bigIntValue + 10; // This will throw a TypeError because you cannot mix BigInt and Number without explicit conversion

// To avoid this error, you can convert the Number to a BigInt before performing the operation:
const validSum = bigIntValue + BigInt(10);
console.log("Valid Sum of BigInt and Number:", validSum); // Output: Valid Sum of BigInt and Number: 9007199254741001n

// Non-primitive data types:

const heroStats = {
	name: "Superman",
	strength: 100,
	speed: 100,
	intelligence: 90,
};
console.log("Hero Stats:", heroStats, "| Type:", typeof heroStats); // Output: Hero Stats: { name: 'Superman', strength: 100, speed: 100, intelligence: 90 } | Type: object

const heroPowers = ["Flight", "Super Strength", "X-ray Vision"];
console.log("Hero Powers:", heroPowers, "| Type:", typeof heroPowers); // Output: Hero Powers: [ 'Flight', 'Super Strength', 'X-ray Vision' ] | Type: object (arrays are a type of object in JavaScript)
console.log("Is heroPowers an array?", Array.isArray(heroPowers)); // Output: Is heroPowers an array? true (using Array.isArray() to check if it's an array)

function greet(name) {
	return `Hello, ${name}!`;
}
console.log("Greet Function:", greet, "| Type:", typeof greet); // Output: Greet Function: [Function: greet] | Type: function
// even though functions are a type of object in JavaScript, they have a special type called "function" when you check their type using typeof. This is because functions have unique behavior and capabilities compared to regular objects, such as being callable and having their own properties like length and name.
console.log(greet("Alice")); // Output: Hello, Alice!
// In JavaScript, functions are first-class objects, which means they can be treated like any other value. They can be assigned to variables, passed as arguments to other functions, and returned from functions. This allows for powerful programming patterns such as higher-order functions and callbacks.

// Let's see the type of various data types using typeof operator:
console.log("Type of Subhrangsu:", typeof "Subhrangsu"); // Output: Type of Subhrangsu: string
console.log("Type of 42:", typeof 42); // Output: Type of 42: number
console.log("Type of 42n:", typeof 42n); // Output: Type of 42n: bigint
console.log("Type of true:", typeof true); // Output: Type of true: boolean
console.log("Type of null:", typeof null); // Output: Type of null: object (this is a quirk in JavaScript, where typeof null returns "object")
console.log("Type of undefined:", typeof undefined); // Output: Type of undefined: undefined
console.log("Type of Symbol():", typeof Symbol()); // Output: Type of Symbol(): symbol
console.log("Type of {}:", typeof {}); // Output: Type of {}: object
console.log("Type of []:", typeof []); // Output: Type of []: object (arrays are a type of object in JavaScript)
console.log("Type of function() {}:", typeof function () {}); // Output: Type of function() {}: function

console.log("typeof null === 'object':", typeof null === "object"); // Output: true (this is a quirk in JavaScript, where typeof null returns "object")

// Copying Values:
let originalHero = "Batman";
let copiedHero = originalHero;

copiedHero = "Superman"; // Changing copiedHero does not affect originalHero because strings are immutable and stored by value
console.log("Original Hero:", originalHero); // Output: Original Hero: Batman
console.log("Copied Hero:", copiedHero); // Output: Copied Hero: Superman (because copiedHero is a separate copy of the string value, and changing it does not affect originalHero since they are stored by value ** Independent copies of the string value)

// For non-primitive data types, the variable holds a reference to the object in memory, so when you copy it, you are copying the reference, not the actual object. This means that changes to the copied variable will affect the original variable because they both reference the same object in memory.
let originalStats = { strength: 80, speed: 70 };
let copiedStats = originalStats;
copiedStats.strength = 90; // Changing copiedStats affects originalStats because they reference the same object in memory
console.log("Original Stats:", originalStats); // Output: Original Stats: { strength: 90, speed: 70 }
console.log("Copied Stats:", copiedStats); // Output: Copied Stats: { strength: 90, speed: 70 }

// To create a true copy of an object, you can use methods like Object.assign() or the spread operator (...) to create a shallow copy.
let originalStats2 = { strength: 80, speed: 70 };
let copiedStats2 = { ...originalStats2 };
copiedStats2.strength = 90; // Changing copiedStats2 does not affect originalStats2 because they are separate objects in memory
console.log("Original Stats 2:", originalStats2); // Output: Original Stats 2: { strength: 80, speed: 70 }
console.log("Copied Stats 2:", copiedStats2); // Output: Copied Stats 2: { strength: 90, speed: 70 }

let originalStats3 = { strength: 80, speed: 70 };
let copiedStats3 = Object.assign({}, originalStats3);
copiedStats3.strength = 90; // Changing copiedStats3 does not affect originalStats3 because they are separate objects in memory
console.log("Original Stats 3:", originalStats3); // Output: Original Stats 3: { strength: 80, speed: 70 }
console.log("Copied Stats 3:", copiedStats3); // Output: Copied Stats 3: { strength: 90, speed: 70 }

// Now let's see for nested objects problem with shallow copy:

let originalStats4 = {
	strength: 80,
	speed: 70,
	abilities: {
		flight: false,
		invisibility: false,
	},
};
let copiedStats4 = { ...originalStats4 }; // This creates a shallow copy of originalStats4
copiedStats4.abilities.flight = true; // Changing the nested abilities object in copiedStats4 also changes it in originalStats4 because the nested object is still referenced, not copied
console.log("Original Stats 4:", originalStats4); // Output: Original Stats 4: { strength: 80, speed: 70, abilities: { flight: true, invisibility: false } }
console.log("Copied Stats 4:", copiedStats4); // Output: Copied Stats 4: { strength: 80, speed: 70, abilities: { flight: true, invisibility: false } }

// To create a deep copy of nested objects can use structuredClone() method
let originalStats5 = {
	strength: 80,
	speed: 70,
	abilities: {
		flight: false,
		invisibility: false,
	},
};
let copiedStats5 = structuredClone(originalStats5);
copiedStats5.abilities.flight = true;
console.log("Original Stats 5:", originalStats5); // Output: Original Stats 5: { strength: 80, speed: 70, abilities: { flight: false, invisibility: false } }
console.log("Copied Stats 5:", copiedStats5); // Output: Copied Stats 5: { strength: 80, speed: 70, abilities: { flight: true, invisibility: false } }

/*
What is Shallow Copy and Deep Copy?
Shallow Copy:
A shallow copy creates a new object but does not recursively copy nested objects. 
Instead, it copies references to the original nested objects, meaning both the original and the copy share nested data. 
While top-level primitive values are copied, modifying a nested object in the copy will affect the original. 

Deep Copy:
A deep copy creates a new, completely independent instance of an object, recursively copying all nested objects and references from the original. 
Unlike a shallow copy, changes to the deep-copied object do not affect the original, as they store data in separate memory locations, ensuring total independence.
*/

/* Important Note:
- primitive - copy by value, immutable, independent copies
- non-primitive - copy by reference, mutable, shared references (unless deep copied)
*/
