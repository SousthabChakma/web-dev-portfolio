import dayjs from "dayjs";
import chalk from "chalk";

const now = dayjs().format("MMMM D, YYYY h:mm A");
console.log(chalk.blue(`Current time: ${now}`));
console.log(chalk.green("✓ npm is working!"));
console.log(chalk.red("✗ This is an error message"));
