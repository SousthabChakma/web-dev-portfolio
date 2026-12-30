// ===== Load and export settings from .env =====
import "dotenv/config"; // loads .env into process.env (must be first)

// Stop the app early if something important is missing
const required = ["APP_NAME", "SECRET_KEY"];
for (const key of required) {
  if (!process.env[key]) {
    console.error(`Missing required environment variable: ${key}`);
    process.exit(1);
  }
}

const config = {
  appName: process.env.APP_NAME,
  port: parseInt(process.env.PORT || "3000"), // env values are always strings
  secretKey: process.env.SECRET_KEY,
  debug: process.env.DEBUG === "true", // turn "true"/"false" into a boolean
};

export default config;
