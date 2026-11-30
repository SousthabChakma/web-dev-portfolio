// ===== 3.2 Exercises =====

// 1. FizzBuzz (1-100)
for (let i = 1; i <= 100; i++) {
  if (i % 15 === 0) {
    console.log("FizzBuzz");
  } else if (i % 3 === 0) {
    console.log("Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}

// 2. Score (0-100) to letter grade
function getGrade(score) {
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  if (score >= 60) return "D";
  return "F";
}
console.log(getGrade(95)); // A
console.log(getGrade(72)); // C
console.log(getGrade(40)); // F

// 3. Even numbers from 1-50
for (let i = 1; i <= 50; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}

// 4. First number > 1000 divisible by both 7 and 13
let num = 1001;
while (num % 7 !== 0 || num % 13 !== 0) {
  num++;
}
console.log(num); // 1001 (7 × 11 × 13)

// 5. try/catch that handles a TypeError
try {
  const user = null;
  console.log(user.name); // can't read property of null
} catch (error) {
  if (error instanceof TypeError) {
    console.log("Caught a TypeError:", error.message);
  }
}
