// ===== 3.1 Variables and Data Types =====

// ----- Variables -----
{
  const name = "Alice"; // can't be reassigned
  let score = 0; // can be reassigned
  score = 10;
  console.log(name, score);
}

// ----- Naming Rules -----
{
  const firstName = "Alice";
  const MAX_RETRIES = 3;
  const $element = "div";
  const _private = true;
  console.log(firstName, MAX_RETRIES, $element, _private);
  // Invalid (would crash):
  // const 2fast = true;
  // const my-name = "Alice";
  // const let = "hello";
}

// ----- Strings -----
{
  const greeting = "Hello, World!";
  const name = "  Alice  ";
  console.log(greeting.length);
  console.log(greeting.toUpperCase());
  console.log(greeting.toLowerCase());
  console.log(greeting.includes("World"));
  console.log(greeting.replace("World", "JavaScript"));
  console.log(greeting.slice(0, 5));
  console.log(greeting.split(", "));
  console.log(name.trim());
}

// ----- Template Literals -----
{
  const name = "Alice";
  const age = 28;
  const old = "My name is " + name + " and I am " + age + " years old.";
  const modern = `My name is ${name} and I am ${age} years old.`;
  console.log(old);
  console.log(modern);
}

// ----- Numbers -----
{
  console.log(10 + 3, 10 - 3, 10 * 3, 10 / 3, 10 % 3, 10 ** 2);
  console.log(Math.round(3.7), Math.floor(3.7), Math.ceil(3.2));
  console.log(Math.max(1, 5, 3), Math.min(1, 5, 3));
  console.log(Math.random());
  console.log(Number("42"), parseInt("42px"));
}

// ----- Booleans and Comparison -----
{
  console.log(5 > 3, 5 < 3, 5 >= 5, 5 <= 4);
  console.log(5 === 5, 5 !== 3);
  console.log(5 === "5"); // false
  console.log(5 == "5"); // true (avoid ==)
}

// ----- Null and Undefined -----
{
  let result;
  const empty = null;
  console.log(result, empty);
  console.log(result === undefined, empty === null);
}

// ----- typeof -----
{
  console.log(typeof "hello", typeof 42, typeof true);
  console.log(typeof undefined, typeof null, typeof {}, typeof []);
}

// ----- Type Conversion -----
{
  console.log(String(42), (42).toString());
  console.log(Number("42"), Number("hello"), Number(true), Number(false));
  console.log(
    Boolean(0),
    Boolean(""),
    Boolean(null),
    Boolean(undefined),
    Boolean(NaN),
  );
  console.log(Boolean("hello"), Boolean(42), Boolean([]), Boolean({}));
}

// ----- Operators -----
{
  let x = 10;
  x += 5;
  x -= 3;
  x *= 2;
  x /= 4;
  x++;
  x--;
  console.log(x); // 6
  const a = true;
  const b = false;
  console.log(a && b, a || b, !a);
}

// ----- ?? and ?. -----
{
  const username = null;
  console.log(username ?? "Anonymous");
  const user = { name: "Alice", address: null };
  console.log(user.address?.city);
}

// ----- Console Methods -----
{
  console.warn("Warning message");
  console.error("Error message");
  console.table([
    { name: "Alice", age: 28 },
    { name: "Bob", age: 32 },
  ]);
  console.time("timer");
  console.timeEnd("timer");
}
