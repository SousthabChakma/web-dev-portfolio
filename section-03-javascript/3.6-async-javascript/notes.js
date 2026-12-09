// ===== 3.6 Async JavaScript =====

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// ----- Callbacks (the old way) -----
const callbackDemo = async () => {
  console.log("\n--- Callbacks ---");
  console.log("1. Start");
  setTimeout(() => {
    console.log("2. This runs after 2 seconds");
  }, 2000);
  console.log("3. This runs immediately");
  // Output order: 1, 3, 2
  await sleep(2100); // wait so the next demo doesn't mix in

  // "Callback hell" — don't write code like this (example only):
  // getData((data) => {
  //   processData(data, (result) => {
  //     saveResult(result, (response) => {
  //       console.log("Done!");
  //     });
  //   });
  // });
};

// ----- Promises -----
const promiseDemo = async () => {
  console.log("\n--- Promises ---");
  const promise = new Promise((resolve, reject) => {
    const success = true;
    if (success) {
      resolve("It worked!"); // Fulfilled
    } else {
      reject("It failed!"); // Rejected
    }
  });

  await promise
    .then((result) => console.log(result))
    .catch((error) => console.error(error))
    .finally(() => console.log("Done"));
  // States: Pending -> Fulfilled (resolved) or Rejected (failed)
};

// ----- Async/Await -----
const fetchData = async () => {
  console.log("\n--- Async/Await ---");
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/todos/1",
    );
    const data = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    console.error("Failed to fetch:", error.message);
  }
};

// ----- GET Request -----
const getUsers = async () => {
  console.log("\n--- GET ---");
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const users = await response.json();
    console.log(`Got ${users.length} users. First:`, users[0].name);
    return users;
  } catch (error) {
    console.error("Fetch failed:", error.message);
  }
};

// ----- POST Request -----
const createUser = async (userData) => {
  console.log("\n--- POST ---");
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const newUser = await response.json();
    console.log("Created:", newUser);
    return newUser;
  } catch (error) {
    console.error("Create failed:", error.message);
  }
};

// ----- PUT and DELETE -----
const updateAndDelete = async () => {
  console.log("\n--- PUT / DELETE ---");
  const id = 1;
  try {
    const putRes = await fetch(
      `https://jsonplaceholder.typicode.com/users/${id}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: "Updated Name" }),
      },
    );
    console.log("PUT status:", putRes.status);

    const deleteRes = await fetch(
      `https://jsonplaceholder.typicode.com/users/${id}`,
      {
        method: "DELETE",
      },
    );
    console.log("DELETE status:", deleteRes.status);
  } catch (error) {
    console.error("Request failed:", error.message);
  }
};

// ----- Promise.all (parallel requests) -----
const fetchAll = async () => {
  console.log("\n--- Promise.all ---");
  const base = "https://jsonplaceholder.typicode.com";
  try {
    const [users, posts, comments] = await Promise.all([
      fetch(`${base}/users`).then((r) => r.json()),
      fetch(`${base}/posts`).then((r) => r.json()),
      fetch(`${base}/comments`).then((r) => r.json()),
    ]);
    console.log(
      `users: ${users.length}, posts: ${posts.length}, comments: ${comments.length}`,
    );
  } catch (error) {
    console.error("One of the requests failed:", error.message);
  }
};

// ----- Timers -----
const timersDemo = async () => {
  console.log("\n--- Timers ---");

  const timerId = setTimeout(() => {
    console.log("You will NOT see this — it was cancelled");
  }, 3000);
  clearTimeout(timerId);

  let ticks = 0;
  const intervalId = setInterval(() => {
    ticks++;
    console.log(`Runs every second (${ticks})`);
    if (ticks === 3) {
      clearInterval(intervalId); // stop after 3
    }
  }, 1000);
  await sleep(3200);
};

// ----- Run everything in order -----
const main = async () => {
  await callbackDemo();
  await promiseDemo();
  await fetchData();
  await getUsers();
  await createUser({ name: "Alice", email: "alice@test.com" });
  await updateAndDelete();
  await fetchAll();
  await timersDemo();
  // Loading states pattern needs a web page — see users.html
};

main();
