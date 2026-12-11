
const db = require("../database/db");
const allowedCategories = require("../config/categories");

// Handle feedback submission
const submitFeedback = (req, res) => {
    try {
        const { rating, category, comment } = req.body;

        // Validate rating
        if (
            !Number.isInteger(rating) ||
            rating < 1 ||
            rating > 5
        ) {
            return res.status(400).json({
                success: false,
                message: "Rating must be a whole number between 1 and 5."
            });
        }

        // Validate category
        if (!allowedCategories.includes(category)) {
            return res.status(400).json({
                success: false,
                message: "Please select a valid feedback category."
            });
        }

        // Save feedback to database
        const insertFeedback = db.prepare(`
            INSERT INTO feedback (rating, category, comment)
            VALUES (?, ?, ?)
        `);

        const result = insertFeedback.run(
            rating,
            category,
            comment?.trim() || null
        );

        return res.status(201).json({
            success: true,
            message: "Feedback submitted successfully!",
            feedbackId: result.lastInsertRowid
        });

    } catch (error) {
        console.error("Feedback submission error:", error);

        return res.status(500).json({
            success: false,
            message: "Something went wrong while submitting feedback."
        });
    }
};

const getAllFeedback = (req, res) => {
    try{
        const feedback = db.prepare(
            "SELECT * FROM feedback ORDER BY created_at DESC"
        ).all();
        return res.status(200).json({
            success: true,
            count: feedback.length,
            feedback: feedback
        });
        }
        catch (error){
            console.error("Error fetching feedback:", error);
            return res.status(500).json({
                success: false,
                message: "Unable to retrieve feedback."
            });
        }            
};


const getFeedbackSummary = (req, res) => {
    try {

        // Get total feedback and average rating
        const overallStats = db.prepare(`
            SELECT
                COUNT(*) AS totalFeedback,
                ROUND(AVG(rating), 2) AS averageRating
            FROM feedback
        `).get();

        // Get rating distribution
        const ratingDistribution = db.prepare(`
            SELECT
                rating,
                COUNT(*) AS count
            FROM feedback
            GROUP BY rating
            ORDER BY rating DESC
        `).all();

        // Get category-wise feedback count
        const categoryStats = db.prepare(`
            SELECT
                category,
                COUNT(*) AS count
            FROM feedback
            GROUP BY category
            ORDER BY count DESC
        `).all();

        return res.status(200).json({
            success: true,
            summary: {
                totalFeedback: overallStats.totalFeedback,
                averageRating: overallStats.averageRating || 0,
                ratingDistribution,
                categoryStats
            }
        });

    } catch (error) {

        console.error("Error generating feedback summary:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to generate feedback summary."
        });
    }
};



module.exports = { submitFeedback,
    getAllFeedback,
    getFeedbackSummary
};
