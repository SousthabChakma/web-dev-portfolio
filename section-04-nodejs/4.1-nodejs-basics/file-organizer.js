// ===== Practical Example: File Organizer =====
// Run: node file-organizer.js
// Sorts files into folders by extension (jpg/, pdf/, txt/ ...)
import { readdir, mkdir, rename, writeFile } from "fs/promises";
import { existsSync } from "fs";
import path from "path";

const organizeFiles = async (directory) => {
  const files = await readdir(directory);

  for (const file of files) {
    const ext = path.extname(file).toLowerCase().slice(1);
    if (!ext) continue; // skip folders / files with no extension

    const folder = path.join(directory, ext);
    await mkdir(folder, { recursive: true });

    const oldPath = path.join(directory, file);
    const newPath = path.join(folder, file);
    await rename(oldPath, newPath);

    console.log(`Moved: ${file} → ${ext}/`);
  }
};

// Make some test files the first time, so there's something to organize
const createTestFiles = async (directory) => {
  await mkdir(directory, { recursive: true });
  const names = [
    "photo.jpg",
    "notes.txt",
    "resume.pdf",
    "song.mp3",
    "todo.txt",
  ];
  for (const name of names) {
    await writeFile(path.join(directory, name), "test");
  }
  console.log(`Created test files in ${directory}`);
};

const targetDir = process.argv[2] || "./messy-folder";

if (!existsSync(targetDir)) {
  await createTestFiles(targetDir);
}
await organizeFiles(targetDir);
