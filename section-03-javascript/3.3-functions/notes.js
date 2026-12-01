// ===== 3.3 Functions =====

// ----- Function Declaration -----
{
  function greet(name) {
    return `Hello, ${name}!`;
  }
  console.log(greet("Alice"));
  console.log(greet("Bob"));
}

// ----- Function Expression -----
{
  const greet = function (name) {
    return `Hello, ${name}!`;
  };
  console.log(greet("Alice"));
}

// ----- Arrow Functions -----
{
  const greetFull = (name) => {
    return `Hello, ${name}!`;
  };
  const greetShort = (name) => `Hello, ${name}!`;
  const double = (n) => n * 2;
  const sayHi = () => "Hi!";
  const add = (a, b) => a + b;

  console.log(greetFull("Alice"));
  console.log(greetShort("Bob"));
  console.log(double(4));
  console.log(sayHi());
  console.log(add(2, 3));
}

// ----- Parameters and Arguments -----
{
  function add(a, b) {
    // a and b are parameters
    return a + b;
  }
  console.log(add(3, 5)); // 3 and 5 are arguments
}

// ----- Default Parameters -----
{
  const greet = (name = "World") => `Hello, ${name}!`;
  console.log(greet("Alice"));
  console.log(greet());
}

// ----- Rest Parameters -----
{
  const sum = (...numbers) => {
    return numbers.reduce((total, n) => total + n, 0);
  };
  console.log(sum(1, 2, 3));
  console.log(sum(1, 2, 3, 4, 5));
}

// ----- Return Values -----
{
  const multiply = (a, b) => a * b;
  console.log(multiply(3, 4)); // 12

  const divide = (a, b) => {
    if (b === 0) {
      return "Cannot divide by zero"; // guard clause
    }
    return a / b;
  };
  console.log(divide(10, 2));
  console.log(divide(10, 0));

  const logMessage = (msg) => {
    console.log(msg);
  };
  console.log(logMessage("Side effect only")); // undefined
}

// ----- Scope -----
{
  const globalVar = "I'm everywhere";

  function example() {
    const localVar = "I'm only in this function";
    console.log(globalVar);
    console.log(localVar);
  }
  example();
  console.log(globalVar);
  // console.log(localVar); // ERROR: not defined
}

// ----- Block Scope -----
{
  if (true) {
    const blockVar = "I'm in this block only";
    console.log(blockVar);
  }
  // console.log(blockVar); // ERROR: not defined
}

// ----- Higher-Order Functions -----
{
  const numbers = [1, 2, 3, 4, 5];
  console.log(numbers.map((n) => n * 2));
  console.log(numbers.filter((n) => n % 2 === 0));
  console.log(numbers.reduce((sum, n) => sum + n, 0));

  const createGreeter = (greeting) => {
    return (name) => `${greeting}, ${name}!`;
  };
  const sayHello = createGreeter("Hello");
  const sayHi = createGreeter("Hi");
  console.log(sayHello("Alice"));
  console.log(sayHi("Bob"));
}

// ----- Callbacks -----
{
  setTimeout(() => {
    console.log("This runs after 2 seconds");
  }, 2000);

  const names = ["Alice", "Bob", "Charlie"];
  names.forEach((name, index) => {
    console.log(`${index + 1}. ${name}`);
  });
}

// ----- Closures -----
{
  const createCounter = () => {
    let count = 0; // "closed over"
    return {
      increment: () => ++count,
      decrement: () => --count,
      getCount: () => count,
    };
  };

  const counter = createCounter();
  console.log(counter.increment()); // 1
  console.log(counter.increment()); // 2
  console.log(counter.decrement()); // 1
  console.log(counter.getCount()); // 1
}

// ----- Common Array Methods -----
{
  const people = [
    { name: "Alice", age: 28 },
    { name: "Bob", age: 22 },
    { name: "Charlie", age: 35 },
    { name: "Diana", age: 19 },
  ];

  console.log(people.map((person) => person.name));
  console.log(people.filter((person) => person.age >= 21));
  console.log(people.find((person) => person.name === "Bob"));
  console.log(people.some((person) => person.age < 18)); // false
  console.log(people.every((person) => person.age >= 18)); // true
  console.log([...people].sort((a, b) => a.age - b.age));
}

// ----- Pure vs Impure Functions -----
{
  // Pure
  const add = (a, b) => a + b;
  const formatName = (first, last) => `${first} ${last}`;
  console.log(add(2, 3), formatName("Alice", "Smith"));

  // Impure (changes something outside itself)
  let total = 0;
  const addToTotal = (n) => {
    total += n;
    return total;
  };
  console.log(addToTotal(5), addToTotal(5)); // 5 10 (same input, different output)
}
