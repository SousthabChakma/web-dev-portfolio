// ===== 3.6 Exercises (1-4) =====
// Run with: node exercise.js
// Exercise 5 is in users.html (open it in the browser)

const BASE = "https://jsonplaceholder.typicode.com";

// 1. Fetch users and log their names
const logUserNames = async () => {
  try {
    const response = await fetch(`${BASE}/users`);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const users = await response.json();
    users.forEach((user) => console.log(user.name));
  } catch (error) {
    console.error("Failed:", error.message);
  }
};

// 2. Fetch post with id=1
const getPost = async (id) => {
  try {
    const response = await fetch(`${BASE}/posts/${id}`);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const post = await response.json();
    console.log(post.title);
    return post;
  } catch (error) {
    console.error("Failed:", error.message);
  }
};

// 3. Wait N seconds, then return a message
const wait = (seconds) =>
  new Promise((resolve) => {
    setTimeout(() => resolve(`Waited ${seconds} second(s)`), seconds * 1000);
  });

// 4. Fetch users AND posts in parallel
const getUsersAndPosts = async () => {
  try {
    const [users, posts] = await Promise.all([
      fetch(`${BASE}/users`).then((r) => r.json()),
      fetch(`${BASE}/posts`).then((r) => r.json()),
    ]);
    console.log(`Got ${users.length} users and ${posts.length} posts`);
  } catch (error) {
    console.error("One of the requests failed:", error.message);
  }
};

const main = async () => {
  console.log("--- 1. User names ---");
  await logUserNames();

  console.log("\n--- 2. Post 1 ---");
  await getPost(1);

  console.log("\n--- 3. Wait ---");
  const message = await wait(2);
  console.log(message);

  console.log("\n--- 4. Users + posts in parallel ---");
  await getUsersAndPosts();
};

main();
