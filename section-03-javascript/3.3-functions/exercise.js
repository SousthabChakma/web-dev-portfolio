// ===== 3.3 Exercises =====

// 1. Celsius to Fahrenheit
const toFahrenheit = (c) => (c * 9) / 5 + 32;
console.log(toFahrenheit(0)); // 32
console.log(toFahrenheit(100)); // 212

// 2. Return only numbers greater than 10
const greaterThanTen = (numbers) => numbers.filter((n) => n > 10);
console.log(greaterThanTen([5, 12, 8, 20, 3])); // [12, 20]

// 3. Reverse a string
const reverseString = (str) => str.split("").reverse().join("");
console.log(reverseString("hello")); // "olleh"

// 4. createMultiplier (closure)
const createMultiplier = (factor) => (n) => n * factor;
const triple = createMultiplier(3);
console.log(triple(5)); // 15

// 5. Count letters with reduce
const countLetters = (str) =>
  str.split("").reduce((counts, letter) => {
    counts[letter] = (counts[letter] || 0) + 1;
    return counts;
  }, {});
console.log(countLetters("hello")); // { h: 1, e: 1, l: 2, o: 1 }
