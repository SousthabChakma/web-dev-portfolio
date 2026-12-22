// ===== CommonJS (older style): exporting =====
// .cjs forces CommonJS even though package.json says "type": "module"
const add = (a, b) => a + b;
const subtract = (a, b) => a - b;

module.exports = { add, subtract };
