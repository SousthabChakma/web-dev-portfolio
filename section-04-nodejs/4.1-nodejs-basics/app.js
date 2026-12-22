// ===== ES Module: importing =====
// Run: node app.js
import calculator from "./math.js"; // default import
import { add, subtract } from "./math.js"; // named imports
import * as math from "./math.js"; // import all

console.log(add(5, 3)); // 8
console.log(subtract(10, 4)); // 6
console.log(calculator.multiply(3, 4)); // 12
console.log(math.add(1, 2)); // 3
