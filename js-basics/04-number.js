/**
 * Number
 * ----------------------------------
 * - JavaScript has only one type of number. It can be an integer or a floating-point number.
 * - The Number constructor contains constants and methods for working with numbers.
 * - Values of other types can be converted to numbers using the Number() function.
 * - JavaScript numbers are always 64-bit floating-point numbers, following the IEEE 754 standard.
 */

const crewMembers = 7;
const pi = 3.14159;
const gravity = 9.81;
const speedOfLight = 299792458; // in meters per second
console.log(crewMembers); // Output: 7
console.log(pi); // Output: 3.14159
console.log(gravity); // Output: 9.81
console.log(speedOfLight); // Output: 299792458

const infinityValue = Infinity;
const negativeInfinityValue = -Infinity;
const notANumberValue = NaN;
console.log(infinityValue); // Output: Infinity
console.log(negativeInfinityValue); // Output: -Infinity
console.log(notANumberValue); // Output: NaN

console.log("Infinity number:", 1 / 0); // Output: Infinity number: Infinity
console.log("Negative Infinity number:", -1 / 0); // Output: Negative Infinity number: -Infinity
console.log("NaN value:", 0 / 0); // Output: NaN value: NaN

const superHeroName = "Superman";
const superHeroPowerLevel = 9000;
console.log(Number(superHeroPowerLevel)); // Output: 9000
console.log(Number(superHeroName)); // Output: NaN
console.log(superHeroName + " has a power level of " + superHeroPowerLevel); // Output: Superman has a power level of 9000

console.log(Number("123")); // Output: 123
console.log(Number("123.45")); // Output: 123.45
console.log(Number("abc")); // Output: NaN
console.log(Number(true)); // Output: 1
console.log(Number(false)); // Output: 0

console.log(Number("   123   ")); // Output: 123
console.log(Number("")); // Output: 0
console.log(Number("   ")); // Output: 0
console.log(Number("0x1A")); // Output: 26 (hexadecimal)
console.log(Number("0b1010")); // Output: 10 (binary)
console.log(Number("0o17")); // Output: 15 (octal)

console.log(Number.MAX_SAFE_INTEGER); // Output: 9007199254740991
console.log(Number.MIN_SAFE_INTEGER); // Output: -9007199254740991
console.log(Number.MAX_VALUE); // Output: 1.7976931348623157e+308
console.log(Number.MIN_VALUE); // Output: 5e-324
console.log(Number.POSITIVE_INFINITY); // Output: Infinity
console.log(Number.NEGATIVE_INFINITY); // Output: -Infinity
console.log(Number.NaN); // Output: NaN
console.log(Number.EPSILON); // Output: 2.220446049250313e-16
// EPSILON is the smallest difference between two representable numbers. It can be used to compare floating-point numbers for equality, accounting for precision issues.

// Example of using Number.EPSILON to compare floating-point numbers
const a = 0.1 + 0.2;
const b = 0.3;

console.log(a); // Output: 0.30000000000000004
console.log("Are a and b equal?", a === b); // Output: false

if (Math.abs(a - b) < Number.EPSILON) {
	console.log("a and b are considered equal."); // Output: a and b are considered equal.
} else {
	console.log("a and b are not equal.");
}

// Conversion
const fuelReading = "14.5 liters";
const fuelAmountFlot = parseFloat(fuelReading);
const fuelAmountInt = parseInt(fuelReading);
console.log(fuelAmountFlot); // Output: 14.5
console.log(fuelAmountInt); // Output: 14

const thrustForce = 5489.567; // in Newtons
console.log(Math.sqrt(thrustForce)); // Output: 74.09161221082991
console.log(Math.pow(thrustForce, 2)); // Output: 30135345.847489
console.log(Math.round(thrustForce)); // Output: 5490
console.log(Math.ceil(thrustForce)); // Output: 5490
console.log(Math.floor(thrustForce)); // Output: 5489
console.log(Math.abs(thrustForce)); // Output: 5489.567
console.log(Math.max(1000, 2000, thrustForce)); // Output: 5489.567
console.log(Math.min(1000, 2000, thrustForce)); // Output: 1000
console.log(Math.random()); // Output: A random number between 0 (inclusive) and 1 (exclusive)
console.log(Math.random() * 100); // Output: A random number between 0 and 100
console.log(Math.trunc(thrustForce)); // Output: 5489

const temperatures = [15.5, 20.3, 18.7, 22.1, 19.8];
const averageTemperature =
	temperatures.reduce((sum, temp) => sum + temp, 0) / temperatures.length;
console.log(averageTemperature); // Output: 19.279999999999998
