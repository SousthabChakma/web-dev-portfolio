// ===== ES Module: exporting =====
export const add = (a, b) => a + b;
export const subtract = (a, b) => a - b;
export const multiply = (a, b) => a * b;

// Default export (one per file)
const calculator = { add, subtract, multiply };
export default calculator;
