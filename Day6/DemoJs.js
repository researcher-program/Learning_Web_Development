/*
Scope (Where variables live)
*/
let globalVar = "I am global";
function test() {
  let localVar = "I am local";
  console.log(globalVar); // ✅ works
//   console.log(localVar);
}
// console.log(localVar); // ❌ error

// console.log(globalVar);


/*
Closures (VERY IMPORTANT) : A closure = function + its memory
*/

function outer() {
  let count = 0;

//   return function inner() ==>if remove "Return" then getting "Error"!
  return function inner() {
    count++;
    // count++; ==> 0
    console.log(count);
  };
}

let counter = outer();

counter(); // 1
counter(); // 2
counter(); // 3
counter(); // 

/*
Hoisting: JavaScript moves declarations to the top
*/

console.log(a); // undefined
var a = 5;
/*
var a = 1;
var a = 2;
var a = 3;
var a = 4;
var a = 6;
*/

/*
console.log(b);
var b = 5;
*/
/*
var b = 1;
var b = 2;
var b = 3;
var b = 4;
var b = 6;
*/

console.log(c);
var c = 5;

/*
var c = 1;
var c = 2;
var c = 3;
var c = 4;
var c = 6;
*/

// console.log(b); // ❌ error
let b = 10;


/*
Callback Functions
*/

function greet(name, callback) {
  console.log("Hello " + name);
  callback();
//   callback(Arafat); //Nothing to work
}

function done() {
  console.log("Done!"); //Nothing to work
}
greet("Arafat", done); // Now ,Finally it work!