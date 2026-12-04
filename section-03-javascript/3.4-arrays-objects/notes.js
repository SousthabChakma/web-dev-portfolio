// ===== 3.4 Arrays and Objects =====

// ----- Array Basics -----
{
  const fruits = ["apple", "banana", "cherry"];
  console.log(fruits[0]); // "apple"
  console.log(fruits[1]); // "banana"
  console.log(fruits.length); // 3
}

// ----- Creating Arrays -----
{
  const empty = [];
  const numbers = [1, 2, 3, 4, 5];
  const mixed = ["hello", 42, true, null];
  const nested = [
    [1, 2],
    [3, 4],
    [5, 6],
  ];
  console.log(empty, numbers, mixed, nested);
}

// ----- Modifying Arrays (these change the original) -----
{
  const fruits = ["apple", "banana", "cherry"];
  fruits.push("date");
  console.log(fruits); // add to end
  fruits.pop();
  console.log(fruits); // remove from end
  fruits.unshift("avocado");
  console.log(fruits); // add to start
  fruits.shift();
  console.log(fruits); // remove from start
  fruits.splice(1, 1);
  console.log(fruits); // remove 1 item at index 1
  fruits.splice(1, 0, "blueberry");
  console.log(fruits); // insert at index 1
  console.log(fruits.indexOf("cherry")); // 2
}

// ----- Non-Mutating Array Methods -----
{
  const numbers = [1, 2, 3, 4, 5];
  console.log(numbers.map((n) => n * 2)); // [2, 4, 6, 8, 10]
  console.log(numbers.filter((n) => n % 2 === 0)); // [2, 4]
  console.log(numbers.find((n) => n > 3)); // 4
  console.log(numbers.findIndex((n) => n > 3)); // 3
  console.log(numbers.includes(3)); // true
  console.log(numbers.some((n) => n % 2 === 0)); // true
  console.log(numbers.every((n) => n > 0)); // true
  console.log(numbers.reduce((acc, n) => acc + n, 0)); // 15
  console.log(numbers.slice(1, 4)); // [2, 3, 4]
  console.log([...numbers].sort((a, b) => a - b)); // ascending
  console.log([...numbers].sort((a, b) => b - a)); // descending
  console.log([[1, 2], [3, 4], [5]].flat()); // [1, 2, 3, 4, 5]
}

// ----- Spread with Arrays -----
{
  const arr1 = [1, 2, 3];
  const arr2 = [4, 5, 6];
  console.log([...arr1, ...arr2]); // combine
  console.log([...arr1]); // copy
  console.log([...arr1, 7, 8]); // copy + add
}

// ----- Object Basics -----
{
  const person = {
    name: "Alice",
    age: 28,
    city: "New York",
    isStudent: false,
  };
  console.log(person.name); // dot notation
  console.log(person["age"]); // bracket notation

  person.age = 29;
  person.email = "alice@example.com";
  delete person.isStudent;
  console.log(person);
  console.log("name" in person); // true
}

// ----- Object Methods -----
{
  const person = { name: "Alice", age: 28, city: "NYC" };
  console.log(Object.keys(person));
  console.log(Object.values(person));
  console.log(Object.entries(person));

  for (const [key, value] of Object.entries(person)) {
    console.log(`${key}: ${value}`);
  }
}

// ----- Spread with Objects -----
{
  const defaults = { theme: "light", lang: "en", fontSize: 14 };
  const userPrefs = { theme: "dark", fontSize: 16 };
  console.log({ ...defaults, ...userPrefs }); // later values win

  const person = { name: "Alice", age: 28 };
  console.log({ ...person, age: 30 }); // copy with a change
}

// ----- Array Destructuring -----
{
  const colors = ["red", "green", "blue"];
  const [first, second, third] = colors;
  console.log(first, second, third);

  const [, , last] = colors;
  console.log(last); // "blue"

  const [head, ...rest] = colors;
  console.log(head, rest); // "red" ["green", "blue"]
}

// ----- Object Destructuring -----
{
  const person = { name: "Alice", age: 28, city: "NYC" };
  const { name, age, city } = person;
  console.log(name, age, city);
}
{
  const person = { name: "Alice", age: 28 };
  const { name: fullName, age: years } = person; // rename
  console.log(fullName, years);
}
{
  const person = { name: "Alice", age: 28 };
  const { name, country = "Unknown" } = person; // default value
  console.log(name, country);
}
{
  const user = {
    id: 1,
    profile: { firstName: "Alice", lastName: "Smith" },
  };
  const {
    profile: { firstName, lastName },
  } = user; // nested
  console.log(firstName, lastName);
}

// ----- Destructuring in Function Parameters -----
{
  const greetUser = ({ name, age }) => {
    return `Hi ${name}, you are ${age} years old`;
  };
  console.log(greetUser({ name: "Alice", age: 28 }));
}

// ----- JSON -----
{
  const person = { name: "Alice", age: 28 };
  const json = JSON.stringify(person);
  console.log(json); // '{"name":"Alice","age":28}'

  const parsed = JSON.parse(json);
  console.log(parsed.name); // "Alice"

  console.log(JSON.stringify(person, null, 2)); // pretty print
}
