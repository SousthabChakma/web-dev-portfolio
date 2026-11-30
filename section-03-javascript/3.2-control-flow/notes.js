// ===== 3.2 Control Flow =====

// ----- If/Else -----
{
  const age = 20;
  if (age >= 18) {
    console.log("You are an adult");
  } else {
    console.log("You are a minor");
  }
}

// ----- Else If -----
{
  const score = 75;
  if (score >= 90) {
    console.log("Grade: A");
  } else if (score >= 80) {
    console.log("Grade: B");
  } else if (score >= 70) {
    console.log("Grade: C");
  } else if (score >= 60) {
    console.log("Grade: D");
  } else {
    console.log("Grade: F");
  }
}

// ----- Combining Conditions -----
{
  const age = 25;
  const hasLicense = true;
  if (age >= 18 && hasLicense) {
    console.log("You can drive");
  }

  const isWeekend = true;
  const isHoliday = false;
  if (isWeekend || isHoliday) {
    console.log("No work today!");
  }

  const isLoggedIn = false;
  if (!isLoggedIn) {
    console.log("Please log in");
  }
}

// ----- Ternary -----
{
  const age = 20;
  const status = age >= 18 ? "adult" : "minor";
  console.log(status);

  const isLoggedIn = true;
  const username = "Alice";
  const greeting = isLoggedIn ? `Welcome, ${username}` : "Please log in";
  console.log(greeting);

  console.log(`You are ${age >= 18 ? "an adult" : "a minor"}`);
}

// ----- Switch -----
{
  const day = "Monday";
  switch (day) {
    case "Monday":
    case "Tuesday":
    case "Wednesday":
    case "Thursday":
    case "Friday":
      console.log("Weekday — time to work");
      break;
    case "Saturday":
    case "Sunday":
      console.log("Weekend — time to relax");
      break;
    default:
      console.log("Invalid day");
  }
}

// ----- For Loops -----
{
  for (let i = 0; i < 5; i++) {
    console.log(`Iteration ${i}`);
  }

  for (let i = 10; i > 0; i--) {
    console.log(i);
  }

  const fruits = ["apple", "banana", "cherry"];
  for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
  }
}

// ----- For...of (arrays) -----
{
  const colors = ["red", "green", "blue"];
  for (const color of colors) {
    console.log(color);
  }
}

// ----- For...in (objects) -----
{
  const person = { name: "Alice", age: 28, city: "NYC" };
  for (const key in person) {
    console.log(`${key}: ${person[key]}`);
  }
}

// ----- While -----
{
  let count = 0;
  while (count < 5) {
    console.log(`Count: ${count}`);
    count++;
  }
}

// ----- Do...While -----
{
  let input;
  do {
    input = "valid"; // in real code this would be user input
    console.log("Processing input...");
  } while (input !== "valid");
}

// ----- Break -----
{
  for (let i = 0; i < 100; i++) {
    if (i === 5) {
      break;
    }
    console.log(i);
  }
}

// ----- Continue -----
{
  for (let i = 0; i < 10; i++) {
    if (i % 2 === 0) {
      continue;
    }
    console.log(i);
  }
}

// ----- Truthy and Falsy -----
{
  const username = "";
  if (username) {
    console.log(`Hello, ${username}`);
  } else {
    console.log("No username provided");
  }
}

// ----- try/catch/finally -----
{
  try {
    JSON.parse("invalid json");
  } catch (error) {
    console.error("Failed to parse JSON:", error.message);
  } finally {
    console.log("Done attempting to parse");
  }
}

// ----- Throwing Errors -----
{
  function divide(a, b) {
    if (b === 0) {
      throw new Error("Cannot divide by zero");
    }
    return a / b;
  }

  try {
    divide(10, 0);
  } catch (error) {
    console.error(error.message);
  }
}
