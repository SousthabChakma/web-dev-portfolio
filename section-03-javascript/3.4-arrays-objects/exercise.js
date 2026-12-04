// ===== 3.4 Exercises =====

// 1. Square each number with map
const numbers = [1, 2, 3, 4, 5];
const squared = numbers.map((n) => n * n);
console.log(squared); // [1, 4, 9, 16, 25]

// 2. People over 25 -> just their names
const people = [
  { name: "Alice", age: 28 },
  { name: "Bob", age: 22 },
  { name: "Charlie", age: 35 },
  { name: "Diana", age: 19 },
];
const namesOver25 = people
  .filter((person) => person.age > 25)
  .map((person) => person.name);
console.log(namesOver25); // ["Alice", "Charlie"]

// 3. Longest word with reduce
const words = ["apple", "banana", "strawberry", "kiwi"];
const longest = words.reduce((longestSoFar, word) =>
  word.length > longestSoFar.length ? word : longestSoFar,
);
console.log(longest); // "strawberry"

// 4. Destructure name and age
const person = { name: "Sousthab", age: 23, city: "Melbourne" };
const { name, age } = person;
console.log(name, age);

// 5. Merge defaults with user preferences
const defaults = { theme: "light", lang: "en", fontSize: 14 };
const userPrefs = { theme: "dark", fontSize: 16 };
const settings = { ...defaults, ...userPrefs };
console.log(settings); // { theme: "dark", lang: "en", fontSize: 16 }
