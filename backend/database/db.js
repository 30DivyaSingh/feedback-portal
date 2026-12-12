
const Database = require("better-sqlite3");
const path = require("path");

// Use temporary storage on Vercel,
// and the existing database file locally.
const dbPath = process.env.VERCEL
    ? path.join("/tmp", "feedback.db")
    : path.join(__dirname, "feedback.db");

const db = new Database(dbPath);

// Enable foreign key support
db.pragma("foreign_keys = ON");

console.log("SQLite database connected successfully!");

module.exports = db;
