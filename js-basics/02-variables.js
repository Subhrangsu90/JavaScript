/**
 * Varibles
 * ----------------------------------
 * Variables are containers for storing data values.
 * In JavaScript, there are three ways to declare a variable:
 * 1. var (function-scoped or globally-scoped)
 * 2. let (block-scoped, local variable )
 * 3. const (block-scoped, immutable, local variable)
 */

// Naming conventions for variables in JavaScript:
// 1. Variable names can contain letters, digits, underscores, and dollar signs, but they must begin with a letter, underscore, or dollar sign.
// 2. Variable names are case-sensitive (e.g., myVariable and myvariable are different variables).
// 3. Variable names cannot be reserved keywords (e.g., var, let, const, if, else, etc.).
// 4. It's a common convention to use camelCase for variable names (e.g., myVariableName).

// Using var to declare a variable
var myName = "Subhrangsu";
console.log(myName); // Output: Subhrangsu

/*
What is var?
The var statement declares function-scoped or globally-scoped variables, optionally initializing each to a value.
*/

// Using let to declare a variable
// console.log(myAge); // Output: ReferenceError: myAge is not defined (because let is block-scoped and cannot be accessed before declaration, this is known as "temporal dead zone")
let myAge = 30;
myAge = 31; // You can reassign a new value to a let variable
console.log(myAge); // Output: 31

/*
What is let?
The let declaration declares re-assignable, block-scoped local variables, optionally initializing each to a value.
*/

/*
What is Temporal Dead Zone (TDZ)?
The Temporal Dead Zone (TDZ) is a behavior in JavaScript that occurs when you try to access a variable declared with let or const before it has been initialized. 
During the TDZ, the variable exists(hoisted) but is not yet initialized, and any attempt to access it will result in a ReferenceError. 
The TDZ starts from the beginning of the block until the variable declaration is encountered.
*/

/*
What is hoisting?
Hoisting is a JavaScript mechanism where variable and function declarations are moved to the top of their containing scope during the compilation phase. 
This means that you can use variables and functions before they are declared in the code. 
However, only the declarations are hoisted, not the initializations. 
For example, if you declare a variable with var, it will be hoisted and initialized with undefined, while let and const declarations are hoisted but not initialized, leading to a ReferenceError if accessed before declaration.
*/

// Using const to declare a variable
const myCity = "New York";
// myCity = "Los Angeles"; // This will throw an error because const variables cannot be reassigned
console.log(myCity); // Output: New York

/*
What is const?
The const declaration declares block-scoped local variables. 
The value of a constant can't be changed through reassignment using the assignment operator, 
but if a constant is an object, its properties can be added, updated, or removed.
*/

/* what is the difference between var, let, and const?
1. Scope: var is function-scoped, while let and const are block-scoped.
2. Reassignment: var and let can be reassigned, while const cannot be reassigned.
3. Hoisting: var declarations are hoisted and initialized with undefined, while let and const declarations are hoisted but not initialized, leading to a ReferenceError if accessed before declaration (Temporal Dead Zone).
4. Use cases: var is generally not recommended in modern JavaScript development due to its function-scoped nature and potential for unintended consequences, while let is suitable for variables that need to be reassigned, and const is suitable for variables that should not be reassigned.
*/

/*
 What is scope?
 The scope is the current context of execution in which values and expressions are "visible" or can be referenced.
*/

/*
In JavaScript, there are two main types of scope:
1. Global Scope: Variables declared outside of any function or block are in the global scope and can be accessed from anywhere in the code.
2. Local Scope or Block Scope: Variables declared inside a function or block are in the local scope and can only be accessed within that function or block.
*/

// Variables declared with var are function-scoped
function varExample() {
	var x = 10;
	if (true) {
		var x = 20; // This will overwrite the previous x
		console.log(x); // Output: 20
	}
	console.log(x); // Output: 20 (because var is function-scoped)
}
varExample();
// console.log(x); // Output: ReferenceError: x is not defined (because x is not in the global scope)

if (true) {
	var myHobby = "Coding";
	console.log(myHobby); // Output: Coding
}
console.log(myHobby); // Output: Coding (because var is function-scoped and not block-scoped, it is accessible outside the block)

// Problem with var: It can lead to unintended consequences due to its function-scoped nature, especially in loops and conditional statements. For example:
for (var i = 0; i < 3; i++) {
	setTimeout(function () {
		console.log(i); // Output: 3, 3, 3 (because var is function-scoped and the loop has already completed by the time the callbacks are executed)
	}, 100);
}

// One more Problem with var
for (var j = 0; j < 3; j++) {
	// Some code to execute
}
console.log("J:", j); // Output: 3 (because var is function-scoped and j is accessible outside the loop, which can lead to bugs if you accidentally use the same variable name elsewhere in the code)

// To avoid these issues, it's generally recommended to use let and const instead of var in modern JavaScript development.
// In ES6 introduced let and const, which are block-scoped
function letConstExample() {
	let y = 10;
	const z = 20;
	if (true) {
		let y = 30; // This is a different variable than the one outside the block
		const z = 40; // This is a different variable than the one outside the block
		console.log(y); // Output: 30
		console.log(z); // Output: 40
	}
	console.log(y); // Output: 10 (because let is block-scoped)
	console.log(z); // Output: 20 (because const is block-scoped)
}
letConstExample();

// Using let in a loop to avoid the issue with var
for (let k = 0; k < 3; k++) {
	setTimeout(function () {
		console.log(k); // Output: 0, 1, 2 (because let is block-scoped and each iteration of the loop creates a new scope for k)
	}, 100);
}

// Using const in a loop (not recommended, but possible if you don't need to reassign the variable)
for (let m = 0; m < 3; m++) {
	const n = m * 2; // This will create a new constant n for each iteration of the loop
	setTimeout(function () {
		console.log(n); // Output: 0, 2, 4 (because n is block-scoped and each iteration of the loop creates a new scope for n)
	}, 100);
	console.log("M:", m); // Output: M: 0, M: 1, M: 2 (because m is block-scoped and each iteration of the loop creates a new scope for m)
}

// You can also declare multiple variables in a single statement
let a = 1,
	b = 2,
	c = 3;
console.log("a, b, c:", a, b, c); // Output: 1 2 3

// You can also declare variables without initializing them, but they will be undefined until you assign a value to them
let d;
console.log("d:", d); // Output: undefined
d = 4;
console.log("d:", d); // Output: 4

// Same with const, but you must initialize it at the time of declaration
// const e; // This will throw an error because const variables must be initialized at the time of declaration
const e = 5;
console.log("e:", e); // Output: 5

// Object with let and const
// You can also use object destructuring to declare variables from an object
const person = { userName: "Alice", age: 30 };
const { userName, age } = person;
console.log("Name:", userName);

const marvelHeroe = {
	name: "Spider Man",
	power: "Web-slinging",
	city: "New York",
	age: 25,
};

marvelHeroe.name = "Iron Man"; // This is allowed because we are not reassigning the marvelHeroe variable, we are just changing a property of the object
console.log("Marvel Heroe:", marvelHeroe);

// marvelHeroe = {
// 	name: "Captain America",
// 	power: "Super Strength",
// 	city: "New York",
// 	age: 35,
// }; // This will throw an error because we are trying to reassign a const variable, which is not allowed
// So, with const, you can change the properties of an object, but you cannot reassign the variable itself to a new object.
// or in other words, const prevents reassignment of the variable, but it does not make the object immutable. You can still modify the properties of the object, but you cannot reassign the variable to a new object.
// in simple words, Object inside properties can be changed but complete object rereferenceing is not allowed with const.

// You can also use destructuring assignment to declare multiple variables at once
const [f, g, h] = [6, 7, 8];
console.log("f, g, h:", f, g, h); // Output: 6 7 8

const heros = ["Batman", "Superman", "Spider-Man"];
const [hero1, hero2, hero3] = heros;
console.log("Hero 1:", hero1);

heros.push("Iron-Man"); // This is allowed because we are not reassigning the heros variable, we are just adding a new element to the array
console.log("Heros:", heros);

heros[0] = "Wonder Woman"; // This is allowed because we are not reassigning the heros variable, we are just changing an element of the array
console.log("Heros:", heros);

// heros = ["Captain America", "Thor", "Hulk"]; // This will throw an error because we are trying to reassign a const variable, which is not allowed
// So, with const, you can change the elements of an array, but you cannot reassign the variable itself to a new array.
// Complete array referenceing is not allowed with const, but you can still modify the elements of the array.

/*
 Important Rule:
	- Primitive → Copy by value
 	- Object / Array → Copy by reference
*/

/*
 So, in summary:
 - Use var for function-scoped variables (not recommended in modern JavaScript)
 - Use let for block-scoped variables that can be reassigned
 - Use const for block-scoped variables that cannot be reassigned
 - With declearing any varibales it always takes some memory, so it's always a good practice to declare only those variables which are necessary and avoid unnecessary declarations to optimize memory usage in your application.
*/
