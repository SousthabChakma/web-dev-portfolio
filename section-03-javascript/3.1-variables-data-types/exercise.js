// ===== 3.1 Exercises =====

// 1. Variables for first name, last name, and age
const firstName = "Sousthab";
const lastName = "Chakma";
const age = 22;

// 2. Template literal
const intro = `Hi, I'm ${firstName} ${lastName} and I'm ${age} years old`;
console.log(intro);

// 3. Is age greater than 18?
const isAdult = age > 18;
console.log(isAdult);

// 4. Trim whitespace
const messy = "  hello world  ";
console.log(messy.trim());

// 5. Convert "123" to a number and add 7
const total = Number("123") + 7;
console.log(total); // 130

// 6. typeof null
console.log(typeof null); // "object" (known JS bug)

// 7. Nullish coalescing default
let nickname;
console.log(nickname ?? "No nickname");
