// ===== 4.1 Node.js Basics: Built-in Modules =====
// Run from this folder: node notes.js hello world
import { readFile, writeFile, mkdir, readdir } from "fs/promises";
import path from "path";
import os from "os";
import { EventEmitter } from "events";
import { fileURLToPath } from "url";

// ----- ESM equivalents of __dirname / __filename -----
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
console.log("\n--- __dirname ---");
console.log(__filename);
console.log(__dirname);

// ----- File System (fs/promises) -----
console.log("\n--- fs ---");
const content = await readFile("./data.txt", "utf-8"); // top-level await works in ESM
console.log(content.trim());

await mkdir("./output", { recursive: true });
await writeFile("./output/output.txt", "Hello from Node.js!");
console.log("Wrote output/output.txt");

const files = await readdir("./");
console.log(files);

// ----- Path -----
console.log("\n--- path ---");
console.log(path.join("users", "alice", "documents", "file.txt")); // uses \ on Windows
console.log(path.extname("photo.jpg")); // ".jpg"
console.log(path.basename("photo.jpg", ".jpg")); // "photo"
console.log(path.dirname("/home/user/file.txt")); // "/home/user"
console.log(path.resolve("./src")); // full absolute path

// ----- OS -----
console.log("\n--- os ---");
console.log(os.platform()); // "win32" on Windows
console.log(os.homedir());
console.log(os.cpus().length); // CPU cores
console.log(`${(os.totalmem() / 1024 ** 3).toFixed(1)} GB RAM`);

// ----- URL -----
console.log("\n--- URL ---");
const myUrl = new URL(
  "https://jsonplaceholder.typicode.com:8080/posts?userId=1&_limit=5#comments",
);
console.log(myUrl.hostname); // "jsonplaceholder.typicode.com"
console.log(myUrl.port); // "8080"
console.log(myUrl.pathname); // "/posts"
console.log(myUrl.searchParams.get("userId")); // "1"
console.log(myUrl.hash); // "#comments"

// ----- Process -----
console.log("\n--- process ---");
console.log(process.cwd());
console.log(process.argv);
console.log(process.env.HOME || process.env.USERPROFILE); // HOME on Mac/Linux, USERPROFILE on Windows
console.log(process.env.NODE_ENV); // undefined unless you set it
console.log(process.version);

// ----- Command Line Arguments -----
console.log("\n--- args ---");
const args = process.argv.slice(2); // remove node path and file path
const name = args[0] || "World";
console.log(`Hello, ${name}!`);

// ----- JSON Files -----
console.log("\n--- JSON ---");
const rawData = await readFile("./data.json", "utf-8");
const data = JSON.parse(rawData);
console.log(data);

data.updatedAt = new Date().toISOString();
await writeFile("./output/data-updated.json", JSON.stringify(data, null, 2));
console.log("Wrote output/data-updated.json");

// ----- Event Emitter -----
console.log("\n--- EventEmitter ---");
const emitter = new EventEmitter();

emitter.on("userCreated", (user) => {
  console.log(`Welcome email sent to ${user.email}`);
});
emitter.on("userCreated", (user) => {
  console.log(`User ${user.name} added to database`);
});

emitter.emit("userCreated", { name: "Alice", email: "alice@example.com" });

// ----- Exit -----
process.exit(0); // 0 = success, 1 = error
