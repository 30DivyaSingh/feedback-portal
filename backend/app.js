
const express = require("express");
const cors = require("cors");

const app = express();

// Initialize feedback table
require("./database/init");

// Middleware
app.use(cors());
app.use(express.json());

// Test API
app.get("/", (req, res) => {
    res.send("Feedback Portal Backend is running!");
});

// Health check API
app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "Backend is working successfully"
    });
});

// Feedback routes
const feedbackRoutes = require("./routes/feedbackRoutes");
app.use("/api/feedback", feedbackRoutes);

// Start server locally only
if (require.main === module) {
    const PORT = 5001;

    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });
}

// Export Express app for Vercel
module.exports = app;
