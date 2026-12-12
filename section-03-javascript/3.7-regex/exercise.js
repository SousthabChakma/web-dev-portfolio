// ===== 3.7 Exercises =====

// 1. Hex color code: #fff or #a3b2c1
const hexColor = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;
console.log(
  "1.",
  hexColor.test("#fff"),
  hexColor.test("#a3b2c1"),
  hexColor.test("#12345"),
); // true true false

// 2. Extract the domain from an email
const email = "user@domain.com";
const domain = email.match(/@(.+)$/)[1];
console.log("2.", domain); // "domain.com"

// 3. Date in DD/MM/YYYY format
const dateRegex = /^(0[1-9]|[12]\d|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/;
console.log(
  "3.",
  dateRegex.test("15/01/2025"),
  dateRegex.test("32/01/2025"),
  dateRegex.test("15/13/2025"),
); // true false false

// 4. All words starting with a capital letter
const sentence = "Sousthab studies at Swinburne in Melbourne";
console.log("4.", sentence.match(/\b[A-Z][a-z]*\b/g)); // ["Sousthab", "Swinburne", "Melbourne"]

// 5. IP address (basic)
const ipRegex = /^(\d{1,3}\.){3}\d{1,3}$/;
console.log("5.", ipRegex.test("192.168.1.1"), ipRegex.test("192.168.1")); // true false

// 6. "firstName lastName" -> "lastName, firstName"
const name = "John Smith";
console.log("6.", name.replace(/(\w+)\s(\w+)/, "$2, $1")); // "Smith, John"
