/* Helper script to generate a secure scrypt password hash for .env
 * Usage: npm run hash-password -- "YourNewStrongPassword"
 */
"use strict";

const crypto = require("crypto");

const password = process.argv[2];
if (!password || password.length < 8) {
  console.error("Usage: npm run hash-password -- \"<password-min-8-chars>\"");
  process.exit(1);
}

const salt = crypto.randomBytes(16).toString("hex");
const derived = crypto.scryptSync(password, salt, 64).toString("hex");
console.log(`ADMIN_PASSWORD_HASH=${salt}:${derived}`);
