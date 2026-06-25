
// Basic Types :

let name: string = "Arafat";
let age: number = 20;
let isStudent: boolean = true;

let hobbies: string[] = ["Coding", "Reading", "Teaching"];

// Functions with Types:

function greet(name: string): void {
  console.log("Hello " + name);
}

function add(a: number, b: number): number {
  return a + b;
}

greet("Arafat");
console.log(add(5, 10));

// Interfaces (Define Object Structure): 

interface Person {
  name: string;
  age: number;
  isStudent?: boolean; // optional
}

let user: Person = {
  name: "Arafat",
  age: 20
};

// Type Aliases :

type ID = string | number;

// let userId: ID = 123; // Same
let userId: ID = "abc"; // Same
userId = "abc123"; // ✅ works