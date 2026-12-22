// ===== CommonJS (older style): importing =====
// Run: node cjs/app.cjs
const { add, subtract } = require("./math.cjs");

console.log(add(5, 3)); // 8
console.log(subtract(10, 4)); // 6
