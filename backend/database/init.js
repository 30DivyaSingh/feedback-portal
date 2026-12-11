
const db = require("./db");

// Create feedback table
const createFeedbackTable = `
    CREATE TABLE IF NOT EXISTS feedback (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
        category TEXT NOT NULL,
        comment TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
`;

// Execute table creation
db.exec(createFeedbackTable);

console.log("Feedback table created successfully!");
