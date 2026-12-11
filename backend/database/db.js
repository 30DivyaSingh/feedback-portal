const Database = require("better-sqlite3");
const path = require("path");

// Create or connect to the database
const dbPath = path.join(__dirname, "feedback.db");

const db = new Database(dbPath);

// Enable foreign key support
db.pragma("foreign_keys = ON");

console.log("SQLite database connected successfully!");

// Export database connection
module.exports = db;