
import "./App.css";
import { useState, useEffect } from "react";

function App() {
    // State variables
    const [rating, setRating] = useState("");
    const [category, setCategory] = useState("");
    const [comment, setComment] = useState("");
    const [message, setMessage] = useState("");
    const [totalFeedback, setTotalFeedback] = useState(0);
    const [averageRating, setAverageRating] = useState(0);

    // Fetch dashboard summary from backend
    async function fetchSummary() {
        try {
            const response = await fetch(
                "http://localhost:5001/api/feedback/summary"
            );

            const data = await response.json();

            if (response.ok) {
                setTotalFeedback(data.summary.totalFeedback);
                setAverageRating(data.summary.averageRating);
            } else {
                console.error("Unable to fetch summary:", data);
            }
        } catch (error) {
            console.error("Error fetching summary:", error);
        }
    }

    // Fetch summary when dashboard first loads
    useEffect(() => {
        fetchSummary();
    }, []);

    // Handle feedback submission
    async function handleSubmit(event) {
        event.preventDefault();

        try {
            const response = await fetch(
                "http://localhost:5001/api/feedback",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        rating: Number(rating),
                        category,
                        comment
                    })
                }
            );

            const data = await response.json();

            if (response.ok) {
                setMessage("Feedback submitted successfully!");

                // Clear the form
                setRating("");
                setCategory("");
                setComment("");

                // Refresh dashboard numbers
                await fetchSummary();

            } else {
                setMessage(data.message || "Unable to submit feedback.");
            }

        } catch (error) {
            console.error("Error submitting feedback:", error);
            setMessage("Cannot connect to the server. Please try again.");
        }
    }

    return (
        <div className="app">
            <nav className="navbar">
                <h2>Feedback Portal</h2>

                <div className="nav-links">
                    <a href="#dashboard">Dashboard</a>
                    <a href="#feedback">Submit Feedback</a>
                </div>
            </nav>

            <main className="container">
                <section id="dashboard">
                    <h1>Customer Feedback Dashboard</h1>

                    <p className="subtitle">
                        View customer experiences and feedback summaries.
                    </p>

                    <div className="summary-cards">
                        <div className="card">
                            <h3>Total Feedback</h3>
                            <h2>{totalFeedback}</h2>
                        </div>

                        <div className="card">
                            <h3>Average Rating</h3>
                            <h2>{averageRating.toFixed(1)} / 5</h2>
                        </div>
                    </div>
                </section>

                <section id="feedback" className="feedback-section">
                    <h2>Share Your Experience</h2>
                    <p>We would love to hear your feedback!</p>

                    <form onSubmit={handleSubmit}>
                        <label htmlFor="rating">Your Rating</label>

                        <select
                            id="rating"
                            value={rating}
                            onChange={(event) => setRating(event.target.value)}
                            required
                        >
                            <option value="">Select a rating</option>
                            <option value="5">5 - Excellent</option>
                            <option value="4">4 - Very Good</option>
                            <option value="3">3 - Good</option>
                            <option value="2">2 - Average</option>
                            <option value="1">1 - Poor</option>
                        </select>

                        <label htmlFor="category">Feedback Category</label>

                        <select
                            id="category"
                            value={category}
                            onChange={(event) => setCategory(event.target.value)}
                            required
                        >
                            <option value="">Select a category</option>
                            <option value="Service">Service</option>
                            <option value="Website Experience">Website Experience</option>
                            <option value="Product Quality">Product Quality</option>
                            <option value="Customer Support">Customer Support</option>
                            <option value="Overall Experience">Overall Experience</option>
                        </select>

                        <label htmlFor="comment">Your Comments</label>

                        <textarea
                            id="comment"
                            value={comment}
                            onChange={(event) => setComment(event.target.value)}
                            placeholder="Tell us about your experience..."
                            rows="4"
                        />

                        <button type="submit">Submit Feedback</button>

                        {message && <p>{message}</p>}
                    </form>
                </section>
            </main>
        </div>
    );
}

export default App;
