
const express = require("express");

const router = express.Router();

const {
    submitFeedback, getAllFeedback, getFeedbackSummary
} = require("../controllers/feedbackControllers");

// API to submit feedback
router.post("/", submitFeedback);

// API to get all feedback
router.get("/", getAllFeedback);

// GET route for dashboard summary
router.get("/summary", getFeedbackSummary);

module.exports = router;
