# Feedback Portal

A full-stack feedback management application developed as part of a Full Stack Development Internship.

The application allows users to submit feedback by selecting a star rating, choosing a feedback category, and optionally adding comments. It also provides a dashboard that displays feedback statistics, including total submissions, average rating, rating distribution, and category-wise feedback counts.

**Live Application:** https://feedback-portal-vercel.vercel.app/  
**GitHub Repository:** https://github.com/30DivyaSingh/feedback-portal

---

## 1. Project Overview

The Feedback Portal is designed to provide a simple interface for collecting and analysing user feedback.

Users can:
- Submit ratings from 1 to 5 stars.
- Select a feedback category.
- Add an optional comment.
- View an automatically updated feedback dashboard.

The dashboard presents feedback statistics in an organised format, making it easier to understand overall user satisfaction and identify areas that may need improvement.

## 2. Key Features

### Feedback Submission
- Interactive 1–5 star rating selection.
- Category selection.
- Optional comment field.
- Form validation before submission.
- Success and error messages.

### Feedback Dashboard
- Total feedback count.
- Average rating.
- Rating-wise distribution from 1 to 5 stars.
- Category-wise feedback counts.
- Displays categories and ratings even when their counts are zero.
- Automatically refreshes dashboard statistics after successful feedback submission.

### User Interface
- Responsive design for desktop and mobile screens.
- Clean and organised dashboard layout.
- Easy-to-use feedback form.

## 3. Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, JavaScript, CSS |
| Frontend tooling | Vite |
| Backend | Node.js, Express.js |
| API communication | REST APIs, HTTP, JSON |
| Database | SQLite |
| Database library | better-sqlite3 |
| Development tools | Visual Studio Code, npm |
| Version control | Git, GitHub |
| Deployment | Vercel |

## 4. System Architecture

The application follows a frontend-backend-database architecture.

```text
             USER
               |
               v
       REACT FRONTEND
          (Vite)
               |
               | HTTP / JSON
               v
       EXPRESS BACKEND
          (Node.js)
               |
        ----------------
        |              |
        v              v
   API ROUTES      CONTROLLERS
        |              |
        ----------------
               |
               v
          SQLITE DATABASE
          (better-sqlite3)
```

### Frontend
The React application provides the feedback form and dashboard. It communicates with the backend through REST API requests.

### Backend
The Express application handles incoming requests, validates feedback data, interacts with the database, and returns JSON responses.

### Database
SQLite stores submitted feedback records.

## 5. Database Design

The project uses SQLite with a table named `feedback`.

### Feedback Table

| Column | Data Type | Description |
|---|---|---|
| id | INTEGER | Primary key with auto-increment |
| rating | INTEGER | Rating between 1 and 5 |
| category | TEXT | Selected feedback category |
| comment | TEXT | Optional user comment |
| created_at | DATETIME | Timestamp of feedback submission |

### Table Creation

```sql
CREATE TABLE IF NOT EXISTS feedback (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    rating INTEGER NOT NULL
        CHECK (rating BETWEEN 1 AND 5),
    category TEXT NOT NULL,
    comment TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

The database is initialised through the backend database initialisation script.

## 6. Feedback Categories

The application currently supports the following categories:

1. Service
2. Website Experience
3. Product Quality
4. Customer Support
5. Overall Experience

The backend validates submitted categories against the permitted category list.

## 7. Backend API Endpoints

The backend exposes the following endpoints:

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Checks backend availability |
| POST | `/api/feedback` | Submits new feedback |
| GET | `/api/feedback` | Retrieves feedback records |
| GET | `/api/feedback/summary` | Retrieves dashboard statistics |

### Feedback Submission

The POST endpoint accepts rating, category, and comment data.

The backend validates the submitted information before inserting it into SQLite.

### Feedback Summary

The summary endpoint calculates:
- Total number of feedback submissions.
- Average rating.
- Distribution of ratings from 1 to 5.
- Feedback count for each supported category.

## 8. Validation and Error Handling

Validation is performed on the backend to prevent invalid data from being stored.

The implemented checks include:

- Rating must be a whole number between 1 and 5.
- Category must match one of the supported categories.
- Required form fields must be provided.
- Invalid feedback submissions are rejected with an appropriate error response.

The database also enforces a rating constraint through its `CHECK` condition.

## 9. Application Workflow

1. The user opens the Feedback Portal.
2. The user selects a star rating.
3. The user chooses a feedback category.
4. The user optionally enters a comment.
5. The frontend sends a POST request to `/api/feedback`.
6. The backend validates the submitted data.
7. Valid feedback is inserted into the SQLite database.
8. The frontend requests updated dashboard statistics from `/api/feedback/summary`.
9. The dashboard refreshes to display the latest statistics.

## 10. Project Structure

The project is organised into separate frontend and backend directories.

```text
feedback-portal/
│
├── frontend/
│   ├── src/
│   │   └── App.jsx
│   ├── public/
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── backend/
│   ├── config/
│   │   └── categories.js
│   ├── controllers/
│   │   └── feedbackControllers.js
│   ├── database/
│   │   ├── db.js
│   │   └── init.js
│   ├── routes/
│   │   └── feedbackRoutes.js
│   ├── app.js
│   └── package.json
│
├── .gitignore
└── vercel.json
```

The local SQLite database file is generated under `backend/database/feedback.db` and is excluded from Git tracking.

The frontend production build directory (`frontend/dist/`) and dependency directories are also excluded from Git tracking.

## 11. Local Setup and Execution

### Prerequisites

Install the following:
- Node.js
- npm
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/30DivyaSingh/feedback-portal.git
cd feedback-portal
```

### Step 2: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 3: Initialise the Database

```bash
node database/init.js
```

### Step 4: Start the Backend

```bash
npm run dev
```

The backend runs locally at:

`http://localhost:5001`

### Step 5: Install Frontend Dependencies

Open a second terminal:

```bash
cd feedback-portal/frontend
npm install
```

### Step 6: Start the Frontend

```bash
npm run dev
```

The frontend runs locally at:

`http://localhost:5173`

During local development, Vite proxies `/api` requests to the Express backend running on port 5001.

## 12. Testing Performed

The following tests were performed during development:

| Test | Expected Result | Outcome |
|---|---|---|
| Submit valid feedback | Feedback is saved | Passed |
| Submit without required fields | Submission is prevented | Passed |
| Submit rating `10` through the API | Request is rejected | Passed |
| Submit unsupported category such as `Food` | Request is rejected | Passed |
| Check invalid records in the database | Invalid records are not stored | Passed |
| Restart local backend | Previously stored feedback remains available | Passed |
| Open dashboard with no records | Zero values are displayed | Passed |
| Submit feedback and refresh dashboard | Updated statistics are displayed | Passed |
| Check backend health endpoint after deployment | Successful JSON response | Passed |
| Submit feedback through deployed application | Submission and dashboard update work | Passed |

Testing was performed locally and again after deployment to Vercel.

## 13. Git and GitHub Workflow

Git was used to track project changes and GitHub was used to maintain the remote repository.

The project was maintained on the `main` branch.

Relevant development activities included:
- Initial project setup and implementation.
- Dashboard styling and functionality improvements.
- Backend API integration.
- Database initialisation and validation.
- Preparation of the application for deployment.
- Updating the Vercel configuration.
- Committing and pushing the deployment-related changes to GitHub.

The deployment preparation commit was:

`2f156d6 – Prepare full-stack app for Vercel deployment`

The repository used for the final deployment is:

https://github.com/30DivyaSingh/feedback-portal

## 14. Deployment on Vercel

The application was deployed using Vercel.

Instead of deploying only the frontend, the project was configured to use Vercel Services so that the frontend and backend could be hosted within the same Vercel project.

### Deployment Configuration

- GitHub repository connected to Vercel.
- Project root directory configured as the repository root.
- Framework preset configured as Services.
- Frontend service configured with the `frontend` directory.
- Backend service configured with the `backend` directory.
- Frontend production build configured using `npm run build`.
- Frontend output directory configured as `dist`.

The `vercel.json` file defines the services and request routing.

### API Routing

The deployment routes requests as follows:

- `/api/(.*)` → Backend service.
- `/(.*)` → Frontend service.

This allows the frontend to communicate with the backend using relative API paths on the same domain.

### Backend Deployment Changes

The Express application was modified to support both local development and Vercel deployment.

- The Express application is exported using `module.exports`.
- `app.listen()` is used for local execution only.
- Database initialisation is performed when the backend application loads.

### SQLite Deployment Configuration

The database path was configured differently for local and Vercel environments:

- Locally, SQLite uses `backend/database/feedback.db`.
- On Vercel, SQLite uses `/tmp/feedback.db`.

This allows the application to run with SQLite in the Vercel environment without attempting to write to the deployed project directory.

**Important storage limitation:** Vercel's `/tmp` directory is temporary and instance-specific. Database records are not guaranteed to persist across server restarts, replacements, or different server instances. Therefore, the current SQLite deployment is suitable for functional demonstration and testing, but it should not be treated as a reliable permanent production database.

A persistent database solution is planned for a future improvement.

**Backend Health Check:**  
https://feedback-portal-vercel.vercel.app/api/health

The deployed application was tested successfully. The health endpoint returned a successful response, and feedback submission through the live frontend updated the dashboard.

## 15. Limitations

The current implementation has the following limitations:

- SQLite storage on Vercel uses temporary filesystem storage.
- Feedback data is not guaranteed to persist in the deployed environment.
- The application does not currently include user authentication.
- Dashboard functionality focuses on summary statistics rather than advanced analytics.
- No date-wise filtering or export functionality is currently implemented.

## 16. Future Enhancements

Possible improvements include:

- Migration to a persistent database such as Supabase.
- User authentication and administrator access.
- Date-wise feedback filtering.
- Advanced charts and data visualisation.
- Feedback search and filtering.
- Export feedback records to CSV or Excel.
- Improved analytics and reporting.
- Additional dashboard features.

## 17. Conclusion

The Feedback Portal demonstrates the development and deployment of a full-stack web application using React, Node.js, Express, and SQLite.

The project covers frontend development, REST API implementation, backend validation, database operations, dashboard calculations, Git-based version control, and cloud deployment.

The application was successfully deployed on Vercel, with both frontend and backend services accessible through a single domain.

The project also provided practical experience in debugging deployment issues, configuring Vercel Services, managing API routing, and understanding the limitations of temporary cloud storage.

## 18. References

- React Documentation: https://react.dev/
- Vite Documentation: https://vite.dev/
- Node.js Documentation: https://nodejs.org/docs/
- Express Documentation: https://expressjs.com/
- SQLite Documentation: https://www.sqlite.org/docs.html
- better-sqlite3 Documentation: https://github.com/WiseLibs/better-sqlite3
- Git Documentation: https://git-scm.com/doc
- GitHub Documentation: https://docs.github.com/
- Vercel Documentation: https://vercel.com/docs/

---

**Project:** Feedback Portal  
**Developer:** Divya Singh  
**Role:** Full Stack Development Intern  
**GitHub:** https://github.com/30DivyaSingh/feedback-portal  
