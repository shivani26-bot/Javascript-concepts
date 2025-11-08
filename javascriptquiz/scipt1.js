// ----------------------------------------------------------------------
// function sayHi() {
//   console.log(name); //undefined
//   console.log(age); // reference error
//   var name = "Lydia";
//   let age = 21;
// }

// sayHi(); //undefined, reference error
// var is hoisted (memory space is set up during the creation phase) with the default value of undefined
// let keyword (and const) are hoisted, but unlike var, don't get initialized.They are not accessible before the line we declare (initialize) them. This is called the "temporal dead zone
// concept of execution context and hoisting

// ------------------------------------
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 1); //3 3 3
}

for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 1); //0 1 2
}

//var is function scoped,
// By the time setTimeout runs (after ~1 ms), the loop is already complete.
// The value of i has reached 3.
// So the callback logs the current value of i, which is 3 — three times.
// Loop runs → i = 0, schedules setTimeout,i = 1, schedules again,i = 2, schedules again,i = 3, loop ends
// let and cost and function is block scoped
// Each iteration of the loop creates a new instance of i.
// So each callback function closes over a different i.

// -------------------------------------------
const shape = {
  radius: 10,
  diameter() {
    return this.radius * 2; //this inside regular function
  },
  perimeter: () => 2 * Math.PI * this.radius, //this inside arrow function
};

console.log(shape.diameter()); //20
console.log(shape.perimeter()); //NAN

// ----------------------------------------------

console.log(+true); //1
console.log(!"Lydia"); //false
// The unary plus tries to convert an operand to a number. true is 1, and false is 0.
// The string 'Lydia' is a truthy value. What we're actually asking, is "is this truthy value falsy?". This returns false.

const bird = {
  size: "small",
};

const mouse = {
  name: "Mickey",
  small: true,
};

// console.log(mouse.bird.size); //invalid
// console.log(mouse[bird.size]); //output:true,   valid
console.log(mouse[bird["size"]]); //output:true,   valid
// In JavaScript, all object keys are strings (unless it's a Symbol). Even though we might not _type_ them as strings, they are always converted into strings under the hood.
// JavaScript interprets (or unboxes) statements. When we use bracket notation, it sees the first opening bracket [ and keeps going until it finds the closing bracket ]. Only then, it will evaluate the statement.

// --------------------------------------------------
let c = { greeting: "Hey!" };
let d;

d = c;
c.greeting = "Hello";
console.log(d.greeting); //Hello
// In JavaScript, all objects interact by _reference_ when setting them equal to each other.
// First, variable c holds a value to an object. Later, we assign d with the same reference that c has to the object.

// ----------------------------------------------------------
let a = 3;
let b = new Number(3);
let e = 3;

console.log(a == b); //true
console.log(a === b); //false
console.log(b === e); //false
// == checks the whether it has the same _value_.  They both have the value of 3, so it returns true.
// === operator (Strict equality operator), both value _and_ type should be the same. It's not: new Number() is not a number, it's an **object**. Both return false.
// type of a is number and type of new Number(3) is Object

// -----------------------------------------------------------------
let greeting;
greetign = {}; // Typo!
console.log(greetign); //{}
// we just created an empty object on the global object! When we mistyped greeting as greetign, the JS interpreter actually saw this as:
// 1. global.greetign = {} in Node.js
// 2. window.greetign = {}, frames.greetign = {} and self.greetign in browsers.
// 3. self.greetign in web workers.
// 4. globalThis.greetign in all environments.
// In order to avoid this, we can use "use strict". This makes sure that you have declared a variable before setting it equal to anything.

// -------------------------------------------------------------------------
function bark() {
  console.log("Woof!");
}

bark.animal = "dog"; //nothing will be printed as we are not calling the function, but it's totally fine in javascript
console.log(bark.animal); //dog
console.log(bark); //[Function: bark]
console.log(typeof bark); //function
bark(); // Woof!
// bark is still a function it also has a custom property
// Functions in JavaScript are objects.(Everything besides primitive types are objects)
// You can add properties to them just like any object.
// Functions are First-Class Objects:You can assign them to variables, Pass them as arguments,Return them from other functions,attach properties to them

// ----------------------------------------------------------------------------

// console.log(greet); //undefined
greet(); // ✅ greet is not a function
var greet = function () {
  console.log("Hi there!");
};
// var greet  here act like a normal variable

// console.log(greet); // reference error
// greet(); // ✅reference error
// const greet = function () {
//   console.log("Hi there!");
// };
// const greet act like a normal variable, as we know greet is hoisted but not initialized

// -----------------------------------------------------------------------------

class Chameleon {
  static colorChange(newColor) {
    this.newColor = newColor;
    return this.newColor;
  }

  constructor({ newColor = "green" } = {}) {
    this.newColor = newColor;
  }
}

const freddie = new Chameleon({ newColor: "purple" });
// console.log(freddie.colorChange("orange")); //type error
//the instances can only access the prototype methods and properties
// in order to access the static method we do like Chameleon.colorChange, because The colorChange function is static. Static methods are designed to live only on the constructor in which they are created, and cannot be passed down to any children or called upon class instances. Since freddie is an instance of class Chameleon, the function cannot be called upon it. A TypeError is thrown.

// -------------------------------------------------------------------------------

function Person(firstName, lastName) {
  this.firstName = firstName;
  this.lastName = lastName;
}

const member = new Person("Lydia", "Hallie");
//Person.getFullName will define that function as static on the Person and will not add to its prototype
Person.getFullName = function () {
  return `${this.firstName} ${this.lastName}`;
};

console.log(member.getFullName()); //typeerror, can't access static method

// In JavaScript, functions are objects, and therefore, the method getFullName gets added to the constructor function object itself. For that reason, we can call Person.getFullName(), but member.getFullName throws a TypeError.
// If you want a method to be available to all object instances, you have to add it to the prototype property:
// ``js
// Person.prototype.getFullName = function() {
// return ${this.firstName} ${this.lastName};
// };
// ``

// ---------------------------------------------------------
function Person(firstName, lastName) {
  this.firstName = firstName;
  this.lastName = lastName;
}

const lydia = new Person("Lydia", "Hallie");
const sarah = Person("Sarah", "Smith");

console.log(lydia); //Person {firstName: "Lydia", lastName: "Hallie"}
console.log(sarah); //undefined
console.log(firstName); //Sarah
// For sarah, we didn't use the new keyword. When using new, this refers to the new empty object we create. However, if you don't add new, this refers to the **global object**!
// We said that this.firstName equals "Sarah" and this.lastName equals "Smith". What we actually did, is defining global.firstName = 'Sarah' and global.lastName = 'Smith'. sarah itself is left undefined, since we don't return a value from the Person function.
// -------------------------------------------------------------
function sum(a, b) {
  return a + b;
}

sum(1, "2"); //"12"
// JavaScript is a **dynamically typed language**: we don't specify what types certain variables are. Values can automatically be converted into another type without you knowing, which is called _implicit type coercion_. **Coercion** is converting from one type into another.
// In this example, JavaScript converts the number 1 into a string, in order for the function to make sense and return a value. During the addition of a numeric type (1) and a string type ('2'), the number is treated as a string. We can concatenate strings like "Hello" + "World", so what's happening here is "1" + "2" which returns "12".

// ----------------------------------------------------------------
let number = 0;
console.log(number++); //0, number=1
console.log(++number); //2, number=2
console.log(number); //2

// ---------------------------------------------------------------------
function getPersonInfo(one, two, three) {
  console.log(one); //[ '', ' is ', ' years old' ]
  console.log(two); //"Lydia"
  console.log(three); //21
}

const person = "Lydia";
const age = 21;

getPersonInfo`${person} is ${age} years old`;
//tagged template literal in JavaScript,you're not just building a string. You're passing parts of the template to a function.
// When JavaScript sees getPersonInfo`${person} is ${age} years old`, it:
// Breaks up the literal into static and dynamic parts.
// Passes them to getPersonInfo() like this:
// First argument (one) = an array of the static strings: ["", " is ", " years old"]
// Next arguments (two, three, ...) = the expressions you inserted: "Lydia" and 21
// -----------------------------------------------------------------------
function checkAge(data) {
  if (data === { age: 18 }) {
    console.log("You are an adult!");
  } else if (data == { age: 18 }) {
    console.log("You are still an adult.");
  } else {
    console.log(`Hmm.. You don't have an age I guess`);
  }
}

checkAge({ age: 18 }); //Hmm.. You don't have an age I guess
//When testing equality, primitives are compared by their _value_, while objects are compared by their _reference_. JavaScript checks if the objects have a reference to the same location in memory.
// The two objects that we are comparing don't have that: the object we passed as a parameter refers to a different location in memory than the object we used in order to check equality.
// This is why both { age: 18 } === { age: 18 } and { age: 18 } == { age: 18 } return false.
// checkAge({ age: 18 }), which passes a new object to the function.
// Then you're comparing it against two other objects:
// data === { age: 18 }
// data == { age: 18 }
// Objects Are Compared by Reference in JavaScript
// { age: 18 } === { age: 18 } is false
// Even though the content looks the same, each { age: 18 } creates a new object in memory. They're stored at different memory locations. Object comparison checks whether two references point to the same object, not if the content is identical.

// ------------------------------------------------------------------------------
function getAge(...args) {
  console.log(typeof args); //object
}

getAge(21);
//rest parameters(...args) let us collect all remaining arguments into an array.
// An array is an Object, so typeof args returns object
// ----------------------------------------------------------------------
function getAge() {
  "use strict";
  age = 21;
  console.log(age); // reference error
}

getAge();
// With "use strict", you can make sure that you don't accidentally declare global variables. We never declared the variable age, and since we use "use strict", it will throw a reference error. If we didn't use "use strict", it would have worked, since the property age would have gotten added to the global object.

// ----------------------------------------------------------------------
const sum = eval("10*10+5"); //105
//eval evaluates codes that's passed as a string. If it's an expression, like in this case, it evaluates the expression. The expression is 10 * 10 + 5. This returns the number 105.
// ------------------------------------------------------------------------
sessionStorage.setItem("cool_secret", 123);
// How long is cool_secret accessible? when the user closes the tab
// -------------------------------------------------------------------
var num = 8;
var num = 10;

console.log(num); //10

let num = 8;
let num = 10; // ❌ SyntaxError: Identifier 'num' has already been declared

// With the var keyword, you can declare multiple variables with the same name. The variable will then hold the latest value.
// You cannot do this with let or const since they're block-scoped and therefore can't be redeclared.
// ------------------------------------------------------------------------------------------
const obj = { 1: "a", 2: "b", 3: "c" };
const set = new Set([1, 2, 3, 4, 5]);

console.log(obj.hasOwnProperty("1")); //true
console.log(obj.hasOwnProperty(1)); //true
console.log(set.has("1")); //false
console.log(set.has(1)); //true
// All object keys (excluding Symbols) are strings under the hood, even if you don't type it yourself as a string. This is why obj.hasOwnProperty('1') also returns true.
// It doesn't work that way for a set. There is no '1' in our set: set.has('1') returns false. It has the numeric type 1, set.has(1) returns true.
// ----------------------------------------------------------------------------------
const obj = { a: "one", b: "two", a: "three" };
console.log(obj); //{ a: 'three', b: 'two' }
// If you have two keys with the same name, the key will be replaced. It will still be in its first position, but with the last specified value.
// --------------------------------------------------------------
for (let i = 1; i < 5; i++) {
  if (i === 3) continue;
  console.log(i); //1 2 4
}

// ----------------------------------------------------------
String.prototype.giveLydiaPizza = () => {
  return "Just give Lydia pizza already!";
};

const name = "Lydia";

console.log(name.giveLydiaPizza()); //"Just give Lydia pizza already!"
// here name is of type string, and it can access all the methods and properties defined in the string prototype
// String is a built-in constructor, which we can add properties to. I just added a method to its prototype. Primitive strings are automatically converted into a string object, generated by the string prototype function. So, all strings (string objects) have access to that method!
// --------------------------------------------------------------------
const a = {};
const b = { key: "b" };
const c = { key: "c" };

a[b] = 123;
a[c] = 456;

console.log(a[b]); //456
// Object keys are automatically converted into strings. We are trying to set an object as a key to object a, with the value of 123.
// However, when we stringify an object, it becomes "[object Object]". So what we are saying here, is that a["[object Object]"] = 123. Then, we can try to do the same again. c is another object that we are implicitly stringifying. So then, a["[object Object]"] = 456.
// Then, we log a[b], which is actually a["[object Object]"]. We just set that to 456, so it returns 456.
// second assignment overwrites the first one.

const a = {};
const b = "happy";
const c = "birthday";

a[b] = 123;
a[c] = 456;
console.log(a); //{ happy: 123, birthday: 456 }
console.log(a[b]); //123

const a = {};
const b = "happy";
const c = "happy";

a[b] = 123;
a[c] = 456;
console.log(a); //{ happy: 456 }
console.log(a[b]); //456
// --------------------------------------------------
<div onclick="console.log('first div')">
  <div onclick="console.log('second div')">
    <button onclick="console.log('button')">Click!</button>
  </div>
</div>;
//  What is the event.target when clicking the button?
// button because of event Propagation

// ------------------------------------------------------
<div onclick="console.log('div')">
  <p onclick="console.log('p')">Click here!</p>
</div>;
// When you click the paragraph, what's the logged output?
// p div,If we click p, we see two logs: p and div. During event propagation, there are 3 phases: capturing, target, and bubbling. By default, event handlers are executed in the bubbling phase (unless you set useCapture to true). It goes from the deepest nested element outwards.
// ---------------------------------------------------------
const person = { name: "Lydia" };

function sayHi(age) {
  return `${this.name} is ${age}`;
}
// .call() method invokes the function immediately, with this set to person.
console.log(sayHi.call(person, 21)); //Lydia is 21
// The .bind() method does not invoke the function.
// Instead, it returns a new function with this bound to person, and age pre-filled with 21.
console.log(sayHi.bind(person, 21)); //function
console.log(sayHi.bind(person, 21)()); //Lydia is 21
// With both, we can pass the object to which we want the this keyword to refer to. However, .call is also _executed immediately_!
// .bind. returns a _copy_ of the function, but with a bound context! It is not executed immediately.

// -------------------------------------------------------------------------------
function sayHi() {
  return (() => 0)();
}

console.log(typeof sayHi); //function
console.log(typeof sayHi()); //number

// ------------------------------------------------------------------------------

// Which of these values are falsy?
0;
new Number(0);
("");
(" ");
new Boolean(false);
undefined;

//ans: 0, '', undefined
// 7 falsy values in javascript: false, 0,-0,0n, "",null ,undefined, NaN
// -------------------------------------------------------------------------------------
console.log(typeof typeof 1); //string
console.log(typeof 1); //"number"
typeof 1;
// This evaluates to the string "number" because 1 is a number.
// typeof "number"
// Now you're essentially doing typeof "number", which is the string "string" because "number" is itself a string.

// -----------------------------------------------------------------------------------------
const numbers = [1, 2, 3];
numbers[10] = 11;
console.log(numbers); //[ 1, 2, 3, <7 empty items>, 11 ] or [1, 2, 3, empty x 7, 11]
console.log(numbers[4]); //undefined
// we start with an array which has an indexes 0,1,2
// nums[10]=11
// creates a sparse array. JavaScript arrays can have "holes" — undefined indexes that haven't been explicitly assigned.
// So, indexes 3 through 9 are left empty (undefined), and index 10 is set to 11.
// The resulting array has a length of 11, but elements 3 to 9 are just empty slots, and have undefined values.

// ------------------------------------------------------------------------------
(() => {
  let x, y;
  try {
    throw new Error();
    //It immediately throws an exception (an instance of the built-in Error object).
    // This causes the JavaScript engine to exit the try block and jump into the catch block.
    // The catch(x) part catches the thrown error
  } catch (x) {
    (x = 1), (y = 2);
    console.log(x); //1, local x
  }
  console.log(x); //undefined, outer x
  console.log(y); //2, outer y
})();

// immediately invoked arrow function: (() => { ... })();. Everything runs in its own scope.
// initially: x = undefined, y = undefined because both are declared in the outer function scope
// catch(x) introduces a new x scoped only to the catch block, which shadows the outer x.
// So, inside the catch, the x you are modifying (x = 1) is not the outer x, but a new one local to that block.
// y = 2 modifies the outer y, since there's no local y.

(() => {
  let x, y;
  try {
    // no error thrown
  } catch (x) {
    (x = 1), (y = 2);
    console.log(x); // this wouldn't run
  }
  console.log(x); // undefined
  console.log(y); // undefined
})();

// ------------------------------------------------------------------------------------
[
  [0, 1],
  [2, 3],
].reduce(
  (acc, cur) => {
    return acc.concat(cur);
  },
  [1, 2]
);
//[1, 2, 0, 1, 2, 3]
// -----------------------------------------------------------------------
!!null;
!!"";
!!1;
//output: false false true
// null is falsy. !null returns true. !true returns false.
// "" is falsy. !"" returns true. !true returns false.
// 1 is truthy. !1 returns false. !false returns true.
// ----------------------------------------------------------------------------

setInterval(() => console.log("Hi"), 1000);
// What does the `setInterval` method return in the browser?
// ans: an unique id

// ------------------------------------------------------------------------
[..."Lydia"];
//["L", "y", "d", "i", "a"]
// A string is an iterable. The spread operator maps every character of an iterable to one element.

// -------------------------------------------------------------------------------

function* generator(i) {
  yield i;
  yield i * 2;
}

const gen = generator(10);

console.log(gen.next().value); //10
console.log(gen.next().value); //20

// -----------------------------------------------------------------------
const firstPromise = new Promise((res, rej) => {
  setTimeout(res, 500, "one");
});

const secondPromise = new Promise((res, rej) => {
  setTimeout(res, 100, "two");
});

Promise.race([firstPromise, secondPromise]).then((res) => console.log(res));
//two
// Promise.race() returns a new promise that settles (resolves or rejects) as soon as any one of the promises in the array settles.
// It does not wait for all promises — it’s a race!
// -------------------------------------------------------------------------------
let person = { name: "Lydia" };
const members = [person];
person = null;

console.log(members); //[ { name: 'Lydia' } ]
console.log(person); //null
// let person = { name: "Lydia" };
// A new object { name: "Lydia" } is created and assigned to the variable person.
// At this point, person holds a reference to the object.
// const members = [person];
// You create an array members, and push in the reference stored in person.
// Now both person and members[0] point to the same object in memory.
// person = null;
// You're just changing the person variable to point to null.
// This does not affect the object itself, or other references to it.
// The object still exists and is still referenced by members[0].

// --------------------------------------------------------------------------
const person = {
  name: "Lydia",
  age: 21,
};

for (const item in person) {
  console.log(item); //"name" "age"
}

//for...in Loop:
// Used to iterate over the enumerable property names (keys) of an object.
// for...of Loop:
// Used to iterate over iterable values, like arrays, strings, maps, sets, etc.
// -----------------------------------------------------------------

console.log(3 + 4 + "5"); //75
// ------------------------------------------------------------------------------
const num = parseInt("7*6", 10); //7
// 10 -decimal, radix, * is not a valid digit , it stops here
// parseInt checks whether the characters in the string are valid. Once it encounters a character that isn't a valid number in the radix, it stops parsing and ignores the following characters.
// parseInt() parses a string and tries to convert it to an integer.
// It stops parsing as soon as it hits a character that isn't valid in a number

// ----------------------------------------------------------------------------
[1, 2, 3].map((num) => {
  if (typeof num === "number") return;
  return num * 2;
});
//[undefined, undefined, undefined]
// typeof num === "number" returns true. The map function creates a new array and inserts the values returned from the function.
// However, we don’t return a value. When we don’t return a value from the function, the function returns undefined. For every element in the array, the function block gets called, so for each element we return undefined.

// --------------------------------------------------------------------------------------
function getInfo(member, year) {
  member.name = "Lydia";
  year = "1998";
}

const person = { name: "Sarah" };
const birthYear = "1997";

getInfo(person, birthYear);

console.log(person, birthYear); ////{ name: "Lydia" }, "1997"
console.log(year); //error not defined

//member: an object (in this case, person).
// year: a primitive value (in this case, birthYear).This means that changes to year inside the function do not affect the original birthYear variable outside the function.
// person is an object, and in JavaScript, objects are passed by reference. This means that when person is passed to the function, any changes made to member inside the function will affect the original person object.
// --------------------------------------------------------------------------------
function greeting() {
  throw "Hello world!";
}

function sayHi() {
  try {
    const data = greeting();
    console.log("It worked!", data);
  } catch (e) {
    console.log("Oh no an error:", e);
  }
}

sayHi(); //Oh no an error: Hello world!

// ----------------------------------------------------------------------------
function Car() {
  this.make = "Lamborghini";
  return { make: "Maserati" };
}

const myCar = new Car(); //constructor function
console.log(myCar.make); //"Maserati"
//Car is a constructor function, which when invoked with new, is used to create new objects
//this.make = 'Lamborghini';: This line sets a property make on the newly created object
// return { make: 'Maserati' };: This explicitly returns an object with make: 'Maserati'.
// Normally, the new object would be returned automatically when a constructor function finishes executing. But in this case, the constructor explicitly returns { make: 'Maserati' }. This causes the return value of new Car() to be { make: 'Maserati' }, overriding the default behavior of returning this.
//object returned by the Car constructor ({ make: 'Maserati' })
// -------------------------------------------------------------

(() => {
  let x = (y = 10); //short hand for y=10, let x=y;
})();

console.log(typeof x); //undefined
console.log(typeof y); //number
// Immediately Invoked Function Expression (IIFE), which means the function inside the parentheses is defined and executed immediately.
// x: The variable x is declared with let, which means it is scoped only inside the function. After the function finishes executing, x no longer exists outside of it.
// y: The assignment y = 10 is not using let, const, or var, which means y is implicitly declared as a global variable (in non-strict mode, in strict mode this would throw an error). It is accessible globally.

// ---------------------------------------------------------------------------
class Dog {
  constructor(name) {
    this.name = name;
  }
}

Dog.prototype.bark = function () {
  console.log(`Woof I am ${this.name}`);
};

const pet = new Dog("Mara");

pet.bark(); // "Woof I am Mara"

delete Dog.prototype.bark;

pet.bark(); // TypeError
// We can delete properties from objects using the delete keyword, also on the prototype. By deleting a property on the prototype, it is not available anymore in the prototype chain. In this case, the bark function is not available anymore on the prototype after delete Dog.prototype.bark, yet we still try to access it.
// When we try to invoke something that is not a function, a TypeError is thrown. In this case TypeError: pet.bark is not a function, since pet.bark is undefined.

// -----------------------------------------------------------
const set = new Set([1, 1, 2, 3, 4]);

console.log(set); //{1, 2, 3, 4}

// -------------------------------------------------------------
// counter.js
let counter = 10;
export default counter;  //exports the value of counter (i.e. 10) as the default export. You're exporting a primitive value, not a reference to the variable counter.
```

```javascript
// index.js
import myCounter from './counter';

myCounter += 1;

console.log(myCounter);//TypeError: Assignment to constant variable.
// Importing the default export into the variable myCounter.
// Then trying to increment it: myCounter += 1.
// myCounter holds the imported value, which is a constant binding (read-only) in ES Modules.
// Even though it's a primitive (number), you can't reassign imported bindings, even if they're not declared as const in the original file.

// An imported module is _read-only_: you cannot modify the imported module. Only the module that exports them can change its value.
//correct way
// counter.js
let counter = { value: 10 };
export default counter;
// index.js
import myCounter from './counter.js';

myCounter.value += 1;
console.log(myCounter.value); // 11

// -----------------------------------------------------------------------------------------
const name = 'Lydia';
age = 21;

console.log(delete name);//false
console.log(delete age);//true

// delete operator returns a boolean value: true on a successful deletion, else it'll return false. However, variables declared with the var, const or let keyword cannot be deleted using the delete operator.
// The name variable was declared with a const keyword, so its deletion is not successful: false is returned. When we set age equal to 21, we actually added a property called age to the global object. You can successfully delete proper


// --------------------------------------------------------------------------------
const numbers = [1, 2, 3, 4, 5];
const [y] = numbers;//destructuring

console.log(y);//1


// ------------------------------------------------------------------------------
const user = { name: 'Lydia', age: 21 };
const admin = { admin: true, ...user }; //spread the properties of user

console.log(admin); //{ admin: true, name: "Lydia", age: 21 }

// ------------------------------------------------------------------------------------
const person = { name: 'Lydia' };

Object.defineProperty(person, 'age', { value: 21 });

console.log(person);//{ name: "Lydia", age: 21 }
console.log(Object.keys(person));//["name"]
// Object.defineProperty(obj, prop, descriptor) lets you add or modify a property on an object.
// You can define:
// value: the actual value
// writable: if it can be changed (default: false)
// enumerable: if it shows up in loops and Object.keys() (default: false)
// configurable: if the property can be deleted or redefined (default: false)

// In this example:
// enumerable: false → won’t show up in Object.keys()
// writable: false → can’t change the value
// configurable: false → can’t delete or redefine it

// -----------------------------------------------------------------------------
const settings = {
  username: 'lydiahallie',
  level: 19,
  health: 90,
};

const data = JSON.stringify(settings, ['level', 'health']);
console.log(data); //"{"level":19, "health":90}"
// JSON.stringify() is a method used to convert a JavaScript object into a JSON string
// two arguments:
// The object to convert (in this case, settings).
// A replacer (optional): This can either be a function or an array.
// If it's an array, it specifies a list of keys to include in the resulting JSON string.
// If it's a function, it allows custom transformations of values during the stringification process.

// .json()
// .json() is a method on the Response object in the Fetch API in JavaScript. It is used to parse a JSON response into a JavaScript object.

// ----------------------------------------------------------------------

let num = 10; // initializes a global variable num with the value 10.

//post-increment (num++), which means it increases num after returning its current value.
const increaseNumber = () => num++;
const increasePassedNumber = number => number++;

const num1 = increaseNumber(); //10
const num2 = increasePassedNumber(num1);//10

console.log(num1);//10
console.log(num);//11
//num1 is passed as an argument, and since num1 is 10, number inside the function is also 10.
// The post-increment number++ increments number locally to 11, but the original num1 (which is 10) remains unchanged because the function only modifies its local number variable.
console.log(num2);//10
console.log(num)//11

//++ _first returns_ the value of the operand, _then increments_ the value of the operand
// The value of num1 is 10, since the increaseNumber function first returns the value of num, which is 10, and only increments the value of num afterwards.
// num2 is 10, since we passed num1 to the increasePassedNumber. number is equal to 10(the value of num1). Again, the unary operator ++ _first returns_ the value of the operand, _then increments_ the value of the operand. 

// ----------------------------------------------------------------------------------

const value = { number: 10 };

const multiply = (x = { ...value }) => {
  console.log((x.number *= 2));
};

multiply();//20,with no argument, it uses the default parameter: x = { ...value }.
multiply();//20,
multiply(value);//20,passing the original value object as the argument. x is now referencing the same object as value, so no new object is created.
multiply(value);//40
// This is spread syntax used to create a shallow copy of the value object. This ensures that x in the function will be a new object (with its own number property), and not directly the value object.

// -------------------------------------------------------------------------------------------
[1, 2, 3, 4].reduce((x, y) => console.log(x, y));//1 2 and undefined 3 and undefined 4
// first argument that the reduce method receives is the _accumulator_, x 
// first argument that the reduce method receives is the _accumulator_, x 
// reduce method, we execute a callback function on every element in the array, 
// we are not returning any values,we are simply logging the values of the accumulator and the current value.
// The value of the accumulator is equal to the previously returned value of the callback function. If you don't pass the optional initialValue argument to the reduce method, the accumulator is equal to the first element on the first call.
// On the first call, the accumulator (x) is 1, and the current value (y) is 2. We don't return from the callback function, we log the accumulator and current value: 1 and 2 get logged.
// If you don't return a value from a function, it returns undefined. On the next call, the accumulator is undefined, and the current value is 3. undefined and 3 get logged.
// On the fourth call, we again don't return from the callback function. The accumulator is again undefined, and the current value is 4. undefined and 4 get logged.

// array.reduce(callback, initialValue)
// callback: A function that takes four arguments:
// accumulator – the accumulated result from the previous callback execution
// currentValue – the current element being processed
// currentIndex (optional) – the index of the current element
// array (optional) – the array on which reduce() was called
// initialValue (optional): A value to use as the first argument to the first call of the callback.

// ----------------------------------------------------------------------------------------
class Dog {
  constructor(name) {
    this.name = name;
  }
};

class Labrador extends Dog {
  // 1
  constructor(name, size) {
    this.size = size;
  }
  // 2
  constructor(name, size) {
    super(name);
    this.size = size;
  }
  // 3
  constructor(size) {
    super(name);
    this.size = size;
  }
  // 4
  constructor(name, size) {
    this.name = name;
    this.size = size;
  }

};

// With which constructor can we successfully extend the `Dog` class?
// 2

// ----------------------------------------------------------------------
// index.js
console.log('running index.js');
import { sum } from './sum.js';
console.log(sum(1, 2));

// sum.js
console.log('running sum.js');
export const sum = (a, b) => a + b;
//output:
// running sum.js, running index.js, 3
// With the import keyword, all imported modules are _pre-parsed_. This means that the imported modules get run _first_, the code in the file which imports the module gets executed _after_.
// This is a difference between require() in CommonJS and import! With require(), you can load dependencies on demand while the code is being run. If we would have used require instead of import, running index.js, running sum.js, 3 would have been logged to the console.

// Feature	                   import	                                                      require
// Module System	            ES Modules (ECMAScript Modules - ESM)	                 CommonJS
// Syntax	                  import { x } from './file.js'	                         const x = require('./file.js')
// When Loaded	              Statically loaded (at parse time)	                     Dynamically loaded (at runtime)
// Can Be Top-Level Only	    ✅ Yes	❌                                             No (can be used inside functions)
// File Extension	          Requires .mjs or "type": "module"                      Works in .js by default
// Used In	                  Modern browsers & Node.js (with config)	               Node.js only (older standard)
// -----------------------------------------------------------------------
console.log(Number(2) === Number(2)); //true
console.log(Boolean(false) === Boolean(false)); //true
console.log(Symbol('foo') === Symbol('foo')); //false

// Every Symbol is entirely unique. The purpose of the argument passed to the Symbol is to give the Symbol a description. The value of the Symbol is not dependent on the passed argument. As we test equality, we are creating two entirely new symbols: the first Symbol('foo'), and the second Symbol('foo'). These two values are unique and not equal to each other, Symbol('foo') === Symbol('foo') returns false.
// Number(2) converts 2 to a primitive number.
// Every call to Number(2) returns the same primitive value 2.
// Boolean(false) returns the primitive value false.
// Both sides are the same primitive, so they're equal.

// Symbol('foo') creates a new, unique symbol every time, even if the description is the same.
// Symbol('foo') !== Symbol('foo')

// ---------------------------------------------------------------------------
const name = 'Lydia Hallie';
console.log(name.padStart(13));//' Lydia Hallie'
console.log(name.padStart(2));//'Lydia Hallie'

// If the argument passed to the padStart method is smaller than the length of the array, no padding will be added.
// str.padStart(targetLength [, padString])
// targetLength: The desired length of the final string.
// padString (optional): The string to pad with. Defaults to ' ' (a space) if not provided.
// '5'.padStart(3);       // "  5"
// '42'.padStart(5, '0'); // "00042"
// 'abc'.padStart(10, '123'); // "1231231abc"

// ---------------------------------------------------------------------------------------
console.log('🥑' + '💻'); //"🥑💻"
// ---------------------------------------------------------------
function* startGame() {
  const answer = yield 'Do you love JavaScript?';
  if (answer !== 'Yes') {
    return "Oh wow... Guess we're done here";
  }
  return 'JavaScript loves you back ❤️';
}

const game = startGame();
console.log(/* 1 */); // Do you love JavaScript?
console.log(/* 2 */); // JavaScript loves you back ❤️

// How can we log the values that are commented out after the console.log statement?
// game.next().value and game.next("Yes").value

// A generator function "pauses" its execution when it sees the yield keyword. First, we have to let the function yield the string "Do you love JavaScript?", which can be done by calling game.next().value.
// Every line is executed, until it finds the first yield keyword. There is a yield keyword on the first line within the function: the execution stops with the first yield! _This means that the variable answer is not defined yet!_
// When we call game.next("Yes").value, the previous yield is replaced with the value of the parameters passed to the next() function, "Yes" in this case. The value of the variable answer is now equal to "Yes". The condition of the if-statement returns false, and JavaScript loves you back ❤️ gets logged.

// --------------------------------------------------------------------------------------
console.log(String.raw`Hello\nworld`);//Hello\nworld
// String.raw in JavaScript is a tagged template literal function that returns a raw (unprocessed) string 
// — meaning escape sequences are not interpreted, and backslashes are preserved.
// It gives you the "raw" string contents, as written in your code, without processing escape sequences like \n, \t, \\, etc.
console.log(String.raw`C:\Documents\Projects\table.html`)//C:\Documents\Projects\table.html
console.log(`C:\Documents\Projects\table.html`)//C:DocumentsProjects	able.html
console.log(`Hello\nworld`);
//Hello
//world
// ---------------------------------------------------------------------------------------------
async function getData() {
  return await Promise.resolve('I made it!');
}

const data = getData();
console.log(data);//Promise {}

// An async function always returns a promise. The await still has to wait for the promise to resolve: a pending promise gets returned when we call getData() in order to set data equal to it.
// If we wanted to get access to the resolved value "I made it", we could have used the .then() method on data:
// data.then(res => console.log(res))
// This would've logged "I made it!"



// -------------------------------------------------------------------------------------------
function addToList(item, list) {
  return list.push(item); //2,.push() method returns the _length_ of the new array!
}

const result = addToList('apple', ['banana']);
console.log(result);//2